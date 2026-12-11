import { useState, useEffect, useRef } from 'react';
import { db, auth, signInWithGoogle, logOut } from '../lib/firebase';
import { handleFirestoreError, OperationType } from '../lib/firestoreError';
import { collection, onSnapshot, addDoc, deleteDoc, doc, updateDoc, setDoc, limit, query } from 'firebase/firestore';
import { onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Edit2, Trash2, X, Upload, Lock, LogOut, ShieldCheck, KeyRound } from 'lucide-react';
import { cn } from '../lib/utils';
import imageCompression from 'browser-image-compression';
import { useAdminAuth } from '../context/AdminAuthContext';

const ADMIN_GOOGLE_EMAIL = 'jeancy.mifundu@gmail.com';

interface CardItem {
  id: string;
  page: string;
  title: string;
  year: string;
  category: string;
  imageUrl: string;
  imageName?: string;
}

export default function Dashboard() {
  const { username, logout } = useAdminAuth();
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(auth.currentUser);
  const [cards, setCards] = useState<CardItem[]>([]);
  const [activeTab, setActiveTab] = useState('architecture');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCard, setEditingCard] = useState<CardItem | null>(null);
  const [formData, setFormData] = useState({ page: 'architecture', title: '', year: '', category: '', imageUrl: '', imageName: '' });
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [dashboardMode, setDashboardMode] = useState<'portfolio' | 'citations' | 'settings'>('portfolio');

  const isFirestoreAdminConnected =
    Boolean(firebaseUser?.emailVerified) && firebaseUser?.email === ADMIN_GOOGLE_EMAIL;

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    const file = e.target.files[0];

    const previewReader = new FileReader();
    previewReader.onload = (ev) => {
      setPreviewUrl(ev.target?.result as string);
    };
    previewReader.readAsDataURL(file);

    setFormData((prev) => ({ ...prev, imageName: file.name }));
    setUploading(true);

    try {
      const options = {
        maxSizeMB: 0.5,
        maxWidthOrHeight: 800,
        useWebWorker: false,
        initialQuality: 0.7,
      };

      let compressedFile = file;
      try {
        compressedFile = await imageCompression(file, options);
      } catch (err) {
        console.warn('Compression failed, using original file.', err);
      }

      const reader = new FileReader();
      reader.readAsDataURL(compressedFile);
      reader.onloadend = () => {
        const base64data = reader.result as string | null;
        if (!base64data) {
          setUploading(false);
          setPreviewUrl(null);
          return;
        }
        if (base64data.length > 1048487) {
          setUploading(false);
          setPreviewUrl(null);
          return;
        }
        setFormData((prev) => ({ ...prev, imageUrl: base64data, imageName: compressedFile.name }));
        setPreviewUrl(null);
        setUploading(false);
      };
      reader.onerror = () => {
        setUploading(false);
      };
    } catch (error) {
      console.error('Error processing image:', error);
      setPreviewUrl(null);
      setUploading(false);
    }
  };

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
      setFirebaseUser(user);
    });

    const cardsQuery = query(collection(db, 'cards'), limit(50));
    const unsubscribeDB = onSnapshot(
      cardsQuery,
      (snapshot) => {
        setCards(snapshot.docs.map((docSnap) => ({ id: docSnap.id, ...docSnap.data() } as CardItem)));
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'cards');
      }
    );

    return () => {
      unsubscribeAuth();
      unsubscribeDB();
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setActionError(null);
    if (!formData.imageUrl) return;
    if (!isFirestoreAdminConnected) {
      setActionError(`Connectez d'abord le compte Google administrateur (${ADMIN_GOOGLE_EMAIL}) pour enregistrer dans la base de données.`);
      return;
    }
    try {
      if (editingCard) {
        await updateDoc(doc(db, 'cards', editingCard.id), formData);
      } else {
        await addDoc(collection(db, 'cards'), formData);
      }
      setIsModalOpen(false);
      setEditingCard(null);
      setFormData({ page: 'architecture', title: '', year: '', category: '', imageUrl: '', imageName: '' });
    } catch (error) {
      setActionError('Permission refusée ou erreur lors de l’enregistrement.');
      handleFirestoreError(error, editingCard ? OperationType.UPDATE : OperationType.CREATE, 'cards');
    }
  };

  const handleDelete = async (id: string) => {
    setActionError(null);
    if (!isFirestoreAdminConnected) {
      setActionError(`Connectez d'abord le compte Google administrateur (${ADMIN_GOOGLE_EMAIL}) pour supprimer une carte.`);
      return;
    }
    try {
      await deleteDoc(doc(db, 'cards', id));
    } catch (error) {
      setActionError('Impossible de supprimer cette carte.');
      handleFirestoreError(error, OperationType.DELETE, `cards/${id}`);
    }
  };

  const openEdit = (card: CardItem) => {
    setEditingCard(card);
    setFormData({
      page: card.page,
      title: card.title,
      year: card.year,
      category: card.category,
      imageUrl: card.imageUrl,
      imageName: card.imageName || '',
    });
    setIsModalOpen(true);
  };

  return (
    <div className="max-w-[1440px] mx-auto space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <span className="text-xs font-mono text-[#F97316] block mb-2">
            Administration · Session : {username || 'admin'}
          </span>
          <h1 className="font-futuristic text-3xl md:text-4xl uppercase text-[#F4F4F2]">Dashboard</h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[#141418] border border-white/10 overflow-x-auto">
            {(['portfolio', 'citations', 'settings'] as const).map((mode) => (
              <button
                type="button"
                key={mode}
                onClick={() => setDashboardMode(mode)}
                className={cn(
                  'px-4 py-2 rounded-full text-xs font-medium capitalize transition-colors whitespace-nowrap shrink-0',
                  dashboardMode === mode ? 'bg-[#F4F4F2] text-[#0B0B0D]' : 'text-[#F4F4F2]/70 hover:text-white'
                )}
              >
                {mode === 'settings' ? 'Paramètres' : mode}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={async () => {
              await logout();
              if (firebaseUser) {
                await logOut();
              }
            }}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#141418] border border-white/15 text-xs font-medium text-[#F4F4F2]/80 hover:border-[#F97316] hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            <LogOut className="w-3.5 h-3.5 text-[#F97316]" />
            <span>Verrouiller</span>
          </button>
        </div>
      </div>

      {/* Firestore RBAC Google Admin Verification Banner */}
      {!isFirestoreAdminConnected && (
        <div className="bg-[#141418] border border-[#F97316]/35 rounded-2xl p-4 md:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Lock className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5" />
            <div className="text-xs text-[#F4F4F2]/80 leading-relaxed">
              {firebaseUser ? (
                <span>
                  Le compte Google connecté (<span className="font-mono text-[#F4F4F2]">{firebaseUser.email}</span>) n&apos;est pas autorisé à modifier la base de données. Utilisez <span className="font-mono text-[#F97316]">{ADMIN_GOOGLE_EMAIL}</span>.
                </span>
              ) : (
                <span>
                  Pour enregistrer ou supprimer des données dans Firestore, confirmez également votre identité Google administrateur (<span className="font-mono text-[#F97316]">{ADMIN_GOOGLE_EMAIL}</span>).
                </span>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={async () => {
              try {
                if (firebaseUser) {
                  await logOut();
                }
                await signInWithGoogle();
                setActionError(null);
              } catch (err) {
                console.error('Google admin verification failed:', err);
              }
            }}
            className="inline-flex items-center gap-2 bg-[#F97316] text-white hover:bg-[#FB923C] px-4 py-2 rounded-full text-xs font-semibold transition-colors whitespace-nowrap shrink-0 self-start sm:self-center"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{firebaseUser ? 'Changer de compte Google' : 'Connecter Google Admin'}</span>
          </button>
        </div>
      )}

      {actionError && (
        <div className="rounded-xl border border-red-500/35 bg-red-500/10 px-4 py-3 text-xs text-red-300">
          {actionError}
        </div>
      )}

      {dashboardMode === 'portfolio' ? (
        <>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex gap-2 overflow-x-auto pb-1">
              {['architecture', 'dev', 'stylisme', 'graphisme'].map((tab) => (
                <button
                  type="button"
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={cn(
                    'px-4 py-2 rounded-full text-xs font-medium capitalize transition-colors whitespace-nowrap shrink-0',
                    activeTab === tab
                      ? 'bg-[#F97316] text-white'
                      : 'bg-[#141418] border border-white/10 text-[#F4F4F2]/70 hover:text-white'
                  )}
                >
                  {tab}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                setEditingCard(null);
                setFormData({ page: activeTab, title: '', year: '', category: '', imageUrl: '', imageName: '' });
                setIsModalOpen(true);
              }}
              className="inline-flex items-center gap-2 bg-[#F4F4F2] text-[#0B0B0D] hover:bg-[#F97316] hover:text-white px-5 py-2.5 rounded-full text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>Ajouter une Carte</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cards
              .filter((c) => c.page === activeTab)
              .map((card) => (
                <div
                  key={card.id}
                  className="bg-[#141418] border border-white/10 rounded-2xl p-4 flex flex-col gap-4"
                >
                  <div className="w-full aspect-video rounded-xl overflow-hidden bg-[#0B0B0D]">
                    <img src={card.imageUrl} alt={card.title} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 text-xs font-mono text-[#F4F4F2]/55 mb-1 tabular-nums">
                      <span>{card.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{card.year}</span>
                    </div>
                    <h3 className="text-lg font-display font-bold text-[#F4F4F2]">{card.title}</h3>
                  </div>
                  <div className="flex gap-2 pt-2 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => openEdit(card)}
                      aria-label="Modifier"
                      className="flex-1 bg-[#0B0B0D] border border-white/10 hover:border-[#F97316] transition-colors py-2.5 rounded-xl flex items-center justify-center text-[#F4F4F2]"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(card.id)}
                      aria-label="Supprimer"
                      className="flex-1 bg-red-500/10 border border-red-500/20 hover:bg-red-500/20 transition-colors py-2.5 rounded-xl flex items-center justify-center text-red-400"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
          </div>

          <AnimatePresence>
            {isModalOpen && (
              <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  className="w-full max-w-lg max-h-[85vh] overflow-y-auto bg-[#141418] border border-white/15 p-6 rounded-3xl relative"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setIsModalOpen(false);
                      setPreviewUrl(null);
                    }}
                    aria-label="Fermer"
                    className="absolute top-5 right-5 text-[#F4F4F2]/60 hover:text-white"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  <h2 className="text-xl font-display font-bold text-[#F4F4F2] mb-6">
                    {editingCard ? 'Modifier' : 'Ajouter'} une Carte
                  </h2>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs font-mono text-[#F4F4F2]/60 mb-2">Page</label>
                      <select
                        value={formData.page}
                        onChange={(e) => setFormData({ ...formData, page: e.target.value })}
                        className="w-full bg-[#0B0B0D] border border-white/15 rounded-xl px-4 py-3 text-sm text-[#F4F4F2] focus:border-[#F97316] outline-none"
                        required
                      >
                        <option value="architecture">Architecture</option>
                        <option value="dev">Développement Web</option>
                        <option value="stylisme">Stylisme</option>
                        <option value="graphisme">Graphisme</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-[#F4F4F2]/60 mb-2">Titre</label>
                      <input
                        type="text"
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        className="w-full bg-[#0B0B0D] border border-white/15 rounded-xl px-4 py-3 text-sm text-[#F4F4F2] focus:border-[#F97316] outline-none"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-mono text-[#F4F4F2]/60 mb-2">Catégorie</label>
                        <input
                          type="text"
                          value={formData.category}
                          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                          className="w-full bg-[#0B0B0D] border border-white/15 rounded-xl px-4 py-3 text-sm text-[#F4F4F2] focus:border-[#F97316] outline-none"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-mono text-[#F4F4F2]/60 mb-2">Année</label>
                        <input
                          type="text"
                          value={formData.year}
                          onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                          className="w-full bg-[#0B0B0D] border border-white/15 rounded-xl px-4 py-3 text-sm text-[#F4F4F2] focus:border-[#F97316] outline-none"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-[#F4F4F2]/60 mb-2">Image</label>
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="w-full bg-[#0B0B0D] border border-dashed border-white/20 rounded-xl px-4 py-3 text-sm text-[#F4F4F2] flex items-center justify-center gap-2 hover:border-[#F97316] transition-colors"
                      >
                        <Upload className="w-4 h-4" />
                        <span>{formData.imageUrl ? "Changer l'image" : 'Importer une image'}</span>
                      </button>
                      <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleImageUpload}
                        accept="image/*"
                        className="hidden"
                      />
                      {(previewUrl || formData.imageUrl) && (
                        <div className="mt-3">
                          <img
                            src={previewUrl || formData.imageUrl}
                            alt="Aperçu"
                            className="w-full h-36 object-cover rounded-xl"
                          />
                        </div>
                      )}
                      {uploading && <p className="text-[#F97316] text-xs mt-2">Traitement en cours...</p>}
                    </div>

                    <div className="pt-3">
                      <button
                        type="submit"
                        disabled={uploading}
                        className="w-full bg-[#F4F4F2] text-[#0B0B0D] hover:bg-[#F97316] hover:text-white py-3.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors disabled:opacity-50"
                      >
                        {uploading ? 'Traitement...' : 'Enregistrer'}
                      </button>
                    </div>
                  </form>
                </motion.div>
              </div>
            )}
          </AnimatePresence>
        </>
      ) : dashboardMode === 'citations' ? (
        <CitationsTab isFirestoreAdminConnected={isFirestoreAdminConnected} />
      ) : (
        <SettingsTab isFirestoreAdminConnected={isFirestoreAdminConnected} />
      )}
    </div>
  );
}

function CitationsTab({ isFirestoreAdminConnected }: { isFirestoreAdminConnected: boolean }) {
  const [quotes, setQuotes] = useState<any>({});
  const [loading, setLoading] = useState(true);
  const [quoteError, setQuoteError] = useState<string | null>(null);
  const pages = ['home', 'architecture', 'dev', 'stylisme', 'graphisme', 'about', 'contact', 'services'];
  const languages = ['fr', 'en', 'pt', 'es', 'zh'];

  useEffect(() => {
    const quotesQuery = query(collection(db, 'quotes'), limit(20));
    const unsubscribe = onSnapshot(
      quotesQuery,
      (snapshot) => {
        const newQuotes: any = {};
        snapshot.forEach((docSnap) => {
          newQuotes[docSnap.id] = docSnap.data();
        });
        setQuotes(newQuotes);
        setLoading(false);
      },
      (error) => {
        setLoading(false);
        handleFirestoreError(error, OperationType.LIST, 'quotes');
      }
    );
    return () => unsubscribe();
  }, []);

  if (loading) return <div className="text-[#F4F4F2]/70 text-center py-12 text-sm">Chargement...</div>;

  return (
    <div className="space-y-8">
      {quoteError && (
        <div className="rounded-xl border border-red-500/35 bg-red-500/10 px-4 py-3 text-xs text-red-300">
          {quoteError}
        </div>
      )}
      {pages.map((page) => (
        <div key={page} className="bg-[#141418] border border-white/10 rounded-2xl p-6">
          <h3 className="text-lg font-display font-bold text-[#F4F4F2] mb-5 capitalize">{page}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {languages.map((lang) => (
              <div key={lang}>
                <label className="block text-xs font-mono text-[#F4F4F2]/55 mb-2">
                  Langue : {lang.toUpperCase()}
                </label>
                <textarea
                  className="w-full bg-[#0B0B0D] border border-white/15 rounded-xl px-4 py-3 text-sm text-[#F4F4F2] focus:border-[#F97316] outline-none min-h-[76px]"
                  defaultValue={quotes[page]?.[lang] || ''}
                  onBlur={async (e) => {
                    if (quotes[page]?.[lang] !== e.target.value) {
                      if (!isFirestoreAdminConnected) {
                        setQuoteError(`Connectez Google Admin (${ADMIN_GOOGLE_EMAIL}) pour modifier les citations.`);
                        return;
                      }
                      setQuoteError(null);
                      await updateQuoteForce(page, lang, e.target.value, quotes[page] || {});
                    }
                  }}
                  placeholder="Citation par défaut..."
                />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

async function updateQuoteForce(page: string, lang: string, value: string, existingData: any) {
  const allowedLangs = ['fr', 'en', 'pt', 'es', 'zh'];
  const sanitized: Record<string, string> = {};
  for (const key of allowedLangs) {
    if (typeof existingData?.[key] === 'string') {
      sanitized[key] = existingData[key];
    }
  }
  sanitized[lang] = value;

  try {
    const docRef = doc(db, 'quotes', page);
    await setDoc(docRef, sanitized);
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `quotes/${page}`);
  }
}

function SettingsTab({ isFirestoreAdminConnected }: { isFirestoreAdminConnected: boolean }) {
  const { mode, username, changePassword } = useAdminAuth();
  const [settings, setSettings] = useState<{ siteName?: string; logoUrl?: string | null }>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [pwSaving, setPwSaving] = useState(false);
  const [pwMessage, setPwMessage] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  useEffect(() => {
    const unsubscribe = onSnapshot(
      doc(db, 'settings', 'general'),
      (documentSnapshot) => {
        if (documentSnapshot.exists()) {
          const data = documentSnapshot.data();
          setSettings({
            siteName: typeof data.siteName === 'string' ? data.siteName : '',
            logoUrl: typeof data.logoUrl === 'string' ? data.logoUrl : null,
          });
        }
        setLoading(false);
      },
      (error) => {
        setLoading(false);
        handleFirestoreError(error, OperationType.GET, 'settings/general');
      }
    );
    return () => unsubscribe();
  }, []);

  const buildSanitizedSettings = (overrides?: Partial<{ siteName?: string; logoUrl?: string | null }>) => {
    const merged = { ...settings, ...overrides };
    const payload: { siteName?: string; logoUrl?: string | null } = {};
    if (typeof merged.siteName === 'string' && merged.siteName.trim().length > 0) {
      payload.siteName = merged.siteName.trim();
    }
    if (merged.logoUrl === null || typeof merged.logoUrl === 'string') {
      payload.logoUrl = merged.logoUrl;
    }
    return payload;
  };

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    if (!isFirestoreAdminConnected) {
      setStatusMessage(`Connectez Google Admin (${ADMIN_GOOGLE_EMAIL}) pour enregistrer le logo.`);
      return;
    }
    const file = e.target.files[0];

    setSaving(true);
    setStatusMessage(null);

    try {
      const options = {
        maxSizeMB: 0.2,
        maxWidthOrHeight: 500,
        useWebWorker: false,
      };

      let processedFile = file;
      try {
        processedFile = await imageCompression(file, options);
      } catch (err) {
        console.warn('Logo compression failed', err);
      }

      const reader = new FileReader();
      reader.onload = async (event) => {
        const base64data = event.target?.result as string;
        if (base64data.length > 1048487) {
          setStatusMessage('Logo trop volumineux (limite ~1 Mo).');
          setSaving(false);
          return;
        }

        try {
          await setDoc(doc(db, 'settings', 'general'), buildSanitizedSettings({ logoUrl: base64data }), { merge: true });
          setStatusMessage('Logo mis à jour.');
          setSaving(false);
        } catch (err: any) {
          console.error('Error saving logo to Firestore:', err);
          setStatusMessage('Erreur lors de la sauvegarde.');
          setSaving(false);
        }
      };
      reader.readAsDataURL(processedFile);
    } catch (err) {
      console.error('Error processing logo:', err);
      setSaving(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFirestoreAdminConnected) {
      setStatusMessage(`Connectez Google Admin (${ADMIN_GOOGLE_EMAIL}) pour enregistrer.`);
      return;
    }
    setSaving(true);
    setStatusMessage(null);
    try {
      await setDoc(doc(db, 'settings', 'general'), buildSanitizedSettings(), { merge: true });
      setStatusMessage('Paramètres enregistrés.');
    } catch (err) {
      console.error(err);
      setStatusMessage('Erreur lors de la sauvegarde.');
    }
    setSaving(false);
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwMessage(null);
    if (newPassword.length < 10) {
      setPwMessage({ type: 'err', text: 'Le nouveau mot de passe doit contenir au moins 10 caractères.' });
      return;
    }
    if (newPassword !== confirmNewPassword) {
      setPwMessage({ type: 'err', text: 'La confirmation ne correspond pas.' });
      return;
    }
    setPwSaving(true);
    const res = await changePassword(currentPassword, newPassword);
    setPwSaving(false);
    if (!res.ok) {
      setPwMessage({ type: 'err', text: res.error || 'Échec de la mise à jour.' });
      return;
    }
    setCurrentPassword('');
    setNewPassword('');
    setConfirmNewPassword('');
    setPwMessage({ type: 'ok', text: 'Mot de passe administrateur mis à jour.' });
  };

  if (loading) return <div className="text-[#F4F4F2]/70 text-center py-12 text-sm">Chargement...</div>;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-7 bg-[#141418] border border-white/10 rounded-2xl p-6 md:p-8">
        <h3 className="text-xl font-display font-bold text-[#F4F4F2] mb-6">Paramètres Généraux</h3>
        <form onSubmit={handleSave} className="space-y-6">
          <div>
            <label className="block text-xs font-mono text-[#F4F4F2]/60 mb-2">Nom du site</label>
            <input
              type="text"
              className="w-full bg-[#0B0B0D] border border-white/15 rounded-xl px-4 py-3 text-sm text-[#F4F4F2] focus:border-[#F97316] outline-none"
              value={settings.siteName || ''}
              onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
              placeholder="Jeancy.M"
            />
          </div>

          <div>
            <label className="block text-xs font-mono text-[#F4F4F2]/60 mb-2">Logo du site</label>
            <div className="flex items-center gap-6">
              <div className="relative w-24 h-24 bg-[#111] bg-[radial-gradient(#242429_1px,transparent_1px)] [background-size:8px_8px] border border-white/15 rounded-xl overflow-hidden flex items-center justify-center shrink-0">
                {settings.logoUrl ? (
                  <img src={settings.logoUrl} alt="Logo" className="w-full h-full object-contain p-2" />
                ) : (
                  <span className="text-[#F4F4F2]/35 text-xs text-center px-2">Aucun logo</span>
                )}
              </div>
              <div className="flex-1">
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleLogoUpload}
                  accept="image/png, image/jpeg, image/webp"
                  className="hidden"
                />
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="bg-[#F4F4F2] text-[#0B0B0D] hover:bg-[#F97316] hover:text-white px-4 py-2 rounded-full text-xs font-semibold transition-colors"
                  >
                    Changer le logo
                  </button>
                  {settings.logoUrl && (
                    <button
                      type="button"
                      onClick={async () => {
                        if (!isFirestoreAdminConnected) {
                          setStatusMessage(`Connectez Google Admin (${ADMIN_GOOGLE_EMAIL}) pour supprimer le logo.`);
                          return;
                        }
                        setSaving(true);
                        await setDoc(doc(db, 'settings', 'general'), buildSanitizedSettings({ logoUrl: null }), { merge: true });
                        setSaving(false);
                      }}
                      className="bg-red-500/15 text-red-400 hover:bg-red-500/25 px-4 py-2 rounded-full text-xs font-semibold transition-colors"
                    >
                      Supprimer
                    </button>
                  )}
                </div>
                <p className="text-[#F4F4F2]/45 text-xs mt-2">
                  Recommandé : PNG transparent sans arrière-plan (max ~800ko).
                </p>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-4">
            <span className="text-xs font-mono text-[#F97316]">{statusMessage || ''}</span>
            <button
              type="submit"
              disabled={saving}
              className="bg-[#F97316] text-white hover:bg-[#FB923C] px-6 py-2.5 rounded-full text-xs font-semibold transition-colors disabled:opacity-50"
            >
              {saving ? 'Enregistrement...' : 'Enregistrer'}
            </button>
          </div>
        </form>
      </div>

      {/* Admin Security Credentials Card */}
      <div className="lg:col-span-5 bg-[#141418] border border-white/10 rounded-2xl p-6 md:p-8 space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-display font-bold text-[#F4F4F2]">Sécurité Administrateur</h3>
          <KeyRound className="w-5 h-5 text-[#F97316]" />
        </div>

        <div className="text-xs text-[#F4F4F2]/65 space-y-1 border-b border-white/10 pb-4">
          <div>
            Identifiant actif : <span className="font-mono text-[#F4F4F2]">{username || 'admin'}</span>
          </div>
          <div>
            Mode de vérification :{' '}
            <span className="font-mono text-[#F97316]">
              {mode === 'env' ? 'Variables d’environnement serveur' : 'Hachage sécurisé serveur (scrypt)'}
            </span>
          </div>
        </div>

        {mode === 'env' ? (
          <p className="text-xs text-[#F4F4F2]/70 leading-relaxed">
            Votre nom d&apos;utilisateur et votre mot de passe sont définis via les secrets serveur (<span className="font-mono">ADMIN_USERNAME</span> / <span className="font-mono">ADMIN_PASSWORD</span>). Modifiez-les dans les paramètres de déploiement pour changer le mot de passe.
          </p>
        ) : (
          <form onSubmit={handlePasswordChange} className="space-y-4">
            <div>
              <label className="block text-xs font-mono text-[#F4F4F2]/60 mb-2">Mot de passe actuel</label>
              <input
                type="password"
                autoComplete="current-password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                required
                className="w-full bg-[#0B0B0D] border border-white/15 rounded-xl px-4 py-3 text-sm text-[#F4F4F2] focus:border-[#F97316] outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-mono text-[#F4F4F2]/60 mb-2">Nouveau mot de passe (min 10 car.)</label>
              <input
                type="password"
                autoComplete="new-password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
                className="w-full bg-[#0B0B0D] border border-white/15 rounded-xl px-4 py-3 text-sm text-[#F4F4F2] focus:border-[#F97316] outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-mono text-[#F4F4F2]/60 mb-2">Confirmer le nouveau mot de passe</label>
              <input
                type="password"
                autoComplete="new-password"
                value={confirmNewPassword}
                onChange={(e) => setConfirmNewPassword(e.target.value)}
                required
                className="w-full bg-[#0B0B0D] border border-white/15 rounded-xl px-4 py-3 text-sm text-[#F4F4F2] focus:border-[#F97316] outline-none"
              />
            </div>

            {pwMessage && (
              <p className={cn('text-xs font-mono', pwMessage.type === 'ok' ? 'text-emerald-400' : 'text-red-400')}>
                {pwMessage.text}
              </p>
            )}

            <button
              type="submit"
              disabled={pwSaving}
              className="w-full bg-[#F4F4F2] text-[#0B0B0D] hover:bg-[#F97316] hover:text-white py-3 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors disabled:opacity-50"
            >
              {pwSaving ? 'Mise à jour...' : 'Mettre à jour le mot de passe'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

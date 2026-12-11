import { useState } from 'react';
import { motion } from 'motion/react';
import { Lock, ShieldCheck, Eye, EyeOff, ArrowRight, Loader2 } from 'lucide-react';
import { useAdminAuth } from '../context/AdminAuthContext';

export default function AdminGate({ children }: { children: React.ReactNode }) {
  const { status, login, setupAdmin } = useAdminAuth();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  if (status === 'loading') {
    return (
      <div className="max-w-md mx-auto py-24 flex flex-col items-center justify-center text-center gap-4">
        <Loader2 className="w-7 h-7 text-[#F97316] animate-spin" />
        <p className="text-xs font-mono text-[#F4F4F2]/60">Vérification de la session administrateur...</p>
      </div>
    );
  }

  if (status === 'authenticated') {
    return <>{children}</>;
  }

  if (status === 'backend_unavailable') {
    return (
      <div className="max-w-lg mx-auto py-14 md:py-20">
        <div className="bg-[#141418] border border-white/10 rounded-3xl p-8 md:p-10 shadow-2xl">
          <div className="flex items-center justify-between mb-6">
            <span className="text-xs font-mono text-[#F97316]">Serveur requis</span>
            <div className="w-10 h-10 rounded-full bg-[#0B0B0D] border border-white/10 flex items-center justify-center text-[#F97316]">
              <Lock className="w-4 h-4" />
            </div>
          </div>
          <h1 className="font-futuristic text-2xl uppercase text-[#F4F4F2] mb-3">
            Authentification indisponible
          </h1>
          <p className="text-sm text-[#F4F4F2]/70 leading-relaxed mb-4">
            L&apos;espace administrateur vérifie vos identifiants côté serveur pour garantir la sécurité. Sur un hébergement statique comme GitHub Pages, le serveur d&apos;authentification n&apos;est pas actif par défaut.
          </p>
          <p className="text-xs font-mono text-[#F4F4F2]/55 leading-relaxed">
            Pour activer l&apos;admin à distance, déployez le serveur Node (server.ts) avec ALLOWED_ORIGIN=https://jeancymif.github.io puis définissez la variable VITE_API_BASE_URL lors du build GitHub Actions.
          </p>
        </div>
      </div>
    );
  }

  const isSetup = status === 'needs_setup';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedUser = username.trim();
    if (!trimmedUser) {
      setError("Veuillez saisir un nom d'utilisateur.");
      return;
    }

    if (isSetup) {
      if (password.length < 10) {
        setError('Le mot de passe doit contenir au moins 10 caractères.');
        return;
      }
      if (password !== confirmPassword) {
        setError('Les mots de passe ne correspondent pas.');
        return;
      }
      setSubmitting(true);
      const res = await setupAdmin(trimmedUser, password);
      setSubmitting(false);
      if (!res.ok) {
        setError(res.error || 'Configuration impossible.');
      } else {
        setUsername('');
        setPassword('');
        setConfirmPassword('');
      }
      return;
    }

    if (!password) {
      setError('Veuillez saisir votre mot de passe.');
      return;
    }

    setSubmitting(true);
    const res = await login(trimmedUser, password);
    setSubmitting(false);
    if (!res.ok) {
      setError(res.error || 'Identifiants invalides.');
    } else {
      setUsername('');
      setPassword('');
    }
  };

  return (
    <div className="max-w-md mx-auto py-12 md:py-20">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="bg-[#141418] border border-white/10 rounded-3xl p-8 md:p-10 shadow-2xl"
      >
        <div className="flex items-center justify-between mb-6">
          <span className="text-xs font-mono text-[#F97316]">
            {isSetup ? 'Initialisation' : 'Accès Restreint'}
          </span>
          <div className="w-10 h-10 rounded-full bg-[#0B0B0D] border border-white/10 flex items-center justify-center text-[#F97316]">
            {isSetup ? <ShieldCheck className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
          </div>
        </div>

        <h1 className="font-futuristic text-2xl sm:text-3xl uppercase text-[#F4F4F2] mb-3">
          {isSetup ? 'Créer l’accès Admin' : 'Espace Admin'}
        </h1>
        <p className="text-sm text-[#F4F4F2]/65 leading-relaxed mb-8">
          {isSetup
            ? "Aucun mot de passe administrateur n'est encore configuré. Définissez votre nom d'utilisateur et un mot de passe robuste (10 caractères minimum) pour verrouiller le panneau."
            : "Entrez votre nom d'utilisateur et votre mot de passe administrateur pour accéder au tableau de bord et aux statistiques."}
        </p>

        <form onSubmit={handleSubmit} autoComplete="off" className="space-y-5">
          <div>
            <label htmlFor="admin-username" className="block text-xs font-mono text-[#F4F4F2]/65 mb-2">
              Nom d&apos;utilisateur
            </label>
            <input
              id="admin-username"
              type="password"
              autoComplete="off"
              spellCheck={false}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="••••••••"
              required
              className="w-full bg-[#0B0B0D] border border-white/15 rounded-xl px-4 py-3 text-sm text-[#F4F4F2] placeholder-[#F4F4F2]/35 focus:border-[#F97316] outline-none transition-colors"
            />
          </div>

          <div>
            <label htmlFor="admin-password" className="block text-xs font-mono text-[#F4F4F2]/65 mb-2">
              Mot de passe
            </label>
            <div className="relative">
              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete={isSetup ? 'new-password' : 'current-password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                required
                className="w-full bg-[#0B0B0D] border border-white/15 rounded-xl px-4 py-3 pr-11 text-sm text-[#F4F4F2] placeholder-[#F4F4F2]/35 focus:border-[#F97316] outline-none transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#F4F4F2]/55 hover:text-[#F4F4F2] p-1"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {isSetup && (
            <div>
              <label htmlFor="admin-password-confirm" className="block text-xs font-mono text-[#F4F4F2]/65 mb-2">
                Confirmer le mot de passe
              </label>
              <input
                id="admin-password-confirm"
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••••••"
                required
                className="w-full bg-[#0B0B0D] border border-white/15 rounded-xl px-4 py-3 text-sm text-[#F4F4F2] placeholder-[#F4F4F2]/35 focus:border-[#F97316] outline-none transition-colors"
              />
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="rounded-xl border border-red-500/35 bg-red-500/10 px-4 py-3 text-xs text-red-300"
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full inline-flex items-center justify-center gap-2 bg-[#F4F4F2] text-[#0B0B0D] hover:bg-[#F97316] hover:text-white py-3.5 px-6 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors disabled:opacity-50"
          >
            <span>
              {submitting
                ? 'Vérification...'
                : isSetup
                ? 'Enregistrer et accéder'
                : 'Se connecter'}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </motion.div>
    </div>
  );
}

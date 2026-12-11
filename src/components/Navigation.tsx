import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Languages, User, LogIn, LogOut, BarChart, Shapes, Maximize2, LayoutDashboard } from 'lucide-react';
import { cn } from '../lib/utils';
import { useTranslation } from 'react-i18next';
import { logOut, auth } from '../lib/firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { useSiteSettings } from '../hooks/useSiteSettings';
import { useAdminAuth } from '../context/AdminAuthContext';

const languages = [
  { code: 'fr', name: 'FR' },
  { code: 'en', name: 'EN' },
  { code: 'pt', name: 'PT' },
  { code: 'es', name: 'ES' },
  { code: 'zh', name: 'ZH' },
];

export default function Navigation() {
  const settings = useSiteSettings();
  const { status: adminStatus, logout: adminLogout } = useAdminAuth();
  const isAdminAuthenticated = adminStatus === 'authenticated';
  const { t, i18n } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const [showLang, setShowLang] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [isProfileVisible, setIsProfileVisible] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const langRef = useRef<HTMLDivElement>(null);
  const mobileLangRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const mobileProfileRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  const navLinks = [
    { name: t('nav.architecture'), path: '/architecture' },
    { name: t('nav.dev'), path: '/dev' },
    { name: t('nav.stylisme'), path: '/stylisme' },
    { name: t('nav.graphisme'), path: '/graphisme' },
    { name: t('nav.about'), path: '/about' },
    { name: 'Blog', path: '/blog' },
  ];

  useEffect(() => {
    setIsProfileVisible(localStorage.getItem('profileVisible') === 'true');
    const handleProfileVisibility = () => {
      setIsProfileVisible(localStorage.getItem('profileVisible') === 'true');
    };
    window.addEventListener('profileVisibilityChanged', handleProfileVisibility);

    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll);

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
    });

    return () => {
      window.removeEventListener('profileVisibilityChanged', handleProfileVisibility);
      window.removeEventListener('scroll', handleScroll);
      unsubscribe();
    };
  }, []);

  useEffect(() => {
    setLogoError(false);
  }, [settings.logoUrl]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Node;
      if (!document.contains(target)) return;

      const isInsideDesktopLang = langRef.current?.contains(target);
      const isInsideMobileLang = mobileLangRef.current?.contains(target);
      if (!isInsideDesktopLang && !isInsideMobileLang) {
        setShowLang(false);
      }

      const isInsideDesktopProfile = profileRef.current?.contains(target);
      const isInsideMobileProfile = mobileProfileRef.current?.contains(target);
      if (!isInsideDesktopProfile && !isInsideMobileProfile) {
        setShowProfile(false);
      }
    };

    if (showLang || showProfile) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('touchstart', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [showLang, showProfile]);

  const showAdminMenu = isProfileVisible || isAdminAuthenticated;

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 md:top-3 md:left-3 md:right-3',
        scrolled
          ? 'bg-[#0B0B0D]/90 backdrop-blur-xl border-b border-white/10 md:rounded-t-[28px]'
          : 'bg-[#0B0B0D]/75 md:bg-transparent backdrop-blur-md md:backdrop-blur-none'
      )}
    >
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-3 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark inside sculpted chalk notch on desktop */}
        <div className="flex items-center shrink-0">
          <Link
            to="/"
            className="group inline-flex items-center gap-2.5 bg-[#0B0B0D] md:bg-[#F4F4F2] md:text-[#0B0B0D] text-[#F4F4F2] md:px-4 md:py-2 rounded-full transition-transform duration-200 hover:scale-[1.02] whitespace-nowrap shrink-0"
          >
            {settings.logoUrl && !logoError ? (
              <img
                src={settings.logoUrl}
                alt={settings.siteName}
                onError={() => setLogoError(true)}
                className="h-7 w-auto object-contain shrink-0"
              />
            ) : (
              <span className="w-7 h-7 rounded-full bg-[#0B0B0D] text-[#F97316] md:bg-[#0B0B0D] flex items-center justify-center shrink-0">
                <Shapes className="w-3.5 h-3.5" />
              </span>
            )}
            <span className="font-futuristic text-xs md:text-sm tracking-wider uppercase whitespace-nowrap shrink-0">
              {settings.siteName}
            </span>
          </Link>
        </div>

        {/* Zone 2: Clean Single-Line Text Navigation */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Navigation principale">
          {navLinks.map((link) => {
            const active = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  'relative py-1.5 text-xs font-medium tracking-wide transition-colors whitespace-nowrap shrink-0',
                  active
                    ? 'text-[#F97316]'
                    : 'text-[#F4F4F2]/70 hover:text-[#F4F4F2]'
                )}
              >
                {link.name}
                {active && (
                  <span className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#F97316] rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Sculpted Action Dock (Circular icon nodes + Primary Contact CTA) */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0 bg-[#141418]/90 md:bg-[#F4F4F2] p-1.5 rounded-full border border-white/10 md:border-transparent">
          {/* Language switcher circle */}
          <div className="relative" ref={langRef}>
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setShowLang((s) => !s);
              }}
              aria-label={t('nav.selectLang')}
              className={cn(
                'w-9 h-9 rounded-full flex items-center justify-center transition-colors',
                showLang
                  ? 'bg-[#F97316] text-white'
                  : 'bg-[#0B0B0D] text-[#F4F4F2] hover:bg-[#1B1B21]'
              )}
            >
              <Languages className="w-4 h-4 pointer-events-none" />
            </button>

            <AnimatePresence>
              {showLang && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.96 }}
                  transition={{ duration: 0.16 }}
                  className="absolute top-full right-0 mt-2.5 min-w-[96px] bg-[#141418] border border-white/15 p-1.5 rounded-2xl shadow-2xl flex flex-col gap-1 z-[100]"
                >
                  {languages.map((lang) => (
                    <button
                      type="button"
                      key={lang.code}
                      onClick={() => {
                        i18n.changeLanguage(lang.code);
                        setShowLang(false);
                      }}
                      className={cn(
                        'w-full px-3 py-2 text-xs font-mono tracking-wider rounded-xl transition-colors text-center',
                        i18n.language === lang.code
                          ? 'bg-[#F97316] text-white font-semibold'
                          : 'text-[#F4F4F2]/70 hover:bg-white/10 hover:text-white'
                      )}
                    >
                      {lang.name}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Conditional Profile / Admin node */}
          {showAdminMenu && (
            <div className="relative" ref={profileRef}>
              <button
                type="button"
                onClick={() => setShowProfile((s) => !s)}
                aria-label="Profil administrateur"
                className={cn(
                  'w-9 h-9 rounded-full flex items-center justify-center overflow-hidden transition-colors',
                  showProfile || isAdminAuthenticated
                    ? 'bg-[#F97316] text-white'
                    : 'bg-[#0B0B0D] text-[#F4F4F2] hover:bg-[#1B1B21]'
                )}
              >
                {currentUser?.photoURL ? (
                  <img src={currentUser.photoURL} alt="Profil" className="w-full h-full object-cover" />
                ) : (
                  <User className="w-4 h-4 pointer-events-none" />
                )}
              </button>

              <AnimatePresence>
                {showProfile && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.96 }}
                    transition={{ duration: 0.16 }}
                    className="absolute top-full right-0 mt-2.5 min-w-[184px] bg-[#141418] border border-white/15 p-1.5 rounded-2xl shadow-2xl flex flex-col gap-1 z-[100]"
                  >
                    {isAdminAuthenticated ? (
                      <>
                        <Link
                          to="/dashboard"
                          onClick={() => setShowProfile(false)}
                          className="w-full flex items-center gap-2.5 px-3 py-2.5 text-xs font-medium text-[#F4F4F2]/80 hover:text-white hover:bg-white/10 rounded-xl transition-colors"
                        >
                          <LayoutDashboard className="w-3.5 h-3.5 text-[#F97316]" />
                          Dashboard
                        </Link>
                        <Link
                          to="/statistics"
                          onClick={() => setShowProfile(false)}
                          className="w-full flex items-center gap-2.5 px-3 py-2.5 text-xs font-medium text-[#F4F4F2]/80 hover:text-white hover:bg-white/10 rounded-xl transition-colors"
                        >
                          <BarChart className="w-3.5 h-3.5 text-[#F97316]" />
                          Statistiques
                        </Link>
                        <button
                          type="button"
                          onClick={async () => {
                            await adminLogout();
                            if (currentUser) {
                              await logOut();
                            }
                            setShowProfile(false);
                          }}
                          className="w-full flex items-center gap-2.5 px-3 py-2.5 text-xs font-medium text-[#F4F4F2]/80 hover:text-white hover:bg-white/10 rounded-xl transition-colors text-left"
                        >
                          <LogOut className="w-3.5 h-3.5" />
                          Déconnexion Admin
                        </button>
                      </>
                    ) : (
                      <Link
                        to="/admin"
                        onClick={() => setShowProfile(false)}
                        className="w-full flex items-center justify-center gap-2 px-3 py-2.5 text-xs font-semibold bg-[#F97316] text-white rounded-xl hover:bg-[#FB923C] transition-colors"
                      >
                        <LogIn className="w-3.5 h-3.5" />
                        Connexion Admin
                      </Link>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          {/* Immersive View Toggle Button */}
          <button
            type="button"
            onClick={() => {
              if (!document.fullscreenElement) {
                document.documentElement.requestFullscreen().catch((err) => {
                  console.error("Error attempting to enable fullscreen:", err);
                });
              } else {
                if (document.exitFullscreen) {
                  document.exitFullscreen();
                }
              }
            }}
            aria-label="Mode Immersif"
            title="Mode Immersif Plein Écran"
            className="w-9 h-9 rounded-full bg-[#0B0B0D] text-[#F4F4F2] hover:bg-[#F97316] hover:text-white flex items-center justify-center transition-colors"
          >
            <Maximize2 className="w-4 h-4 pointer-events-none" />
          </button>

          {/* Primary Action Button mimicking the Pinterest pin Contact pill */}
          <Link
            to="/contact"
            className="inline-flex items-center gap-2.5 bg-[#0B0B0D] text-[#F4F4F2] hover:bg-[#F97316] hover:text-white pl-1.5 pr-4 py-1.5 rounded-full text-xs font-semibold transition-colors duration-200 whitespace-nowrap shrink-0"
          >
            <span className="w-6 h-6 rounded-full bg-[#F4F4F2] text-[#0B0B0D] flex items-center justify-center shrink-0">
              <Mail className="w-3 h-3" />
            </span>
            <span>{t('nav.contact')}</span>
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="md:hidden flex items-center gap-2 shrink-0">
          <div className="relative" ref={mobileLangRef}>
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setShowLang((s) => !s);
              }}
              aria-label={t('nav.selectLang')}
              className="w-9 h-9 rounded-full bg-[#141418] border border-white/15 flex items-center justify-center text-[#F4F4F2]"
            >
              <Languages className="w-4 h-4 pointer-events-none" />
            </button>
            <AnimatePresence>
              {showLang && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  className="absolute top-full right-0 mt-2 min-w-[88px] bg-[#141418] border border-white/15 p-1 rounded-xl shadow-2xl flex flex-col gap-1 z-[100]"
                >
                  {languages.map((lang) => (
                    <button
                      type="button"
                      key={lang.code}
                      onClick={() => {
                        i18n.changeLanguage(lang.code);
                        setShowLang(false);
                      }}
                      className={cn(
                        'px-3 py-1.5 text-xs font-mono rounded-lg',
                        i18n.language === lang.code ? 'bg-[#F97316] text-white' : 'text-[#F4F4F2]/75'
                      )}
                    >
                      {lang.name}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {showAdminMenu && (
            <div className="relative" ref={mobileProfileRef}>
              <button
                type="button"
                onClick={() => setShowProfile((s) => !s)}
                aria-label="Profil"
                className="w-9 h-9 rounded-full bg-[#141418] border border-white/15 flex items-center justify-center text-[#F4F4F2] overflow-hidden"
              >
                {currentUser?.photoURL ? (
                  <img src={currentUser.photoURL} alt="Profil" className="w-full h-full object-cover" />
                ) : (
                  <User className="w-4 h-4" />
                )}
              </button>
              <AnimatePresence>
                {showProfile && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    className="absolute top-full right-0 mt-2 min-w-[164px] bg-[#141418] border border-white/15 p-1.5 rounded-xl shadow-2xl flex flex-col gap-1 z-[100]"
                  >
                    {isAdminAuthenticated ? (
                      <>
                        <Link to="/dashboard" onClick={() => setShowProfile(false)} className="px-3 py-2 text-xs text-white/80 hover:bg-white/10 rounded-lg">
                          Dashboard
                        </Link>
                        <Link to="/statistics" onClick={() => setShowProfile(false)} className="px-3 py-2 text-xs text-white/80 hover:bg-white/10 rounded-lg">
                          Statistiques
                        </Link>
                        <button
                          type="button"
                          onClick={async () => {
                            await adminLogout();
                            if (currentUser) {
                              await logOut();
                            }
                            setShowProfile(false);
                          }}
                          className="px-3 py-2 text-xs text-left text-white/80 hover:bg-white/10 rounded-lg"
                        >
                          Déconnexion Admin
                        </button>
                      </>
                    ) : (
                      <Link
                        to="/admin"
                        onClick={() => setShowProfile(false)}
                        className="px-3 py-2 text-xs font-semibold text-center bg-[#F97316] text-white rounded-lg"
                      >
                        Connexion Admin
                      </Link>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          <Link
            to="/contact"
            className="px-3.5 py-2 rounded-full bg-[#F4F4F2] text-[#0B0B0D] text-xs font-semibold whitespace-nowrap shrink-0"
          >
            {t('nav.contact')}
          </Link>
        </div>
      </div>
    </header>
  );
}

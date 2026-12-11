import { Link, useLocation } from 'react-router-dom';
import { Home, Building2, Code2, Shirt, PenTool, User } from 'lucide-react';
import { cn } from '../lib/utils';
import { useTranslation } from 'react-i18next';

export default function MobileNav() {
  const location = useLocation();
  const { t } = useTranslation();

  const navButtons = [
    { name: t('nav.short.home'), path: '/', icon: Home },
    { name: t('nav.short.archi'), path: '/architecture', icon: Building2 },
    { name: t('nav.short.dev'), path: '/dev', icon: Code2 },
    { name: t('nav.short.style'), path: '/stylisme', icon: Shirt },
    { name: t('nav.short.graph'), path: '/graphisme', icon: PenTool },
    { name: t('nav.short.about'), path: '/about', icon: User },
  ];

  return (
    <nav
      aria-label="Navigation mobile"
      className="md:hidden fixed bottom-2 inset-x-3 z-50 pointer-events-none"
    >
      <div className="bg-[#141418]/95 backdrop-blur-xl border border-white/15 rounded-2xl flex items-center justify-around px-1.5 py-1.5 pointer-events-auto shadow-2xl">
        {navButtons.map((btn) => {
          const active = location.pathname === btn.path;
          return (
            <Link
              key={btn.path}
              to={btn.path}
              className={cn(
                'flex flex-col items-center justify-center px-2 py-1.5 rounded-xl transition-colors min-w-[44px] min-h-[44px]',
                active
                  ? 'bg-[#F97316] text-white'
                  : 'text-[#F4F4F2]/60 hover:text-[#F4F4F2]'
              )}
            >
              <btn.icon className="w-4 h-4" />
              <span className="text-[9px] font-medium mt-1 whitespace-nowrap">
                {btn.name}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

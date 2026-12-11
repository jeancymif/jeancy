import { Link } from 'react-router-dom';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="hidden md:block relative z-10 border-t border-white/10 mt-16 px-8 lg:px-12 py-12">
      <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-10">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 lg:gap-14">
          <div>
            <div className="text-xs font-mono text-[#F4F4F2]/45 mb-2">01 · Architecture</div>
            <Link to="/architecture" className="text-sm font-medium text-[#F4F4F2] hover:text-[#F97316] transition-colors">
              Architecture & Espace
            </Link>
          </div>
          <div>
            <div className="text-xs font-mono text-[#F4F4F2]/45 mb-2">02 · Ingénierie</div>
            <Link to="/dev" className="text-sm font-medium text-[#F4F4F2] hover:text-[#F97316] transition-colors">
              Développement Web
            </Link>
          </div>
          <div>
            <div className="text-xs font-mono text-[#F4F4F2]/45 mb-2">03 · Textile</div>
            <Link to="/stylisme" className="text-sm font-medium text-[#F4F4F2] hover:text-[#F97316] transition-colors">
              Stylisme Éditorial
            </Link>
          </div>
          <div>
            <div className="text-xs font-mono text-[#F4F4F2]/45 mb-2">04 · Direction</div>
            <Link to="/graphisme" className="text-sm font-medium text-[#F4F4F2] hover:text-[#F97316] transition-colors">
              Stratégie Graphique
            </Link>
          </div>
        </div>

        <div className="flex flex-col items-start md:items-end gap-3">
          <div className="flex items-center gap-6 text-xs text-[#F4F4F2]/60">
            <Link to="/services" className="hover:text-[#F97316] transition-colors">Services</Link>
            <Link to="/about" className="hover:text-[#F97316] transition-colors">À Propos</Link>
            <Link to="/blog" className="hover:text-[#F97316] transition-colors">Blog</Link>
            <Link to="/contact" className="hover:text-[#F97316] transition-colors">Contact</Link>
          </div>
          <div className="flex items-center gap-3 text-xs font-mono text-[#F4F4F2]/45 tabular-nums">
            <span>Paris · Kinshasa</span>
            <span aria-hidden="true">/</span>
            <span>© {year} Jeancy Mifundu</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

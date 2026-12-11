import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Building2, Code2, Shirt, PenTool } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import QuoteDisplay from '../components/QuoteDisplay';
import BirthdayCountdown from '../components/BirthdayCountdown';
import BlogPreview from '../components/BlogPreview';

import heroFigure from '../assets/images/hero_sculptural_figure_1794688879357.jpg';
import archVisual from '../assets/images/arch_brutalist_monolith_1794688878378.jpg';
import styleVisual from '../assets/images/style_avant_garde_look_1794688879280.jpg';
import graphVisual from '../assets/images/graphisme_kinetic_identity_1794688879888.jpg';

const spotlightItems = [
  {
    index: '01',
    title: 'Architecture',
    subtitle: 'Espaces & Géométrie',
    path: '/architecture',
    image: archVisual,
    icon: Building2,
  },
  {
    index: '02',
    title: 'Stylisme',
    subtitle: 'Architecture Mobile',
    path: '/stylisme',
    image: styleVisual,
    icon: Shirt,
  },
  {
    index: '03',
    title: 'Graphisme',
    subtitle: 'Systèmes Visuels',
    path: '/graphisme',
    image: graphVisual,
    icon: PenTool,
  },
  {
    index: '04',
    title: 'Dév Web',
    subtitle: 'Écosystèmes React & 3D',
    path: '/dev',
    image: heroFigure,
    icon: Code2,
  },
];

export default function Home() {
  const { t } = useTranslation();
  const [activeIndex, setActiveIndex] = useState(0);

  const currentSpotlight = spotlightItems[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? spotlightItems.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === spotlightItems.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="max-w-[1440px] mx-auto space-y-16">
      {/* Signature Hero Stage inspired by sculpted obsidian & chalk bezel */}
      <section className="relative min-h-[78vh] lg:min-h-[82vh] rounded-3xl bg-[#0D0D10] border border-white/10 overflow-hidden flex flex-col justify-between p-6 md:p-10">
        {/* Central Visual Anchor */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <img
            src={heroFigure}
            alt="Jeancy Mifundu Creative Direction"
            className="w-full h-full object-cover object-center opacity-85 md:object-contain md:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D10] via-[#0D0D10]/25 to-[#0D0D10]/60" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0D0D10]/90 via-transparent to-[#0D0D10]/85" />
        </div>

        {/* Top Stage Bar: Kicker + Upper-Right CTA */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
          <div className="text-xs font-mono text-[#F4F4F2]/70 tracking-wider">
            <span>{t('home.badge')}</span>
            <span className="mx-2 text-[#F97316]" aria-hidden="true">/</span>
            <span className="tabular-nums">Paris · Kinshasa</span>
          </div>

          <Link
            to="/services"
            className="inline-flex items-center gap-2 bg-[#F4F4F2] text-[#0B0B0D] hover:bg-[#F97316] hover:text-white px-5 py-2.5 rounded-full text-xs font-semibold transition-colors duration-200 whitespace-nowrap shrink-0"
          >
            <span>{t('home.cta')}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Middle Stage: Technical Callout Leader Lines (Desktop) */}
        <div className="relative z-10 hidden lg:grid grid-cols-12 items-center my-auto py-8 pointer-events-none">
          {/* Left Callout */}
          <div className="col-span-4 flex flex-col gap-10">
            <Link
              to="/architecture"
              onMouseEnter={() => setActiveIndex(0)}
              className="pointer-events-auto group flex items-center gap-3 w-fit"
            >
              <div className="text-left">
                <div className="text-[11px] font-mono text-[#F4F4F2]/55 group-hover:text-[#F97316] transition-colors tabular-nums">
                  01 · ARCHITECTURE
                </div>
                <div className="text-sm font-medium text-[#F4F4F2]">Espaces & Géométrie</div>
              </div>
              <div className="flex items-center">
                <span className="w-20 h-px bg-white/35 group-hover:bg-[#F97316] transition-colors" />
                <span className="w-2 h-2 rounded-full bg-[#F4F4F2] group-hover:bg-[#F97316] ring-4 ring-[#F97316]/20 transition-colors" />
              </div>
            </Link>

            <Link
              to="/graphisme"
              onMouseEnter={() => setActiveIndex(2)}
              className="pointer-events-auto group flex items-center gap-3 w-fit pl-6"
            >
              <div className="text-left">
                <div className="text-[11px] font-mono text-[#F4F4F2]/55 group-hover:text-[#F97316] transition-colors tabular-nums">
                  03 · GRAPHISME
                </div>
                <div className="text-sm font-medium text-[#F4F4F2]">Systèmes Visuels</div>
              </div>
              <div className="flex items-center">
                <span className="w-16 h-px bg-white/35 group-hover:bg-[#F97316] transition-colors" />
                <span className="w-2 h-2 rounded-full bg-[#F4F4F2] group-hover:bg-[#F97316] ring-4 ring-[#F97316]/20 transition-colors" />
              </div>
            </Link>
          </div>

          <div className="col-span-4" />

          {/* Right Callouts */}
          <div className="col-span-4 flex flex-col items-end gap-10">
            <Link
              to="/dev"
              onMouseEnter={() => setActiveIndex(3)}
              className="pointer-events-auto group flex items-center gap-3 w-fit"
            >
              <div className="flex items-center">
                <span className="w-2 h-2 rounded-full bg-[#F4F4F2] group-hover:bg-[#F97316] ring-4 ring-[#F97316]/20 transition-colors" />
                <span className="w-20 h-px bg-white/35 group-hover:bg-[#F97316] transition-colors" />
              </div>
              <div className="text-right">
                <div className="text-[11px] font-mono text-[#F4F4F2]/55 group-hover:text-[#F97316] transition-colors tabular-nums">
                  04 · DÉV WEB
                </div>
                <div className="text-sm font-medium text-[#F4F4F2]">React & Écosystèmes 3D</div>
              </div>
            </Link>

            <Link
              to="/stylisme"
              onMouseEnter={() => setActiveIndex(1)}
              className="pointer-events-auto group flex items-center gap-3 w-fit pr-6"
            >
              <div className="flex items-center">
                <span className="w-2 h-2 rounded-full bg-[#F4F4F2] group-hover:bg-[#F97316] ring-4 ring-[#F97316]/20 transition-colors" />
                <span className="w-16 h-px bg-white/35 group-hover:bg-[#F97316] transition-colors" />
              </div>
              <div className="text-right">
                <div className="text-[11px] font-mono text-[#F4F4F2]/55 group-hover:text-[#F97316] transition-colors tabular-nums">
                  02 · STYLISME
                </div>
                <div className="text-sm font-medium text-[#F4F4F2]">Architecture Mobile</div>
              </div>
            </Link>
          </div>
        </div>

        {/* Bottom Stage: Bottom-Left Headline + Bottom-Right Sculpted Chalk Inset Card */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mt-auto pt-12">
          <div className="lg:col-span-7 space-y-5">
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="font-futuristic text-3xl sm:text-5xl lg:text-6xl leading-[1.08] tracking-tight text-[#F4F4F2] uppercase"
            >
              {t('home.title')}
              <br />
              <span className="text-[#F97316]">{t('home.subtitle')}.</span>
            </motion.h1>

            <p className="text-sm md:text-base text-[#F4F4F2]/75 max-w-xl leading-relaxed">
              {t('home.desc')}
            </p>

            <QuoteDisplay page="home" />
          </div>

          {/* Sculpted Chalk Corner Spotlight Switcher */}
          <div className="lg:col-span-5 flex lg:justify-end">
            <div className="w-full max-w-sm bg-[#F4F4F2] text-[#0B0B0D] rounded-2xl p-3 shadow-2xl">
              <div className="flex items-center gap-3.5">
                <Link
                  to={currentSpotlight.path}
                  className="w-20 h-20 rounded-xl overflow-hidden bg-[#0B0B0D] shrink-0 block"
                >
                  <img
                    src={currentSpotlight.image}
                    alt={currentSpotlight.title}
                    className="w-full h-full object-cover"
                  />
                </Link>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-mono text-[#0B0B0D]/60 tabular-nums">
                      {currentSpotlight.index} / 04
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={handlePrev}
                        aria-label="Discipline précédente"
                        className="w-7 h-7 rounded-full border border-[#0B0B0D]/20 text-[#0B0B0D] hover:bg-[#0B0B0D] hover:text-[#F4F4F2] flex items-center justify-center transition-colors"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNext}
                        aria-label="Discipline suivante"
                        className="w-7 h-7 rounded-full bg-[#0B0B0D] text-[#F4F4F2] hover:bg-[#F97316] flex items-center justify-center transition-colors"
                      >
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <Link to={currentSpotlight.path} className="group block">
                    <div className="font-futuristic text-sm text-[#0B0B0D] group-hover:text-[#F97316] transition-colors truncate">
                      {currentSpotlight.title}
                    </div>
                    <div className="text-xs text-[#0B0B0D]/65 truncate mt-0.5">
                      {currentSpotlight.subtitle}
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width 4-Column Quantitative Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 border border-white/10 rounded-2xl overflow-hidden">
        {[
          { value: '42+', label: t('home.stats.projects') },
          { value: '04', label: t('home.stats.roles') },
          { value: '08+', label: t('home.stats.years') },
          { value: '18', label: t('home.stats.clients') },
        ].map((stat) => (
          <div key={stat.label} className="bg-[#141418] p-6 md:p-8">
            <div className="font-futuristic text-2xl md:text-3xl text-[#F4F4F2] tabular-nums mb-2">
              {stat.value}
            </div>
            <div className="text-xs text-[#F4F4F2]/60">{stat.label}</div>
          </div>
        ))}
      </section>

      {/* Vision Split + Studio Countdown */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 bg-[#141418] border border-white/10 rounded-2xl p-6 md:p-10 flex flex-col justify-between">
          <div>
            <span className="text-xs font-mono text-[#F97316] block mb-3">02. Approche</span>
            <h2 className="text-2xl md:text-3xl font-display font-bold text-[#F4F4F2] mb-4">
              {t('home.vision')}
            </h2>
            <p className="text-sm md:text-base text-[#F4F4F2]/70 leading-relaxed max-w-2xl">
              Chaque discipline nourrit la suivante : la rigueur structurelle de l'architecture guide l'ingénierie web, tandis que la fluidité du stylisme et la synthèse graphique sculptent des identités durables.
            </p>
          </div>

          <div className="pt-8 mt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#F4F4F2] hover:text-[#F97316] transition-colors"
            >
              <span>Découvrir le parcours</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-[#F97316] text-white hover:bg-[#FB923C] px-5 py-2.5 rounded-full text-xs font-semibold transition-colors"
            >
              <span>Démarrer un projet</span>
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col justify-center">
          <BirthdayCountdown />
        </div>
      </section>

      {/* Blog Preview Section */}
      <BlogPreview />
    </div>
  );
}

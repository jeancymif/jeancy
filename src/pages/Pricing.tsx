import { useSearchParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';

const pricingData: Record<
  string,
  {
    title: string;
    subtitle: string;
    plans: { code: string; name: string; audience: string; price: string; features: string[] }[];
  }
> = {
  graphisme: {
    title: 'Tarification Graphisme',
    subtitle: 'Identités visuelles architecturales et systèmes de marque complets.',
    plans: [
      {
        code: '01',
        name: 'Forfait Branding',
        audience: 'Pour studios & marques émergentes',
        price: '990',
        features: ['Logo & Identité vectorielle', 'Charte Graphique complète', 'Système typographique', '2 cycles de révisions'],
      },
      {
        code: '02',
        name: 'Direction Complète',
        audience: 'Pour maisons établies & campagnes',
        price: '1850',
        features: ['Système de marque étendu', 'Direction éditoriale & print', 'Kit réseaux & présentation', 'Suivi créatif prioritaire'],
      },
    ],
  },
  dev: {
    title: 'Tarification Développement Web',
    subtitle: 'Écosystèmes numériques rapides, modulaires et sur-mesure.',
    plans: [
      {
        code: '01',
        name: 'Site Vitrine',
        audience: 'Pour studios & portfolios',
        price: '1200',
        features: ['Design sur mesure', 'Responsive mobile & desktop', 'Optimisation SEO technique', '1 mois de maintenance'],
      },
      {
        code: '02',
        name: 'Application Web',
        audience: 'Pour plateformes & produits SaaS',
        price: '2500',
        features: ['Fonctionnalités avancées', 'Base de données temps réel', 'Authentification sécurisée', '3 mois de maintenance'],
      },
    ],
  },
};

export default function Pricing() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const type = searchParams.get('type') === 'dev' ? 'dev' : 'graphisme';
  const data = pricingData[type];

  return (
    <div className="max-w-5xl mx-auto space-y-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-xs font-mono text-[#F4F4F2]/60 hover:text-[#F97316] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Retour</span>
        </button>

        {/* Functional Discipline Switcher */}
        <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[#141418] border border-white/10">
          <button
            type="button"
            onClick={() => setSearchParams({ type: 'graphisme' })}
            className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
              type === 'graphisme' ? 'bg-[#F4F4F2] text-[#0B0B0D]' : 'text-[#F4F4F2]/70 hover:text-white'
            }`}
          >
            Graphisme
          </button>
          <button
            type="button"
            onClick={() => setSearchParams({ type: 'dev' })}
            className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
              type === 'dev' ? 'bg-[#F4F4F2] text-[#0B0B0D]' : 'text-[#F4F4F2]/70 hover:text-white'
            }`}
          >
            Dév Web
          </button>
        </div>
      </div>

      <div className="border-b border-white/10 pb-8">
        <span className="text-xs font-mono text-[#F97316] block mb-3">Investissement</span>
        <h1 className="font-futuristic text-3xl sm:text-5xl uppercase text-[#F4F4F2] mb-3">
          {data.title}
        </h1>
        <p className="text-sm md:text-base text-[#F4F4F2]/70">{data.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {data.plans.map((plan, i) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: i * 0.08 }}
            className="bg-[#141418] border border-white/10 rounded-3xl p-8 flex flex-col justify-between hover:border-[#F97316]/50 transition-colors"
          >
            <div>
              <div className="flex items-center justify-between text-xs font-mono text-[#F4F4F2]/55 mb-4">
                <span>{plan.audience}</span>
                <span className="text-[#F97316] tabular-nums">{plan.code}</span>
              </div>
              <h2 className="text-2xl font-display font-bold text-[#F4F4F2] mb-6">{plan.name}</h2>

              <div className="font-futuristic text-4xl md:text-5xl text-[#F4F4F2] tabular-nums mb-8">
                {plan.price} <span className="text-xl text-[#F97316]">€</span>
              </div>

              <ul className="space-y-3 border-t border-white/10 pt-6 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="text-sm text-[#F4F4F2]/80 flex items-center gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F97316] shrink-0" aria-hidden="true" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="w-full py-3.5 rounded-full bg-[#F4F4F2] text-[#0B0B0D] hover:bg-[#F97316] hover:text-white text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
            >
              <span>Commander</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

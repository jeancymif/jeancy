import { motion } from 'motion/react';
import { Cpu, Globe, Users, PenTool, Lightbulb, TrendingUp, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import QuoteDisplay from '../components/QuoteDisplay';

const services = [
  {
    code: '01',
    title: 'Design Architectural',
    desc: 'Conceptualisation d’espaces qui respirent. Du résidentiel avant-garde aux centres commerciaux fonctionnels.',
    icon: Globe,
    scopes: ['BIM', 'Modélisation 3D', 'Urbanisme'],
    path: '/architecture',
  },
  {
    code: '02',
    title: 'Ingénierie Web',
    desc: 'Construction d’écosystèmes numériques haute performance avec React, Three.js et une attention forte sur l’UX.',
    icon: Cpu,
    scopes: ['Fullstack', 'WebGL', 'Animations'],
    path: '/dev',
  },
  {
    code: '03',
    title: 'Conseil Graphique',
    desc: 'Accompagnement esthétique stratégique pour les marques cherchant à redéfinir leur langage visuel.',
    icon: Lightbulb,
    scopes: ['Branding', 'Typographie', 'Audit'],
    path: '/graphisme',
  },
  {
    code: '04',
    title: 'Stylisme de Mode',
    desc: 'Création de récits visuels à travers le vêtement. Éditorial, célébrités et consulting haute-couture.',
    icon: Users,
    scopes: ['Éditorial', 'Personnel', 'Défilé'],
    path: '/stylisme',
  },
  {
    code: '05',
    title: 'Identité Visuelle',
    desc: 'Création de logotypes et de systèmes de marque qui résonnent avec la pureté architecturale.',
    icon: PenTool,
    scopes: ['Logo', 'Print', 'Digital'],
    path: '/pricing?type=graphisme',
  },
  {
    code: '06',
    title: 'Croissance Stratégique',
    desc: 'Aider les créatifs et les entreprises à développer leur vision grâce à une stratégie axée sur le design.',
    icon: TrendingUp,
    scopes: ['Scaling', 'Positionnement', 'Systèmes'],
    path: '/contact',
  },
];

export default function Services() {
  return (
    <div className="max-w-[1440px] mx-auto space-y-16">
      <QuoteDisplay page="services" />

      <section className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
        <div>
          <span className="text-xs font-mono text-[#F97316] block mb-3">Savoir-Faire</span>
          <h1 className="font-futuristic text-4xl sm:text-6xl uppercase text-[#F4F4F2]">
            Expertise
          </h1>
        </div>
        <p className="text-sm md:text-base text-[#F4F4F2]/70 max-w-xl leading-relaxed">
          Une fusion de précision technique et de vision artistique à travers six disciplines complémentaires.
        </p>
      </section>

      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 border border-white/10 rounded-3xl overflow-hidden"
      >
        {services.map((service) => (
          <Link
            key={service.code}
            to={service.path}
            className="bg-[#141418] hover:bg-[#1B1B21] p-8 md:p-10 flex flex-col justify-between transition-colors group"
          >
            <div>
              <div className="flex items-center justify-between mb-8">
                <span className="font-mono text-xs text-[#F97316] tabular-nums">{service.code}</span>
                <service.icon className="w-5 h-5 text-[#F4F4F2]/75 group-hover:text-[#F97316] transition-colors" />
              </div>
              <h2 className="text-xl font-display font-bold text-[#F4F4F2] mb-3">
                {service.title}
              </h2>
              <p className="text-sm text-[#F4F4F2]/65 leading-relaxed mb-8">
                {service.desc}
              </p>
            </div>

            <div className="pt-5 border-t border-white/10 flex items-center justify-between gap-4">
              <div className="text-xs font-mono text-[#F4F4F2]/55 truncate">
                {service.scopes.join(' · ')}
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#F4F4F2]/60 group-hover:text-[#F97316] shrink-0 transition-colors" />
            </div>
          </Link>
        ))}
      </motion.section>
    </div>
  );
}

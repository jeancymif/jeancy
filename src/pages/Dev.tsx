import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Code2, Cpu, Globe, ArrowUpRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { db } from '../lib/firebase';
import { handleFirestoreError, OperationType } from '../lib/firestoreError';
import { collection, query, where, limit, onSnapshot } from 'firebase/firestore';
import QuoteDisplay from '../components/QuoteDisplay';
import ProjectCard, { ProjectItem } from '../components/ProjectCard';
import spatialConfigImg from '../assets/images/dev_proj_spatial_configurator_1796741158273.jpg';
import fintechPlatformImg from '../assets/images/dev_proj_fintech_platform_1796741158720.jpg';
import editorialCommerceImg from '../assets/images/dev_proj_editorial_commerce_1796741158887.jpg';

const capabilities = [
  {
    code: '01',
    icon: Code2,
    title: 'Frontend Visionnaire',
    desc: 'React, Three.js et animations millimétrées pour des interfaces rapides et mémorables.',
  },
  {
    code: '02',
    icon: Cpu,
    title: 'Architecture Backend',
    desc: 'Systèmes robustes, API scalables et bases temps réel conçus avec précision.',
  },
  {
    code: '03',
    icon: Globe,
    title: 'Performance Globale',
    desc: 'Optimisation SEO, accessibilité WCAG et temps de chargement maîtrisés.',
  },
];

const techStack = ['React', 'Next.js', 'Vite', 'TypeScript', 'Three.js', 'Tailwind CSS', 'Node.js', 'Firebase'];

const curatedDevProjects: ProjectItem[] = [
  {
    id: 'curated-dev-configurateur-3d',
    title: 'Configurateur Spatial 3D',
    category: 'WebGL · Three.js · React',
    year: '2026',
    imageUrl: spatialConfigImg,
    description:
      'Application web temps réel permettant d’explorer et de configurer des volumes architecturaux en 3D directement dans le navigateur.',
  },
  {
    id: 'curated-dev-observatoire-saas',
    title: 'Observatoire Financier SaaS',
    category: 'TypeScript · Architecture API',
    year: '2025',
    imageUrl: fintechPlatformImg,
    description:
      'Tableau de bord analytique haute performance conçu pour visualiser des flux financiers multi-devises avec une latence minimale.',
  },
  {
    id: 'curated-dev-vitrine-aethel',
    title: 'Vitrine Maison Aethel',
    category: 'E-Commerce · Direction UI',
    year: '2025',
    imageUrl: editorialCommerceImg,
    description:
      'Expérience web sur-mesure alliant typographie éditoriale, transitions fluides et tunnel de commande sécurisé.',
  },
];

export default function Dev() {
  const navigate = useNavigate();
  const [firestoreProjects, setFirestoreProjects] = useState<ProjectItem[]>([]);

  useEffect(() => {
    const q = query(collection(db, 'cards'), where('page', '==', 'dev'), limit(24));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        setFirestoreProjects(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as ProjectItem)));
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'cards');
      }
    );
    return () => unsubscribe();
  }, []);

  const projects = [
    ...firestoreProjects,
    ...curatedDevProjects.filter(
      (curated) => !firestoreProjects.some((item) => item.title === curated.title)
    ),
  ];

  return (
    <div className="max-w-[1440px] mx-auto space-y-20">
      <QuoteDisplay page="dev" />

      {/* Precision Engineering Header */}
      <section className="bg-[#141418] border border-white/10 rounded-3xl p-8 md:p-14 flex flex-col lg:flex-row lg:items-end justify-between gap-10">
        <div className="max-w-3xl">
          <span className="text-xs font-mono text-[#F97316] block mb-4">02 · Ingénierie Numérique</span>
          <h1 className="font-futuristic text-4xl sm:text-6xl lg:text-7xl uppercase leading-tight text-[#F4F4F2] mb-6">
            Dév <span className="text-outline">Web</span>
          </h1>
          <p className="text-base md:text-lg text-[#F4F4F2]/70 leading-relaxed">
            Ingénierie de pointe pour le web moderne. Construction d'écosystèmes numériques performants où l'architecture logicielle rencontre la clarté visuelle.
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate('/pricing?type=dev')}
          className="inline-flex items-center gap-2.5 bg-[#F4F4F2] text-[#0B0B0D] hover:bg-[#F97316] hover:text-white px-6 py-3.5 rounded-full text-xs font-semibold transition-colors whitespace-nowrap shrink-0 self-start lg:self-end"
        >
          <span>Voir les tarifs</span>
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </section>

      {/* 3-Column Capability Matrix */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10 border border-white/10 rounded-2xl overflow-hidden">
        {capabilities.map((item) => (
          <div key={item.code} className="bg-[#141418] p-8 md:p-10 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-8">
                <span className="font-mono text-xs text-[#F97316] tabular-nums">{item.code}</span>
                <item.icon className="w-5 h-5 text-[#F4F4F2]/75" />
              </div>
              <h2 className="text-xl font-display font-bold text-[#F4F4F2] mb-3">{item.title}</h2>
              <p className="text-sm text-[#F4F4F2]/65 leading-relaxed">{item.desc}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Clean Technical Stack Strip (Zero Pill Clutter) */}
      <section className="border-y border-white/10 py-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <span className="text-xs font-mono text-[#F4F4F2]/55 shrink-0">Stack Technique</span>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-mono text-[#F4F4F2]/85">
          {techStack.map((tech, idx) => (
            <span key={tech} className="inline-flex items-center gap-6">
              <span>{tech}</span>
              {idx < techStack.length - 1 && (
                <span className="text-[#F97316]/60" aria-hidden="true">·</span>
              )}
            </span>
          ))}
        </div>
      </section>

      {/* Web Experiences Grid (Landscape) */}
      <section>
        <div className="flex items-end justify-between border-b border-white/10 pb-5 mb-10">
          <div>
            <span className="text-xs font-mono text-[#F97316] block mb-2">Réalisations</span>
            <h2 className="text-2xl md:text-4xl font-display font-bold text-[#F4F4F2]">
              Expériences Web
            </h2>
          </div>
          <span className="text-xs font-mono text-[#F4F4F2]/55 tabular-nums">
            {projects.length} {projects.length > 1 ? 'projets' : 'projet'}
          </span>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {projects.map((item, i) => (
            <ProjectCard key={item.id} item={item} index={i} orientation="landscape" />
          ))}
        </motion.div>
      </section>
    </div>
  );
}

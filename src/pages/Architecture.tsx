import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { db } from '../lib/firebase';
import { handleFirestoreError, OperationType } from '../lib/firestoreError';
import { collection, query, where, limit, onSnapshot } from 'firebase/firestore';
import QuoteDisplay from '../components/QuoteDisplay';
import ProjectCard, { ProjectItem } from '../components/ProjectCard';
import archVisual from '../assets/images/arch_brutalist_monolith_1794688878378.jpg';
import heroFigure from '../assets/images/hero_sculptural_figure_1794688879357.jpg';
import pavilionImg from '../assets/images/arch_proj_kinshasa_pavilion_1796741161693.jpg';
import basaltVillaImg from '../assets/images/arch_proj_basalt_villa_1796741157373.jpg';
import civicAtriumImg from '../assets/images/arch_proj_civic_atrium_1796741158535.jpg';

const expertiseItems = [
  { code: '01', name: 'Planification Urbaine' },
  { code: '02', name: 'Résidentiel Haut de Gamme' },
  { code: '03', name: 'Modélisation BIM & 3D' },
  { code: '04', name: 'Design Brutaliste & Minimaliste' },
];

const curatedArchitectureProjects: ProjectItem[] = [
  {
    id: 'curated-arch-pavillon-gombe',
    title: 'Pavillon Culturel de la Gombe',
    category: 'Architecture Culturelle · Kinshasa',
    year: '2026',
    imageUrl: pavilionImg,
    description:
      "Structure en porte-à-faux mêlant béton brut, bois tropical et miroir d'eau pour un espace d'exposition ouvert sur la lumière du crépuscule.",
  },
  {
    id: 'curated-arch-villa-basalte',
    title: 'Villa Basalte & Horizon',
    category: 'Résidentiel Haut de Gamme',
    year: '2025',
    imageUrl: basaltVillaImg,
    description:
      "Résidence suspendue en pierre basaltique noire et vitrage panoramique, articulée autour de lignes horizontales épurées face à l'océan.",
  },
  {
    id: 'curated-arch-atrium-nexus',
    title: 'Atrium Civique Nexus',
    category: 'Espace Public · Brutalisme',
    year: '2025',
    imageUrl: civicAtriumImg,
    description:
      'Volume monumental en béton banché et acier anodisé, rythmé par une verrière zénithale sculptant la lumière naturelle.',
  },
];

export default function Architecture() {
  const [firestoreProjects, setFirestoreProjects] = useState<ProjectItem[]>([]);

  useEffect(() => {
    const q = query(collection(db, 'cards'), where('page', '==', 'architecture'), limit(24));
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
    ...curatedArchitectureProjects.filter(
      (curated) => !firestoreProjects.some((item) => item.title === curated.title)
    ),
  ];

  return (
    <div className="max-w-[1440px] mx-auto space-y-20">
      <QuoteDisplay page="architecture" />

      {/* Split Architectural Hero */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="lg:col-span-6 bg-[#141418] border border-white/10 rounded-3xl p-8 md:p-12 flex flex-col justify-between"
        >
          <div>
            <span className="text-xs font-mono text-[#F97316] block mb-4">01 · Discipline Spatiale</span>
            <h1 className="font-futuristic text-3xl sm:text-5xl lg:text-6xl uppercase leading-tight text-[#F4F4F2] mb-6">
              Archi<span className="text-outline">tecture</span>
            </h1>
            <p className="text-base md:text-lg text-[#F4F4F2]/70 leading-relaxed mb-10">
              Conception d'espaces qui respirent, entre brutalisme moderne et fluidité organique. Chaque volume est pensé comme une expérience sensorielle durable.
            </p>
          </div>

          <div className="border-t border-white/10 pt-6">
            <h2 className="text-xs font-mono text-[#F4F4F2]/55 uppercase tracking-wider mb-4">
              Expertise Spatiale
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {expertiseItems.map((item) => (
                <div
                  key={item.code}
                  className="flex items-center gap-3 py-2 border-b border-white/5 text-sm text-[#F4F4F2]/85"
                >
                  <span className="font-mono text-xs text-[#F97316] tabular-nums">{item.code}</span>
                  <span>{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="lg:col-span-6 grid grid-cols-2 gap-4 items-stretch">
          <div className="rounded-3xl overflow-hidden border border-white/10 bg-[#141418]">
            <img
              src={archVisual}
              alt="Pavillon brutaliste en béton et verre"
              className="w-full h-full object-cover min-h-[320px] hover:scale-[1.03] transition-transform duration-500"
            />
          </div>
          <div className="rounded-3xl overflow-hidden border border-white/10 bg-[#141418] mt-8">
            <img
              src={heroFigure}
              alt="Étude de silhouette architecturale"
              className="w-full h-full object-cover min-h-[320px] hover:scale-[1.03] transition-transform duration-500"
            />
          </div>
        </div>
      </section>

      {/* Selected Projects (Landscape) */}
      <section>
        <div className="flex items-end justify-between border-b border-white/10 pb-5 mb-10">
          <div>
            <span className="text-xs font-mono text-[#F97316] block mb-2">Portfolio</span>
            <h2 className="text-2xl md:text-4xl font-display font-bold text-[#F4F4F2]">
              Projets Sélectionnés
            </h2>
          </div>
          <span className="text-xs font-mono text-[#F4F4F2]/55 tabular-nums">
            {projects.length} {projects.length > 1 ? 'réalisations' : 'réalisation'}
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

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { db } from '../lib/firebase';
import { collection, query, where, onSnapshot } from 'firebase/firestore';
import QuoteDisplay from '../components/QuoteDisplay';
import ProjectCard, { ProjectItem } from '../components/ProjectCard';
import graphVisual from '../assets/images/graphisme_kinetic_identity_1794688879888.jpg';

const pillars = [
  { code: '01', name: 'Branding & Systèmes' },
  { code: '02', name: 'Typographie Sur-Mesure' },
  { code: '03', name: 'Mise en Page Éditoriale' },
  { code: '04', name: 'Audit Esthétique' },
];

export default function Graphisme() {
  const navigate = useNavigate();
  const [projects, setProjects] = useState<ProjectItem[]>([]);

  useEffect(() => {
    const q = query(collection(db, 'cards'), where('page', '==', 'graphisme'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setProjects(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as ProjectItem)));
    });
    return () => unsubscribe();
  }, []);

  return (
    <div className="max-w-[1440px] mx-auto space-y-20">
      <QuoteDisplay page="graphisme" />

      {/* Graphic Strategy Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        <div className="lg:col-span-7 bg-[#141418] border border-white/10 rounded-3xl p-8 md:p-12 flex flex-col justify-between">
          <div>
            <span className="text-xs font-mono text-[#F97316] block mb-4">04 · Direction Artistique</span>
            <h1 className="font-futuristic text-4xl sm:text-6xl uppercase leading-tight text-[#F4F4F2] mb-6">
              Graph<span className="text-outline">isme</span>
            </h1>
            <p className="text-base md:text-lg text-[#F4F4F2]/70 leading-relaxed mb-10">
              Conseiller en stratégie esthétique : conception de langages visuels complets, systèmes typographiques propriétaires et chartes graphiques architecturales qui dépassent le simple logotype.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {pillars.map((pillar) => (
              <div
                key={pillar.code}
                className="bg-[#0B0B0D] border border-white/10 rounded-2xl p-5 hover:border-[#F97316]/50 transition-colors"
              >
                <div className="font-mono text-xs text-[#F97316] tabular-nums mb-2">{pillar.code}</div>
                <div className="text-sm font-semibold text-[#F4F4F2]">{pillar.name}</div>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs font-mono text-[#F4F4F2]/55">Identité · Print · Digital</span>
            <button
              type="button"
              onClick={() => navigate('/pricing?type=graphisme')}
              className="inline-flex items-center gap-2 bg-[#F4F4F2] text-[#0B0B0D] hover:bg-[#F97316] hover:text-white px-5 py-2.5 rounded-full text-xs font-semibold transition-colors"
            >
              <span>Voir les tarifs</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-3xl overflow-hidden border border-white/10 bg-[#0B0B0D] flex items-center justify-center p-6">
          <div className="relative w-full aspect-square rounded-2xl overflow-hidden">
            <img
              src={graphVisual}
              alt="Objet optique de direction graphique"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Campaigns Grid */}
      <section>
        <div className="flex items-end justify-between border-b border-white/10 pb-5 mb-10">
          <div>
            <span className="text-xs font-mono text-[#F97316] block mb-2">Archives</span>
            <h2 className="text-2xl md:text-4xl font-display font-bold text-[#F4F4F2]">
              Campagnes Visuelles
            </h2>
          </div>
          <span className="text-xs font-mono text-[#F4F4F2]/55 tabular-nums">
            {projects.length} {projects.length > 1 ? 'campagnes' : 'campagne'}
          </span>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {projects.length > 0 ? (
            projects.map((item, i) => <ProjectCard key={item.id} item={item} index={i} />)
          ) : (
            <div className="col-span-full bg-[#141418] border border-white/10 rounded-2xl text-center py-16 px-6 text-[#F4F4F2]/60 text-sm">
              Aucune campagne disponible pour le moment. Ajoutez des visuels depuis le dashboard.
            </div>
          )}
        </motion.div>
      </section>
    </div>
  );
}

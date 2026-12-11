import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { db } from '../lib/firebase';
import { collection, query, where, onSnapshot } from 'firebase/firestore';
import QuoteDisplay from '../components/QuoteDisplay';
import ProjectCard, { ProjectItem } from '../components/ProjectCard';
import styleVisual from '../assets/images/style_avant_garde_look_1794688879280.jpg';

export default function Stylisme() {
  const [projects, setProjects] = useState<ProjectItem[]>([]);

  useEffect(() => {
    const q = query(collection(db, 'cards'), where('page', '==', 'stylisme'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setProjects(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as ProjectItem)));
    });
    return () => unsubscribe();
  }, []);

  return (
    <div className="max-w-[1440px] mx-auto space-y-20">
      <QuoteDisplay page="stylisme" />

      {/* Editorial Lookbook Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 bg-[#141418] border border-white/10 rounded-3xl p-8 md:p-12 flex flex-col justify-between">
          <div>
            <span className="text-xs font-mono text-[#F97316] block mb-4">03 · Direction Textile</span>
            <h1 className="font-futuristic text-4xl sm:text-5xl lg:text-6xl uppercase leading-tight text-[#F4F4F2] mb-8">
              Stylisme
              <br />
              <span className="text-[#F97316]">Éditorial</span>
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm md:text-base text-[#F4F4F2]/75 leading-relaxed">
              <p>
                La mode est une architecture mobile. Le textile devient un matériau structurel pour sculpter des silhouettes d'identité et de présence.
              </p>
              <p>
                Consulting pour personnalités et maisons indépendantes, fusionnant l'héritage visuel congolais avec le minimalisme architectural européen.
              </p>
            </div>
          </div>

          <div className="mt-10 pt-8 border-t border-white/10 grid grid-cols-2 gap-6">
            <div>
              <div className="font-futuristic text-3xl text-[#F4F4F2] tabular-nums">15</div>
              <div className="text-xs text-[#F4F4F2]/55 mt-1">Collections Consultées</div>
            </div>
            <div>
              <div className="font-futuristic text-3xl text-[#F97316] tabular-nums">03</div>
              <div className="text-xs text-[#F4F4F2]/55 mt-1">Axes : Avant-Garde · Brut · Tailoring</div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 relative rounded-3xl overflow-hidden border border-white/10 bg-[#141418] min-h-[420px]">
          <img
            src={styleVisual}
            alt="Silhouette stylisme avant-garde"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D] via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 bg-[#F4F4F2] text-[#0B0B0D] rounded-2xl p-4 flex items-center justify-between gap-4">
            <div>
              <div className="text-xs font-mono text-[#0B0B0D]/60">Vision Créative</div>
              <div className="text-sm font-display font-bold">Avant-Garde · Minimalisme</div>
            </div>
            <span className="text-xs font-mono text-[#F97316]">2026</span>
          </div>
        </div>
      </section>

      {/* Collections Gallery */}
      <section>
        <div className="flex items-end justify-between border-b border-white/10 pb-5 mb-10">
          <div>
            <span className="text-xs font-mono text-[#F97316] block mb-2">Lookbook</span>
            <h2 className="text-2xl md:text-4xl font-display font-bold text-[#F4F4F2]">
              Collections & Éditoriaux
            </h2>
          </div>
          <span className="text-xs font-mono text-[#F4F4F2]/55 tabular-nums">
            {projects.length} {projects.length > 1 ? 'séries' : 'série'}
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
              Aucune collection disponible pour le moment. Ajoutez des visuels depuis le dashboard.
            </div>
          )}
        </motion.div>
      </section>
    </div>
  );
}

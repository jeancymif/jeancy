import { motion } from 'motion/react';
import { Building2, Scissors, Triangle, PenTool, HeartHandshake, Globe2, Users, Sprout } from 'lucide-react';
import QuoteDisplay from '../components/QuoteDisplay';
import aboutPortrait from '../assets/images/about_creative_portrait_1794688880333.jpg';

const partners = [
  { name: 'Studio MK2', role: 'Design Architecture', icon: Building2 },
  { name: 'Maison Margiela', role: 'Collaboration Stylisme', icon: Scissors },
  { name: 'Vercel', role: 'Partenaire Technologique', icon: Triangle },
  { name: 'Ogilvy Paris', role: 'Direction Artistique', icon: PenTool },
];

const ngos = [
  { name: 'Croix-Rouge', role: 'Aide Humanitaire', icon: HeartHandshake },
  { name: 'Amnesty Int.', role: 'Droits Humains', icon: Globe2 },
  { name: 'MSF', role: 'Soutien Médical', icon: Users },
  { name: 'Greenpeace', role: 'Écologie & Climat', icon: Sprout },
];

export default function About() {
  return (
    <div className="max-w-[1440px] mx-auto space-y-20">
      <QuoteDisplay page="about" />

      {/* Monograph Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="lg:col-span-5 flex flex-col justify-between gap-6"
        >
          <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-[#141418] aspect-[3/4]">
            <img
              src={aboutPortrait}
              alt="Jeancy Mifundu"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/80 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-xs font-mono text-[#F4F4F2]/80">
              <span>Jeancy Mifundu</span>
              <span className="text-[#F97316]">Paris · Kinshasa</span>
            </div>
          </div>

          <div className="bg-[#141418] border border-white/10 rounded-2xl p-6 md:p-8">
            <span className="text-xs font-mono text-[#F97316] block mb-3">La Philosophie</span>
            <p className="text-base md:text-lg text-[#F4F4F2]/85 leading-relaxed">
              « Concevoir un bâtiment, c'est coder une interface physique. Styliser un corps, c'est architecturer une forme en mouvement. Développer un site, c'est dessiner le plan d'un espace numérique. »
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="lg:col-span-7 bg-[#141418] border border-white/10 rounded-3xl p-8 md:p-12 flex flex-col justify-between"
        >
          <div>
            <span className="text-xs font-mono text-[#F97316] block mb-4">Profil & Parcours</span>
            <h1 className="font-futuristic text-4xl sm:text-6xl uppercase leading-tight text-[#F4F4F2] mb-8">
              Qui <span className="text-outline">suis-je ?</span>
            </h1>

            <div className="space-y-6 text-base text-[#F4F4F2]/75 leading-relaxed">
              <p>
                Jeancy Mifundu est un polymathe né au Congo, travaillant à la pointe du design multidisciplinaire. Avec une formation en <span className="text-[#F4F4F2] font-medium">Architecture</span> et une maîtrise approfondie du <span className="text-[#F4F4F2] font-medium">Développement Full-stack</span>, il évolue là où les structures physiques et numériques convergent.
              </p>
              <p>
                Son parcours a commencé par le dessin de plans architecturaux, avant de s'étendre naturellement vers la <span className="text-[#F4F4F2] font-medium">Haute-Couture</span>. En tant que styliste, il aborde le vêtement comme une architecture mobile axée sur la coupe et la narration textile.
              </p>
              <p>
                Aujourd'hui, comme <span className="text-[#F4F4F2] font-medium">Conseiller Graphique</span> et <span className="text-[#F4F4F2] font-medium">Développeur Web</span>, il accompagne des marques visionnaires dans la construction de leurs écosystèmes visuels et digitaux.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-10 mt-10 border-t border-white/10">
            <div>
              <h2 className="text-xs font-mono text-[#F4F4F2]/55 uppercase tracking-wider mb-4">
                Valeurs Fondamentales
              </h2>
              <ul className="space-y-2 text-sm text-[#F4F4F2]/85">
                <li>01 · Intégrité Structurelle</li>
                <li>02 · Souveraineté Numérique</li>
                <li>03 · Précision Esthétique</li>
                <li>04 · Pensée Omnicanale</li>
              </ul>
            </div>
            <div>
              <h2 className="text-xs font-mono text-[#F4F4F2]/55 uppercase tracking-wider mb-4">
                Ancrage Géographique
              </h2>
              <p className="text-sm text-[#F4F4F2]/85 leading-relaxed">
                Opérations globales entre <span className="text-[#F97316]">Paris</span> et <span className="text-[#F97316]">Kinshasa</span>, avec collaborations internationales.
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Partners */}
      <section className="space-y-8">
        <div className="flex items-end justify-between border-b border-white/10 pb-5">
          <div>
            <span className="text-xs font-mono text-[#F97316] block mb-2">Collaborations</span>
            <h2 className="text-2xl md:text-4xl font-display font-bold text-[#F4F4F2]">
              Partenaires & Clients
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {partners.map((partner) => (
            <div
              key={partner.name}
              className="bg-[#141418] border border-white/10 rounded-2xl p-6 hover:border-[#F97316]/50 transition-colors"
            >
              <div className="w-10 h-10 rounded-full bg-[#F4F4F2] text-[#0B0B0D] flex items-center justify-center mb-6">
                <partner.icon className="w-4 h-4" />
              </div>
              <h3 className="text-base font-display font-bold text-[#F4F4F2]">{partner.name}</h3>
              <p className="text-xs text-[#F4F4F2]/55 mt-1">{partner.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Community Engagement */}
      <section className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <span className="text-xs font-mono text-[#F97316] block mb-2">Impact Social</span>
            <h2 className="text-2xl md:text-4xl font-display font-bold text-[#F4F4F2]">
              Engagement Communautaire
            </h2>
          </div>
          <p className="text-sm text-[#F4F4F2]/65 max-w-md">
            Contribution bénévole en stratégie visuelle et numérique auprès d'organisations humanitaires et environnementales.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {ngos.map((ong) => (
            <div
              key={ong.name}
              className="bg-[#141418] border border-white/10 rounded-2xl p-6 hover:border-[#F97316]/50 transition-colors"
            >
              <div className="w-10 h-10 rounded-full bg-[#0B0B0D] border border-white/15 text-[#F97316] flex items-center justify-center mb-6">
                <ong.icon className="w-4 h-4" />
              </div>
              <h3 className="text-base font-display font-bold text-[#F4F4F2]">{ong.name}</h3>
              <p className="text-xs text-[#F4F4F2]/55 mt-1">{ong.role}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, X, Layers } from 'lucide-react';

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  year: string;
  imageUrl?: string;
  description?: string;
  page?: string;
}

interface ProjectCardProps {
  item: ProjectItem;
  index?: number;
  orientation?: 'portrait' | 'landscape';
}

export default function ProjectCard({ item, index = 0, orientation = 'portrait' }: ProjectCardProps) {
  const [imgError, setImgError] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const aspectClass = orientation === 'landscape' ? 'aspect-video' : 'aspect-[4/5]';

  return (
    <>
      <motion.article
        variants={{
          hidden: { opacity: 0, y: 18 },
          visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.45, delay: Math.min(index * 0.06, 0.3), ease: [0.16, 1, 0.3, 1] },
          },
        }}
        onClick={() => setIsOpen(true)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setIsOpen(true);
          }
        }}
        className="group relative rounded-2xl overflow-hidden bg-[#141418] border border-white/10 hover:border-[#F97316]/60 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
      >
        <div className={`relative ${aspectClass} w-full overflow-hidden bg-[#0B0B0D]`}>
          {item.imageUrl && !imgError ? (
            <img
              src={item.imageUrl}
              alt={item.title}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#141418] to-[#0B0B0D]">
              <Layers className="w-8 h-8 text-[#F97316]/70 mb-3" />
              <span className="text-sm font-medium text-[#F4F4F2]/70">{item.title}</span>
            </div>
          )}

          {/* Measured contrast scrim */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D] via-[#0B0B0D]/35 to-transparent" />

          {/* Corner technical coordinate index */}
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-[11px] font-mono tabular-nums text-[#F4F4F2]/75">
            <span>{String(index + 1).padStart(2, '0')}</span>
            <span>{item.year}</span>
          </div>

          {/* Bottom caption + sculpted chalk action button */}
          <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-4">
            <div className="min-w-0">
              <p className="text-xs text-[#F4F4F2]/65 mb-1 truncate">
                {item.category}
              </p>
              <h3 className="text-lg font-display font-bold text-[#F4F4F2] leading-snug truncate">
                {item.title}
              </h3>
            </div>
            <span className="w-9 h-9 rounded-full bg-[#F4F4F2] text-[#0B0B0D] flex items-center justify-center shrink-0 group-hover:bg-[#F97316] group-hover:text-white transition-colors duration-200">
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </div>
        </div>
      </motion.article>

      {/* High-contrast Lightbox Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-[200] bg-black/85 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className={`relative w-full ${orientation === 'landscape' ? 'max-w-5xl' : 'max-w-4xl'} bg-[#141418] border border-white/15 rounded-3xl overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-12`}
            >
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Fermer l'aperçu"
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#F4F4F2] text-[#0B0B0D] hover:bg-[#F97316] hover:text-white flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className={`md:col-span-7 bg-[#0B0B0D] ${orientation === 'landscape' ? 'aspect-video md:aspect-auto md:min-h-[380px]' : 'aspect-[4/3] md:aspect-auto md:min-h-[420px]'}`}>
                {item.imageUrl && !imgError ? (
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-8">
                    <Layers className="w-12 h-12 text-[#F97316]/60" />
                  </div>
                )}
              </div>

              <div className="md:col-span-5 p-6 md:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono tabular-nums text-[#F4F4F2]/60 mb-4">
                    <span>{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.year}</span>
                  </div>
                  <h3 className="text-2xl font-display font-bold text-[#F4F4F2] mb-4">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#F4F4F2]/70 leading-relaxed">
                    {item.description || 'Réalisation sélectionnée du studio Jeancy Mifundu, alliant précision structurelle et direction artistique contemporaine.'}
                  </p>
                </div>

                <div className="pt-6 mt-8 border-t border-white/10 flex items-center justify-between text-xs font-mono text-[#F4F4F2]/55">
                  <span>Jeancy Mifundu Studio</span>
                  <span className="text-[#F97316]">{item.year}</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

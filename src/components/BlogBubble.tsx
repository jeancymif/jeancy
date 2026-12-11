import { Link } from 'react-router-dom';
import { Newspaper } from 'lucide-react';
import { motion } from 'motion/react';

export default function BlogBubble() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="hidden md:block fixed z-[90] bottom-24 right-8 lg:right-10"
    >
      <Link
        to="/blog"
        aria-label="Lire le blog"
        title="Lire le blog"
        className="w-11 h-11 rounded-full bg-[#141418] border border-white/15 flex items-center justify-center hover:bg-[#F97316] hover:border-[#F97316] text-[#F4F4F2]/80 hover:text-white transition-colors duration-200 shadow-xl"
      >
        <Newspaper className="w-4 h-4" />
      </Link>
    </motion.div>
  );
}

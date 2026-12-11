import { motion } from 'motion/react';
import { BLOG_POSTS } from '../data/blogPosts';
import { ArrowRight, Newspaper } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function BlogPreview() {
  return (
    <section className="py-16 border-t border-white/10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <span className="text-xs font-mono text-[#F97316] block mb-2">03. Journal & Analyses</span>
          <h2 className="text-2xl md:text-3xl font-display font-bold text-[#F4F4F2]">
            Derniers Articles
          </h2>
        </div>
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-xs font-medium text-[#F4F4F2]/80 hover:text-[#F97316] transition-colors whitespace-nowrap shrink-0 group"
        >
          <span>Tout explorer</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {BLOG_POSTS.map((post, index) => (
          <motion.article
            key={post.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: index * 0.08 }}
            className="group bg-[#141418] border border-white/10 rounded-2xl overflow-hidden hover:border-[#F97316]/50 transition-colors flex flex-col"
          >
            <Link to={`/blog/${post.id}`} className="relative h-52 overflow-hidden bg-[#0B0B0D] block">
              {post.image ? (
                <img
                  src={post.image}
                  alt={post.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <Newspaper className="w-8 h-8 text-[#F97316]/60" />
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#141418] via-transparent to-transparent opacity-70" />
            </Link>

            <div className="p-6 flex-1 flex flex-col">
              {/* Unboxed metadata with typographic separators */}
              <div className="flex items-center gap-2 text-xs font-mono text-[#F4F4F2]/55 mb-3 tabular-nums">
                <span className="text-[#F97316]">{post.category}</span>
                <span aria-hidden="true">·</span>
                <span>{post.date}</span>
                <span aria-hidden="true">·</span>
                <span>{post.readTime}</span>
              </div>

              <h3 className="text-lg font-display font-bold text-[#F4F4F2] mb-3 group-hover:text-[#F97316] transition-colors line-clamp-2">
                <Link to={`/blog/${post.id}`}>{post.title}</Link>
              </h3>

              <p className="text-[#F4F4F2]/65 text-sm mb-6 line-clamp-3 leading-relaxed flex-1">
                {post.summary}
              </p>

              <Link
                to={`/blog/${post.id}`}
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#F4F4F2] group-hover:text-[#F97316] transition-colors pt-4 border-t border-white/10"
              >
                <span>Lire l'article</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

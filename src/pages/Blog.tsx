import { useState } from 'react';
import { motion } from 'motion/react';
import { BLOG_POSTS } from '../data/blogPosts';
import { ArrowRight, Search } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Blog() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tous');

  const categories = ['Tous', ...Array.from(new Set(BLOG_POSTS.map((p) => p.category)))];

  const filteredPosts = BLOG_POSTS.filter((post) => {
    const matchesCategory = selectedCategory === 'Tous' || post.category === selectedCategory;
    const matchesSearch =
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.summary.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.category.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-[1440px] mx-auto space-y-12">
      <section className="bg-[#141418] border border-white/10 rounded-3xl p-8 md:p-12 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
        <div className="max-w-2xl">
          <span className="text-xs font-mono text-[#F97316] block mb-3">Articles & Réflexions</span>
          <h1 className="font-futuristic text-4xl sm:text-6xl uppercase text-[#F4F4F2] mb-4">
            Le <span className="text-[#F97316]">Blog</span>
          </h1>
          <p className="text-sm md:text-base text-[#F4F4F2]/70 leading-relaxed">
            Analyses sur l'innovation, les infrastructures technologiques et le développement durable en République Démocratique du Congo.
          </p>
        </div>

        <div className="w-full lg:w-80 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#F4F4F2]/40" />
          <input
            type="text"
            placeholder="Rechercher un article..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-[#0B0B0D] border border-white/15 rounded-full py-3 pl-11 pr-5 text-sm text-[#F4F4F2] placeholder-[#F4F4F2]/40 focus:outline-none focus:border-[#F97316] transition-colors"
          />
        </div>
      </section>

      {/* Interactive Category Filter Buttons */}
      <div className="flex flex-wrap items-center gap-2">
        {categories.map((cat) => (
          <button
            type="button"
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-full text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              selectedCategory === cat
                ? 'bg-[#F4F4F2] text-[#0B0B0D]'
                : 'bg-[#141418] text-[#F4F4F2]/70 border border-white/10 hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPosts.map((post, index) => (
          <motion.article
            key={post.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.06 }}
            className="group bg-[#141418] border border-white/10 rounded-2xl overflow-hidden hover:border-[#F97316]/50 transition-colors flex flex-col"
          >
            <Link to={`/blog/${post.id}`} className="relative h-56 overflow-hidden bg-[#0B0B0D] block">
              <img
                src={post.image}
                alt={post.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141418] via-transparent to-transparent opacity-70" />
            </Link>

            <div className="p-6 flex-1 flex flex-col">
              <div className="flex items-center gap-2 text-xs font-mono text-[#F4F4F2]/55 mb-3 tabular-nums">
                <span className="text-[#F97316]">{post.category}</span>
                <span aria-hidden="true">·</span>
                <span>{post.date}</span>
                <span aria-hidden="true">·</span>
                <span>{post.readTime}</span>
              </div>

              <h2 className="text-xl font-display font-bold text-[#F4F4F2] mb-3 group-hover:text-[#F97316] transition-colors leading-snug">
                <Link to={`/blog/${post.id}`}>{post.title}</Link>
              </h2>

              <p className="text-[#F4F4F2]/65 text-sm mb-6 line-clamp-3 leading-relaxed flex-1">
                {post.summary}
              </p>

              <div className="pt-4 border-t border-white/10">
                <Link
                  to={`/blog/${post.id}`}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#F4F4F2] group-hover:text-[#F97316] transition-colors"
                >
                  <span>Lire l'article complet</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {filteredPosts.length === 0 && (
        <div className="bg-[#141418] border border-white/10 rounded-2xl text-center py-16 text-[#F4F4F2]/55 text-sm">
          Aucun article trouvé pour cette recherche.
        </div>
      )}
    </div>
  );
}

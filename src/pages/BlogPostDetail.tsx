import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { BLOG_POSTS } from '../data/blogPosts';
import { ArrowLeft, Share2, Check } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

export default function BlogPostDetail() {
  const { id } = useParams<{ id: string }>();
  const [copied, setCopied] = useState(false);
  const post = BLOG_POSTS.find((p) => p.id === id);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  if (!post) {
    return (
      <div className="max-w-3xl mx-auto py-20 text-center space-y-4">
        <h2 className="text-2xl font-display font-bold text-[#F4F4F2]">Article non trouvé</h2>
        <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-[#F97316] hover:underline">
          <ArrowLeft className="w-4 h-4" />
          Retour au blog
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-10">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-xs font-mono text-[#F4F4F2]/60 hover:text-[#F97316] transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Retour aux articles</span>
        </Link>

        <div className="relative h-[320px] md:h-[420px] rounded-3xl overflow-hidden border border-white/10 bg-[#141418] mb-8">
          <img
            src={post.image}
            alt={post.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D] via-[#0B0B0D]/40 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 md:bottom-8 md:left-8 md:right-8">
            <div className="flex items-center gap-2 text-xs font-mono text-[#F4F4F2]/80 mb-3 tabular-nums">
              <span className="text-[#F97316]">{post.category}</span>
              <span aria-hidden="true">·</span>
              <span>{post.date}</span>
              <span aria-hidden="true">·</span>
              <span>{post.readTime}</span>
            </div>
            <h1 className="text-2xl md:text-4xl font-display font-bold text-[#F4F4F2] leading-tight">
              {post.title}
            </h1>
          </div>
        </div>

        <div className="flex items-center justify-between py-4 border-b border-white/10 mb-10">
          <span className="text-xs font-mono text-[#F4F4F2]/55">Par Jeancy Mifundu</span>
          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#141418] border border-white/10 text-xs text-[#F4F4F2]/80 hover:border-[#F97316] transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-[#F97316]" /> : <Share2 className="w-3.5 h-3.5" />}
            <span>{copied ? 'Lien copié' : 'Partager'}</span>
          </button>
        </div>

        <article className="bg-[#141418] border border-white/10 rounded-3xl p-6 md:p-10">
          <div className="markdown-body text-[#F4F4F2]/85">
            <ReactMarkdown>{post.content}</ReactMarkdown>
          </div>
        </article>

        <div className="mt-12 pt-8 border-t border-white/10 flex items-center justify-between">
          <span className="text-xs text-[#F4F4F2]/50">Merci de votre lecture</span>
          <Link
            to="/blog"
            className="px-6 py-3 rounded-full bg-[#F4F4F2] text-[#0B0B0D] hover:bg-[#F97316] hover:text-white text-xs font-semibold transition-colors"
          >
            Découvrir d'autres articles
          </Link>
        </div>
      </motion.div>
    </div>
  );
}

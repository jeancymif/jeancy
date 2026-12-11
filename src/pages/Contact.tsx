import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Github, Instagram, Linkedin, Send, CheckCircle2 } from 'lucide-react';
import QuoteDisplay from '../components/QuoteDisplay';

export default function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: 'Conseil en Architecture',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="max-w-[1440px] mx-auto space-y-12">
      <QuoteDisplay page="contact" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="lg:col-span-5 flex flex-col justify-between gap-10"
        >
          <div>
            <span className="text-xs font-mono text-[#F97316] block mb-4">Direct Inquiry</span>
            <h1 className="font-futuristic text-4xl sm:text-6xl uppercase leading-tight text-[#F4F4F2] mb-6">
              Prenons
              <br />
              <span className="text-[#F97316]">Contact.</span>
            </h1>
            <p className="text-base text-[#F4F4F2]/70 max-w-md leading-relaxed">
              Disponible pour des commandes sélectionnées, des conseils en architecture, direction artistique et collaborations numériques.
            </p>
          </div>

          <div className="space-y-6">
            <a
              href="mailto:jeancy.mifundu@gmail.com"
              className="group flex items-center gap-4 p-4 rounded-2xl bg-[#141418] border border-white/10 hover:border-[#F97316]/60 transition-colors"
            >
              <span className="w-11 h-11 rounded-full bg-[#F4F4F2] text-[#0B0B0D] group-hover:bg-[#F97316] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                <Mail className="w-4 h-4" />
              </span>
              <span className="text-sm md:text-base font-mono text-[#F4F4F2] break-all">
                jeancy.mifundu@gmail.com
              </span>
            </a>

            <div className="flex items-center gap-3">
              {[
                { icon: Instagram, label: 'Instagram', href: 'https://instagram.com' },
                { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com' },
                { icon: Github, label: 'GitHub', href: 'https://github.com' },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="w-11 h-11 rounded-full bg-[#141418] border border-white/10 flex items-center justify-center text-[#F4F4F2]/75 hover:bg-[#F4F4F2] hover:text-[#0B0B0D] transition-colors"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="lg:col-span-7 bg-[#141418] border border-white/10 rounded-3xl p-8 md:p-12"
        >
          {submitted ? (
            <div className="h-full min-h-[360px] flex flex-col items-center justify-center text-center space-y-5">
              <div className="w-14 h-14 rounded-full bg-[#F97316]/15 border border-[#F97316]/40 text-[#F97316] flex items-center justify-center">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h2 className="text-2xl font-display font-bold text-[#F4F4F2]">Message enregistré</h2>
              <p className="text-sm text-[#F4F4F2]/70 max-w-md leading-relaxed">
                Merci {formState.name}. Votre demande concernant « {formState.subject} » est prête. Vous pouvez aussi écrire directement à jeancy.mifundu@gmail.com.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setFormState({ name: '', email: '', subject: 'Conseil en Architecture', message: '' });
                }}
                className="px-6 py-2.5 rounded-full bg-[#F4F4F2] text-[#0B0B0D] text-xs font-semibold hover:bg-[#F97316] hover:text-white transition-colors"
              >
                Envoyer un autre message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-mono text-[#F4F4F2]/60 mb-2">Nom Complet</label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className="w-full bg-[#0B0B0D] border border-white/15 rounded-xl px-4 py-3 text-sm text-[#F4F4F2] placeholder-[#F4F4F2]/35 focus:outline-none focus:border-[#F97316] transition-colors"
                    placeholder="Jean-Michel Basquiat"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-[#F4F4F2]/60 mb-2">Email</label>
                  <input
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    className="w-full bg-[#0B0B0D] border border-white/15 rounded-xl px-4 py-3 text-sm text-[#F4F4F2] placeholder-[#F4F4F2]/35 focus:outline-none focus:border-[#F97316] transition-colors"
                    placeholder="contact@domaine.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-[#F4F4F2]/60 mb-2">Discipline</label>
                <select
                  value={formState.subject}
                  onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                  className="w-full bg-[#0B0B0D] border border-white/15 rounded-xl px-4 py-3 text-sm text-[#F4F4F2] focus:outline-none focus:border-[#F97316] transition-colors"
                >
                  <option value="Conseil en Architecture">Conseil en Architecture</option>
                  <option value="Développement Web">Développement Web</option>
                  <option value="Stylisme de Mode">Stylisme de Mode</option>
                  <option value="Conseil Graphique">Conseil Graphique</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-mono text-[#F4F4F2]/60 mb-2">Message</label>
                <textarea
                  rows={5}
                  required
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  className="w-full bg-[#0B0B0D] border border-white/15 rounded-xl px-4 py-3 text-sm text-[#F4F4F2] placeholder-[#F4F4F2]/35 focus:outline-none focus:border-[#F97316] transition-colors resize-none"
                  placeholder="Décrivez votre projet, vos objectifs et vos délais..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#F4F4F2] text-[#0B0B0D] hover:bg-[#F97316] hover:text-white py-4 rounded-full text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-3 transition-colors"
              >
                <span>Transmettre le Message</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </div>
  );
}

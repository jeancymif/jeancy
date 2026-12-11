import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, User, Bot, Loader2 } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';
import Markdown from 'markdown-to-jsx';

function getAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({ apiKey });
}

interface Message {
  id: string;
  role: 'user' | 'model';
  content: string;
}

export function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'init',
      role: 'model',
      content:
        "Bonjour! Je suis l'assistant virtuel de Jeancy Mifundu. Comment puis-je vous aider aujourd'hui à propos de son travail en stylisme, code ou géométrie ?",
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');

    if (userMessage === '3515') {
      localStorage.setItem('profileVisible', 'true');
      window.dispatchEvent(new Event('profileVisibilityChanged'));
      setMessages((prev) => [
        ...prev,
        { id: Date.now().toString(), role: 'user', content: userMessage },
        { id: (Date.now() + 1).toString(), role: 'model', content: 'Mode administrateur activé.' },
      ]);
      return;
    } else if (userMessage === '1535') {
      localStorage.setItem('profileVisible', 'false');
      window.dispatchEvent(new Event('profileVisibilityChanged'));
      setMessages((prev) => [
        ...prev,
        { id: Date.now().toString(), role: 'user', content: userMessage },
        { id: (Date.now() + 1).toString(), role: 'model', content: 'Mode administrateur désactivé.' },
      ]);
      return;
    }

    setMessages((prev) => [...prev, { id: Date.now().toString(), role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const ai = getAiClient();
      if (!ai) {
        setMessages((prev) => [
          ...prev,
          {
            id: Date.now().toString(),
            role: 'model',
            content:
              "L'assistant IA n'est pas configuré sur cet hébergement statique. Utilisez la page Contact pour échanger directement avec Jeancy Mifundu.",
          },
        ]);
        return;
      }

      const historyContent = messages
        .map((m) => `${m.role === 'user' ? 'User' : 'Assistant'}: ${m.content}`)
        .join('\n');

      const prompt = `Tu es l'assistant virtuel de Jeancy Mifundu, un créateur multidisciplinaire (Architecture, Développement Web, Graphisme, Stylisme). 
Réponds de manière professionnelle, créative et concise. Si tu ne connais pas la réponse, invite l'utilisateur à contacter Jeancy via la page Contact.

Historique de la conversation:
${historyContent}

User: ${userMessage}
Assistant:`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.1-pro-preview',
        contents: prompt,
      });

      const reply = response.text || 'Désolé, je rencontre des difficultés pour répondre. Veuillez réessayer plus tard.';
      setMessages((prev) => [...prev, { id: Date.now().toString(), role: 'model', content: reply }]);
    } catch (error) {
      console.error('Chat error:', error);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          role: 'model',
          content: "Désolé, j'ai rencontré une erreur de connexion. Pouvez-vous répéter ?",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-20 right-4 md:bottom-8 md:right-8 lg:right-10 w-12 h-12 rounded-full bg-[#F4F4F2] text-[#0B0B0D] hover:bg-[#F97316] hover:text-white flex items-center justify-center z-[90] transition-all duration-200 shadow-2xl ${
          isOpen ? 'scale-0 opacity-0 pointer-events-none' : 'scale-100 opacity-100'
        }`}
        aria-label="Ouvrir l'assistant virtuel"
      >
        <MessageCircle className="w-5 h-5" />
      </button>

      <div
        className={`fixed bottom-20 right-4 md:bottom-8 md:right-8 lg:right-10 w-[90vw] max-w-[380px] h-[520px] max-h-[75vh] flex flex-col bg-[#141418] border border-white/15 rounded-3xl z-[95] transition-all duration-200 origin-bottom-right shadow-2xl ${
          isOpen ? 'scale-100 opacity-100 pointer-events-auto' : 'scale-90 opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex items-center justify-between p-4 border-b border-white/10 bg-[#0B0B0D] rounded-t-3xl">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#F97316] flex items-center justify-center text-white">
              <Bot className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-[#F4F4F2] font-display font-bold text-sm">Jeancy Studio</h3>
              <p className="text-[#F4F4F2]/55 text-xs">Assistant</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Fermer le chat"
            className="p-2 text-[#F4F4F2]/60 hover:text-white hover:bg-white/10 rounded-full transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex items-start gap-2.5 ${message.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
            >
              <div
                className={`w-7 h-7 rounded-full shrink-0 flex items-center justify-center ${
                  message.role === 'user' ? 'bg-white/10 text-white' : 'bg-[#F97316] text-white'
                }`}
              >
                {message.role === 'user' ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
              </div>
              <div
                className={`max-w-[78%] p-3.5 rounded-2xl text-sm leading-relaxed ${
                  message.role === 'user'
                    ? 'bg-[#F97316]/20 text-white rounded-tr-sm border border-[#F97316]/35'
                    : 'bg-[#0B0B0D] text-[#F4F4F2]/90 rounded-tl-sm border border-white/10 markdown-body'
                }`}
              >
                {message.role === 'model' ? <Markdown>{message.content}</Markdown> : message.content}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex items-start gap-2.5">
              <div className="w-7 h-7 rounded-full shrink-0 bg-[#F97316] flex items-center justify-center text-white">
                <Bot className="w-3.5 h-3.5" />
              </div>
              <div className="bg-[#0B0B0D] border border-white/10 p-3.5 rounded-2xl rounded-tl-sm">
                <Loader2 className="w-4 h-4 text-[#F97316] animate-spin" />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="p-3.5 border-t border-white/10 bg-[#0B0B0D] rounded-b-3xl">
          <form onSubmit={handleSubmit} className="flex items-center gap-2 relative">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Posez votre question..."
              className="flex-1 bg-[#141418] border border-white/15 rounded-full px-4 py-2.5 text-sm text-[#F4F4F2] placeholder-[#F4F4F2]/40 focus:outline-none focus:border-[#F97316] transition-colors pr-11"
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              aria-label="Envoyer"
              className="absolute right-1.5 w-8 h-8 rounded-full bg-[#F4F4F2] text-[#0B0B0D] hover:bg-[#F97316] hover:text-white disabled:opacity-40 flex items-center justify-center transition-colors"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

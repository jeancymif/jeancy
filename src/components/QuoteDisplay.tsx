import { useState, useEffect } from 'react';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useTranslation } from 'react-i18next';

interface QuoteDisplayProps {
  page: string;
  defaultFallback?: string;
  className?: string;
}

export default function QuoteDisplay({ page, className }: QuoteDisplayProps) {
  const { t, i18n } = useTranslation();
  const [firebaseQuote, setFirebaseQuote] = useState<string | null>(null);

  useEffect(() => {
    const unsub = onSnapshot(doc(db, 'quotes', page), (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data();
        const currentLang = i18n.language;
        const baseLang = currentLang.split('-')[0];

        let quote = null;
        if (data[currentLang] && data[currentLang].trim() !== '') {
          quote = data[currentLang];
        } else if (data[baseLang] && data[baseLang].trim() !== '') {
          quote = data[baseLang];
        } else if (data['fr'] && data['fr'].trim() !== '') {
          quote = data['fr'];
        }

        setFirebaseQuote(quote);
      } else {
        setFirebaseQuote(null);
      }
    });
    return () => unsub();
  }, [page, i18n.language]);

  const defaultQuote = t(`${page}.quote`, { defaultValue: '' });
  const displayQuote = firebaseQuote || defaultQuote;

  if (!displayQuote) return null;

  return (
    <div className={className}>
      <span className="inline-flex items-center gap-3 text-xs md:text-sm text-[#F4F4F2]/75 tracking-wide">
        <span className="w-5 h-px bg-[#F97316] shrink-0" aria-hidden="true" />
        <span className="italic">{displayQuote}</span>
      </span>
    </div>
  );
}

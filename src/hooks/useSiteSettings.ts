import { useState, useEffect } from 'react';
import { db } from '../lib/firebase';
import { doc, onSnapshot } from 'firebase/firestore';

export function useSiteSettings() {
  const [settings, setSettings] = useState<any>({
    siteName: 'Jeancy.M',
    logoUrl: null
  });

  useEffect(() => {
    const unsubscribe = onSnapshot(doc(db, 'settings', 'general'), (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data();
        setSettings({
          siteName: data.siteName || 'Jeancy.M',
          logoUrl: data.logoUrl || null
        });
      }
    });

    return () => unsubscribe();
  }, []);

  return settings;
}

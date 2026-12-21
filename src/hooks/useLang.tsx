import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Lang } from '../i18n/strings';

const KEY = 'portfolio-lang';

type Ctx = { lang: Lang; setLang: (l: Lang) => void };
const LangContext = createContext<Ctx | null>(null);

function detectInitial(): Lang {
  // Server render has no storage or navigator; 'en' matches the lang attribute in index.html.
  if (typeof window === 'undefined') return 'en';
  const stored = localStorage.getItem(KEY);
  if (stored === 'en' || stored === 'fr') return stored;
  if (typeof navigator !== 'undefined' && navigator.language?.toLowerCase().startsWith('fr')) return 'fr';
  return 'en';
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(detectInitial);

  useEffect(() => {
    localStorage.setItem(KEY, lang);
    document.documentElement.lang = lang;
  }, [lang]);

  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components -- provider + its consumer hook belong together; splitting them buys nothing but an extra file
export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLang must be used within LangProvider');
  return ctx;
}

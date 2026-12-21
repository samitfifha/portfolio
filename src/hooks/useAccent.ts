import { useEffect, useState } from 'react';
import { accentTokens } from '../lib/contrast';

const KEY = 'portfolio-accent';
const DEFAULT = '#CB450C';

export function useAccent() {
  const [accent, setAccent] = useState<string>(() =>
    typeof window === 'undefined' ? DEFAULT : localStorage.getItem(KEY) || DEFAULT,
  );

  useEffect(() => {
    const { text, on } = accentTokens(accent);
    document.documentElement.style.setProperty('--accent', accent);
    document.documentElement.style.setProperty('--accent-text', text);
    document.documentElement.style.setProperty('--on-accent', on);
    localStorage.setItem(KEY, accent);
  }, [accent]);

  return [accent, setAccent] as const;
}

export const ACCENT_SWATCHES = [
  '#CB450C', // original burnt orange
  '#E94E3C', // vermillion
  '#F2A900', // amber
  '#7FE08A', // green
  '#6EA8FF', // blue
  '#C084FC', // violet
  '#EDEDED', // mono
];

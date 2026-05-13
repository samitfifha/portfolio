import { useEffect, useState } from 'react';

const KEY = 'portfolio-accent';
const DEFAULT = '#CB450C';

export function useAccent() {
  const [accent, setAccent] = useState<string>(() => localStorage.getItem(KEY) || DEFAULT);

  useEffect(() => {
    document.documentElement.style.setProperty('--accent', accent);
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

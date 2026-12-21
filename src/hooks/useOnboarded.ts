import { useEffect, useState } from 'react';

const KEY = 'portfolio-onboarded';

export function useOnboarded() {
  const [done, setDone] = useState<boolean>(() =>
    typeof window === 'undefined' ? true : localStorage.getItem(KEY) === '1',
  );

  useEffect(() => {
    if (done) localStorage.setItem(KEY, '1');
  }, [done]);

  return [done, () => setDone(true)] as const;
}

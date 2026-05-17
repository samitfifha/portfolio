import { useEffect } from 'react';

export function useScrollReveal() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const targets = document.querySelectorAll<HTMLElement>('.reveal');

    // Use a data attribute (not a class) because React owns the className
    // of these elements: when state changes and React re-renders the JSX,
    // it overwrites className entirely, wiping out any JS-added classes
    // like .is-visible. Data attributes not present in JSX are left alone.
    const markVisible = (el: Element) => el.setAttribute('data-revealed', '');

    if (reduce) {
      targets.forEach(markVisible);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.bottom <= 0) {
            markVisible(entry.target);
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -40px 0px', threshold: 0 },
    );

    targets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.bottom <= 0) {
        markVisible(el);
        return;
      }
      io.observe(el);
    });

    return () => io.disconnect();
  }, []);
}

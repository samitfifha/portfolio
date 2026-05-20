import { useEffect, useState } from 'react';
import { ACCENT_SWATCHES, useAccent } from '../hooks/useAccent';
import clsx from 'clsx';

export function TweaksPanel() {
  const [accent, setAccent] = useAccent();
  const [open, setOpen] = useState(() =>
    typeof window === 'undefined' ? true : !matchMedia('(max-width: 900px)').matches,
  );

  useEffect(() => {
    const mq = matchMedia('(max-width: 900px)');
    const onChange = (e: MediaQueryListEvent) => setOpen(!e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return (
    <aside className={clsx('tweaks', { collapsed: !open })} aria-label="Tweaks">
      <button
        type="button"
        className="tweaks-toggle"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? 'Collapse tweaks' : 'Open tweaks'}
      >
        <span className="tweaks-toggle-label">Tweaks</span>
        <span className="tweaks-toggle-icon" aria-hidden>{open ? '×' : '+'}</span>
      </button>
      {open && (
        <div className="tweaks-body">
          <div>
            <div style={{ marginBottom: 8 }}>Accent</div>
            <div className="swatches">
              {ACCENT_SWATCHES.map((c) => (
                <button
                  key={c}
                  className={clsx('swatch', { active: c.toLowerCase() === accent.toLowerCase() })}
                  style={{ ['--c' as string]: c }}
                  onClick={() => setAccent(c)}
                  aria-label={`Accent ${c}`}
                />
              ))}
            </div>
          </div>
          <div className="hint">Keys 1–4 switch hero variants</div>
        </div>
      )}
    </aside>
  );
}

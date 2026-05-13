import { ACCENT_SWATCHES, useAccent } from '../hooks/useAccent';
import clsx from 'clsx';

export function TweaksPanel() {
  const [accent, setAccent] = useAccent();
  return (
    <aside className="tweaks" aria-label="Tweaks">
      <h5>Tweaks</h5>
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
    </aside>
  );
}

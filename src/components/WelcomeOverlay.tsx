import { useEffect } from 'react';
import clsx from 'clsx';
import { ACCENT_SWATCHES, useAccent } from '../hooks/useAccent';
import { useLang } from '../hooks/useLang';
import { T, type Lang } from '../i18n/strings';

type Props = {
  onDone: () => void;
};

export function WelcomeOverlay({ onDone }: Props) {
  const [accent, setAccent] = useAccent();
  const { lang, setLang } = useLang();

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter') onDone();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onDone]);

  return (
    <div className="welcome" role="dialog" aria-modal="true" aria-labelledby="welcome-title">
      <div className="welcome-card">
        <div className="welcome-eyebrow">{T.welcome.eyebrow[lang]}</div>
        <h2 id="welcome-title">{T.welcome.title[lang]}</h2>
        <p>{T.welcome.desc[lang]}</p>

        <section className="welcome-langrow">
          <span className="welcome-langlabel">{T.welcome.langLabel[lang]}</span>
          <div className="welcome-langs">
            {(['en', 'fr'] as Lang[]).map((l) => (
              <button
                key={l}
                className={clsx({ active: l === lang })}
                onClick={() => setLang(l)}
                aria-pressed={l === lang}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>
        </section>

        <section>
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
        </section>

        <button className="welcome-cta" onClick={onDone}>
          {T.welcome.enter[lang]} <span aria-hidden>→</span>
        </button>
        <div className="welcome-hint">{T.welcome.hint[lang]}</div>
      </div>
    </div>
  );
}

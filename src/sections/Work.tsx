import { useState } from 'react';
import clsx from 'clsx';
import { projects } from '../data/projects';
import { useLang } from '../hooks/useLang';
import { T } from '../i18n/strings';

// The 64x40 strip buttons get the 160px variant that scripts/optimize-images.mjs
// emits beside each screenshot, instead of repainting the full 1600px display copy.
const thumbOf = (src: string) => src.replace(/\.webp$/, '-thumb.webp');

export function Work() {
  const [open, setOpen] = useState<string | null>(projects[0].id);
  const [activeShot, setActiveShot] = useState<Record<string, number>>({});
  const { lang } = useLang();

  const toggle = (id: string, el: HTMLElement) => {
    const isCurrentlyOpen = open === id;
    const isTouch = matchMedia('(pointer: coarse)').matches;

    if (isTouch) {
      // On touch, the per-frame scrollBy pin felt like the page was moving on
      // its own. Skip the pin and instead, when opening, anchor the tapped
      // item near the top of the viewport once the transition has settled.
      // Without this, the previous detail's collapse above the tap point
      // dumps the viewport past the new item's title.
      setOpen(isCurrentlyOpen ? null : id);
      if (!isCurrentlyOpen) {
        window.setTimeout(() => {
          const top = el.getBoundingClientRect().top + window.scrollY - 56;
          window.scrollTo({ top, behavior: 'smooth' });
        }, 520);
      }
      return;
    }

    setOpen(isCurrentlyOpen ? null : id);
    const topBefore = el.getBoundingClientRect().top;
    // eslint-disable-next-line react-hooks/purity -- toggle is a click handler, never called during render
    const start = performance.now();
    const tick = (now: number) => {
      const delta = el.getBoundingClientRect().top - topBefore;
      if (Math.abs(delta) > 0.5) {
        window.scrollBy({ top: delta, behavior: 'instant' as ScrollBehavior });
      }
      if (now - start < 600) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  return (
    <section id="work" className="section">
      <div className="section-head reveal">
        <div className="tag">
          <span>{T.work.sectionLabel[lang]}</span>
          <b>{T.work.sectionTitle[lang]}</b>
        </div>
        <h2>
          {T.work.headlinePre[lang]} <span className="i">{T.work.headlineAccent[lang]}</span>
        </h2>
      </div>

      <div className="work-list">
        {projects.map((p, i) => {
          const isOpen = open === p.id;
          const shots = [
            ...(p.logo ? [{ src: p.logo, alt: `${p.title} logo` }] : []),
            ...(p.screenshots ?? []),
          ];
          const idx = activeShot[p.id] ?? 0;
          const current = shots[idx];
          return (
            <div
              key={p.id}
              className={clsx('work-item reveal reveal-soft', { open: isOpen })}
              style={{ ['--i' as string]: Math.min(i, 3) }}
              onClick={(e) => toggle(p.id, e.currentTarget)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(p.id, e.currentTarget); } }}
            >
              <div className="wn">{String(i + 1).padStart(2, '0')} / {p.year}</div>
              <div className="wt">{p.title}</div>
              <div className="wmeta">{p.stack}</div>
              <div className="wimpact"><em>{T.work.impact[lang]}:</em> {p.impact[lang]}</div>
              <div className="warrow">+</div>

              <div
                className="work-detail"
                onClick={(e) => e.stopPropagation()}
                onKeyDown={(e) => e.stopPropagation()}
              >
                <div className="wdleft">
                  <p>{p.summary[lang]}</p>
                  <p><span className="em">{p.detail[lang]}</span></p>
                  <div className="tags">
                    {p.tags.map((t) => <span key={t} className="tag-chip">{t}</span>)}
                  </div>
                  {p.link && (
                    <a className="wlink" href={p.link} target="_blank" rel="noopener noreferrer">
                      {T.work.source[lang]} <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
                <div className="wdright">
                  <div className={clsx('thumb', { 'has-img': !!current })}>
                    {current
                      ? <img src={current.src} alt={current.alt} loading="lazy" decoding="async" />
                      : <span>[ {p.title.toUpperCase()} · {T.work.preview[lang]} ]</span>}
                    {shots.length > 1 && (
                      <>
                        <button
                          type="button"
                          className="nav prev"
                          aria-label="Previous screenshot"
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveShot((m) => ({ ...m, [p.id]: (idx - 1 + shots.length) % shots.length }));
                          }}
                        >‹</button>
                        <button
                          type="button"
                          className="nav next"
                          aria-label="Next screenshot"
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveShot((m) => ({ ...m, [p.id]: (idx + 1) % shots.length }));
                          }}
                        >›</button>
                        <div className="counter">{idx + 1} / {shots.length}</div>
                      </>
                    )}
                  </div>
                  {shots.length > 1 && (
                    <div className="shots">
                      {shots.map((s, si) => (
                        <button
                          key={s.src}
                          type="button"
                          className={clsx('shot', { active: si === idx })}
                          onClick={(e) => { e.stopPropagation(); setActiveShot((m) => ({ ...m, [p.id]: si })); }}
                          aria-label={s.alt}
                        >
                          <img src={thumbOf(s.src)} alt={s.alt} loading="lazy" decoding="async" />
                        </button>
                      ))}
                    </div>
                  )}
                  <div className="metrics">
                    {p.metrics.map((m, mi) => (
                      <div key={mi} className="metric">
                        <div className="n">{m.n}<em>{m.em}</em></div>
                        <div className="l">{m.l[lang]}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

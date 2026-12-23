import { useLang } from '../../hooks/useLang';
import { T } from '../../i18n/strings';
import { cvHref } from '../../data/cv';

export function HeroV1() {
  const { lang } = useLang();
  return (
    <section className="stage v1-stage">
      <div className="v1">
        <h1 className="display">
          <span className="crop"><span className="reveal r1">{T.hero.v1Top[lang]}</span></span>
          <span className="crop"><span className="reveal r2"><span className="accent">{T.hero.v1Mid[lang]}</span></span></span>
          <span className="crop"><span className="reveal r3">{T.hero.v1Bot[lang]}</span></span>
        </h1>

        <aside className="meta">
          <div className="avail">
            <span className="blip" />
            {T.hero.available[lang]}
          </div>
          <p className="bio">{T.hero.v1Bio[lang]}</p>
          <div className="ctaRow">
            <a className="btn primary" href="#work">
              {T.hero.seeWork[lang]}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </a>
            <a className="btn" href="#contact">{T.hero.getInTouch[lang]}</a>
            <a className="btn" href={cvHref(lang)} download>{T.hero.cv[lang]}</a>
          </div>
        </aside>
      </div>
    </section>
  );
}

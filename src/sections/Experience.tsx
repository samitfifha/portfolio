import { experience } from '../data/experience';
import { useLang } from '../hooks/useLang';
import { T } from '../i18n/strings';

export function Experience() {
  const { lang } = useLang();
  return (
    <section id="experience" className="section reveal">
      <div className="section-head">
        <div className="tag">
          <span>{T.experience.sectionLabel[lang]}</span>
          <b>{T.experience.sectionTitle[lang]}</b>
        </div>
        <h2>
          {T.experience.headlinePre[lang]} <span className="i">{T.experience.headlineAccent[lang]}</span> {T.experience.headlinePost[lang]}
        </h2>
      </div>

      <div className="xp-list">
        {experience.map((x, i) => (
          <div key={x.company} className="xp-item reveal reveal-soft" style={{ ['--i' as string]: Math.min(i, 3) }}>
            <div className="xp-date">
              <b>{x.range[lang]}</b>
              {x.location[lang]}
            </div>
            <div className="xp-main">
              <h3>{x.company}</h3>
              <div className="xp-role">{x.role[lang]}</div>
              <p>{x.summary[lang]}</p>
              <ul>
                {x.bullets.map((b, i) => (
                  <li key={i}>
                    <b>{b.lead[lang]}</b> {b.rest[lang]}
                  </li>
                ))}
              </ul>
            </div>
            <div className="xp-side">
              <div className="side-block">
                <b>{T.experience.stack[lang]}</b>
                <div className="stack-chips">
                  {x.stack.map((s) => <span key={s} className="chip">{s}</span>)}
                </div>
              </div>
              <div className="side-block">
                <b>{T.experience.focus[lang]}</b>
                <div className="stack-chips">
                  {x.focus.map((f) => <span key={f.en} className="chip">{f[lang]}</span>)}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

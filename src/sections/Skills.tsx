import { skills } from '../data/skills';
import { useLang } from '../hooks/useLang';
import { T } from '../i18n/strings';

export function Skills() {
  const { lang } = useLang();
  return (
    <section id="skills" className="section">
      <div className="section-head reveal">
        <div className="tag">
          <span>{T.skills.sectionLabel[lang]}</span>
          <b>{T.skills.sectionTitle[lang]}</b>
        </div>
        <h2>
          {T.skills.headlinePre[lang]} <span className="i">{T.skills.headlineAccent[lang]}</span>
        </h2>
      </div>

      <div className="skills-grid">
        {skills.map((c, i) => (
          <div key={c.cat.en} className="skill-card reveal reveal-soft" style={{ ['--i' as string]: i }}>
            <div className="cat"><span>{c.cat[lang]}</span><span>{c.count} {T.skills.items[lang]}</span></div>
            <h4>{c.title[lang]}</h4>
            <ul>
              {c.items.map((it) => (
                <li key={it.name}>
                  <span>{it.name}</span>
                  <span className="bar" style={{ ['--lvl' as string]: it.lvl }} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

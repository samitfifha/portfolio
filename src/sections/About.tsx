import { useLang } from '../hooks/useLang';
import { T } from '../i18n/strings';

export function About() {
  const { lang } = useLang();
  return (
    <section id="about" className="section reveal">
      <div className="section-head">
        <div className="tag">
          <span>{T.about.sectionLabel[lang]}</span>
          <b>{T.about.sectionTitle[lang]}</b>
        </div>
        <h2>
          {T.about.headlinePre[lang]} <span className="i">{T.about.headlineAccent[lang]}</span> {T.about.headlinePost[lang]}
        </h2>
      </div>

      <div className="about-grid">
        <aside className="about-meta">
          <div>
            <b>{T.about.based[lang]}</b>
            {T.about.basedValue[lang]}
          </div>
          <div className="line">
            <b>{T.about.timezone[lang]}</b>
            {T.about.timezoneValue[lang]}
          </div>
          <div className="line">
            <b>{T.about.languages[lang]}</b>
            {T.about.languagesValue[lang]}
          </div>
          <div className="line">
            <b>{T.about.workingOn[lang]}</b>
            {T.about.workingOnValue[lang]}
          </div>
        </aside>

        <div className="about-body">
          <p>{T.about.body1[lang]}</p>
          <p>{T.about.body2[lang]}</p>
          <p>{T.about.body3[lang]}</p>
        </div>

        <aside className="about-aside">
          <div className="kv"><span>{T.about.role[lang]}</span><b>{T.about.roleValue[lang]}</b></div>
          <div className="kv"><span>{T.about.years[lang]}</span><b>{T.about.yearsValue[lang]}</b></div>
          <div className="kv"><span>{T.about.ships[lang]}</span><b>{T.about.shipsValue[lang]}</b></div>
          <div className="kv"><span>{T.about.tests[lang]}</span><b>{T.about.testsValue[lang]}</b></div>
          <div className="kv"><span>{T.about.coffee[lang]}</span><b>{T.about.coffeeValue[lang]}</b></div>
          <div className="kv"><span>{T.about.available[lang]}</span><b>{T.about.availableValue[lang]}</b></div>
        </aside>
      </div>
    </section>
  );
}

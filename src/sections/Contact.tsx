import { useLang } from '../hooks/useLang';
import { T } from '../i18n/strings';
import { cvHref } from '../data/cv';

export function Contact() {
  const { lang } = useLang();
  return (
    <section id="contact" className="contact reveal">
      <div className="tag">
        <span>{T.contact.sectionLabel[lang]}</span>
        <b>{T.contact.sectionTitle[lang]}</b>
      </div>

      <div className="c-main">
        <h2>
          {T.contact.headlinePre[lang]} <span className="i">{T.contact.headlineAccent[lang]}</span> {T.contact.headlinePost[lang]}{' '}
          <a href="mailto:sami.tfifha@gmail.com">{T.contact.cta[lang]}</a>
        </h2>
        <div className="c-links">
          <a href="mailto:sami.tfifha@gmail.com">
            <span>{T.contact.email[lang]}</span>
            <b>sami.tfifha@gmail.com</b>
          </a>
          <a href="https://github.com/samitfifha" target="_blank" rel="noreferrer">
            <span>{T.contact.code[lang]}</span>
            <b>github.com/samitfifha</b>
          </a>
          <a href={cvHref(lang)} download>
            <span>{T.contact.resume[lang]}</span>
            <b>{T.contact.resumeFile[lang]} ↓</b>
          </a>
          <a href="https://www.linkedin.com/in/samitfifha" target="_blank" rel="noreferrer">
            <span>{T.contact.linkedin[lang]}</span>
            <b>linkedin.com/in/samitfifha</b>
          </a>
          <a href="tel:+21653572801">
            <span>{T.contact.phone[lang]}</span>
            <b>+216 53 572 801</b>
          </a>
        </div>
      </div>
    </section>
  );
}

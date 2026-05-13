import { useLang } from '../hooks/useLang';
import { T } from '../i18n/strings';

export function FooterMarquee() {
  const { lang } = useLang();
  const phrases = [
    T.marquee.available[lang],
    T.marquee.discipline[lang],
    T.marquee.location[lang],
    T.marquee.open[lang],
  ];
  const line = (
    <>
      {phrases.map((p, i) => (
        <span key={i} style={{ display: 'contents' }}>
          <em>{p}</em>
          <span className="o">●</span>
        </span>
      ))}
    </>
  );
  return (
    <div className="footer-marquee" aria-hidden="true">
      <div className="track">
        {line}
        {line}
      </div>
    </div>
  );
}

import { useAccent } from '../hooks/useAccent';
import { useLang } from '../hooks/useLang';
import { T, type L } from '../i18n/strings';

type Alias = {
  name: string;
  genres: L;
  links: { label: string; href: string }[];
};

const aliases: Alias[] = [
  {
    name: 'DIXMOUNT',
    genres: { en: 'House · Acid', fr: 'House · Acid' },
    links: [
      { label: 'Spotify', href: 'https://open.spotify.com/artist/1yLvMfFc0p6CZce9HNPy2q' },
      { label: 'Beatport', href: 'https://www.beatport.com/artist/dixmount/696256' },
      { label: 'SoundCloud', href: 'https://soundcloud.com/dixmount' },
      { label: 'Bandcamp', href: 'https://g-syndicate.bandcamp.com/' },
    ],
  },
  {
    name: 'GISCO',
    genres: { en: 'Deep House · Tech House', fr: 'Deep House · Tech House' },
    links: [
      { label: 'Spotify', href: 'https://open.spotify.com/artist/6c5kjcm0jiskEsyaBCmtMt' },
    ],
  },
  {
    name: 'FLEX ON THE DECKS',
    genres: { en: 'Techno · Acid Techno', fr: 'Techno · Acid Techno' },
    links: [],
  },
];

const THRUST_URL = 'https://soundcloud.com/thrusttunisia';
const THRUST_VIDEO_ID = '3kP988pFvNY';
const THRUST_VIDEO_START = 1316;

export function Beyond() {
  const { lang } = useLang();
  const [accent] = useAccent();
  const ytEmbed = `https://www.youtube-nocookie.com/embed/${THRUST_VIDEO_ID}?start=${THRUST_VIDEO_START}&rel=0`;

  return (
    <section id="beyond" className="section beyond reveal">
      <div className="section-head">
        <div className="tag">
          <span>{T.beyond.sectionLabel[lang]}</span>
          <b>{T.beyond.sectionTitle[lang]}</b>
        </div>
        <h2>
          {T.beyond.headlinePre[lang]} <span className="i">{T.beyond.headlineAccent[lang]}</span>{T.beyond.headlinePost[lang]}
        </h2>
      </div>

      <p className="beyond-intro">{T.beyond.intro[lang]}</p>

      <div className="beyond-grid">
        <article className="b-block b-ar">
          <header className="b-head">
            <div className="b-eyebrow"><span>01</span><b>{T.beyond.arLabel[lang]}</b></div>
            <h3>{T.beyond.arTitle[lang]}</h3>
          </header>
          <p>{T.beyond.arBody[lang]}</p>
          <div className="featured">
            <div className="featured-head">
              <div className="featured-eyebrow">{T.beyond.featuredEyebrow[lang]}</div>
              <div className="featured-name">Bechir Abdelghaffar</div>
              <div className="featured-meta">{T.beyond.featuredMeta[lang]}</div>
            </div>
            <div className="aliases">
              {aliases.map((a) => (
                <div key={a.name} className="alias-row">
                  <div className="alias-meta">
                    <div className="alias-name">{a.name}</div>
                    <div className="alias-genres">{a.genres[lang]}</div>
                  </div>
                  {a.links.length > 0 ? (
                    <div className="alias-links">
                      {a.links.map((lnk) => (
                        <a key={lnk.href} href={lnk.href} target="_blank" rel="noreferrer">
                          <span>{lnk.label}</span><em>↗</em>
                        </a>
                      ))}
                    </div>
                  ) : (
                    <div className="alias-links empty">{T.beyond.linksComing[lang]}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </article>

        <article className="b-block b-thrust">
          <div className="thrust-text">
            <header className="b-head">
              <div className="b-eyebrow"><span>02</span><b>{T.beyond.thrustLabel[lang]}</b></div>
              <h3>{T.beyond.thrustTitle[lang]}</h3>
            </header>
            <p>{T.beyond.thrustBody[lang]}</p>
            <a className="thrust-cta" href={THRUST_URL} target="_blank" rel="noreferrer">
              <span>{T.beyond.thrustVisit[lang]}</span>
              <b>soundcloud.com/thrusttunisia</b>
              <em>↗</em>
            </a>
          </div>
          <div className="player-frame yt">
            <iframe
              key={accent}
              src={ytEmbed}
              title="Thrust Tunisia — DIXMOUNT live set"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              loading="lazy"
            />
          </div>
        </article>
      </div>
    </section>
  );
}

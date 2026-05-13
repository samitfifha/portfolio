import { useTunisClock } from '../hooks/useTunisClock';
import { useLang } from '../hooks/useLang';
import { T } from '../i18n/strings';
import { LangSwitch } from './LangSwitch';

export function TopBar() {
  const time = useTunisClock();
  const { lang } = useLang();
  return (
    <header className="topbar">
      <div className="mark">
        <span className="dot" />
        <span>{T.topbar.role[lang]}</span>
      </div>
      <nav className="center">
        <a href="#work" data-num="01">{T.nav.work[lang]}</a>
        <a href="#about" data-num="02">{T.nav.about[lang]}</a>
        <a href="#experience" data-num="03">{T.nav.experience[lang]}</a>
        <a href="#skills" data-num="04">{T.nav.skills[lang]}</a>
        <a href="#beyond" data-num="05">{T.nav.beyond[lang]}</a>
        <a href="#contact" data-num="06">{T.nav.contact[lang]}</a>
      </nav>
      <div className="right">
        <LangSwitch />
        <span>{T.topbar.city[lang]}</span>
        <span className="time">{time}</span>
      </div>
    </header>
  );
}

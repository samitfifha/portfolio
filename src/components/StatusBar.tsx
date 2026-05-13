import { useLang } from '../hooks/useLang';
import { T } from '../i18n/strings';

export function StatusBar() {
  const { lang } = useLang();
  return (
    <footer className="statusbar">
      <div className="sb-left">
        <em>{T.status.build[lang]}</em> — Portfolio v1.0
      </div>
      <div className="sb-mid">{T.topbar.role[lang]}</div>
      <div className="sb-right">
        <em>{T.status.based[lang]}:</em> {T.status.basedValue[lang]}
      </div>
    </footer>
  );
}

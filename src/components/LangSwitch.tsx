import clsx from 'clsx';
import { useLang } from '../hooks/useLang';
import type { Lang } from '../i18n/strings';

export function LangSwitch() {
  const { lang, setLang } = useLang();
  return (
    <div className="langswitch" role="group" aria-label="Language">
      {(['en', 'fr'] as Lang[]).map((l) => (
        <button
          key={l}
          className={clsx({ active: l === lang })}
          onClick={() => setLang(l)}
          aria-pressed={l === lang}
          aria-label={l === 'en' ? 'English' : 'Français'}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

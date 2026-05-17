import { Analytics } from '@vercel/analytics/react';
import { Cursor } from './components/Cursor';
import { Rails } from './components/Rails';
import { TopBar } from './components/TopBar';
import { StatusBar } from './components/StatusBar';
import { TweaksPanel } from './components/TweaksPanel';
import { FooterMarquee } from './components/FooterMarquee';
import { WelcomeOverlay } from './components/WelcomeOverlay';
import { useOnboarded } from './hooks/useOnboarded';
import { useScrollReveal } from './hooks/useScrollReveal';
import { LangProvider, useLang } from './hooks/useLang';
import { T } from './i18n/strings';

import { HeroV1 } from './sections/hero/HeroV1';
import { About } from './sections/About';
import { Work } from './sections/Work';
import { Experience } from './sections/Experience';
import { Skills } from './sections/Skills';
import { Beyond } from './sections/Beyond';
import { Contact } from './sections/Contact';

function Shell() {
  const [onboarded, finishOnboarding] = useOnboarded();
  const { lang } = useLang();
  useScrollReveal();
  return (
    <>
      {!onboarded && <WelcomeOverlay onDone={finishOnboarding} />}
      <Cursor />
      <Rails />
      <TopBar />

      <main>
        <HeroV1 />
        <Work />
        <About />
        <Experience />
        <Skills />
        <Beyond />
        <Contact />
        <FooterMarquee />
        <div className="end">
          <span>{T.end.copyright[lang]} <b>{T.end.care[lang]}</b></span>
          <span>{T.end.builtWith[lang]}</span>
        </div>
      </main>

      <TweaksPanel />
      <StatusBar />
    </>
  );
}

export default function App() {
  return (
    <LangProvider>
      <Shell />
      <Analytics />
    </LangProvider>
  );
}

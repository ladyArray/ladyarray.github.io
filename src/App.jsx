import { useEffect, useState } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ExperienceSection from './components/ExperienceSection';
import CaseStudiesSection from './components/CaseStudiesSection';
import InnovationSection from './components/InnovationSection';
import ProjectsSection from './components/ProjectsSection';
import CertificationsSection from './components/CertificationsSection';
import InsightsSection from './components/InsightsSection';
import ContactSection from './components/ContactSection';
import { defaultLocale, portfolio, supportedLocales } from './data/portfolio';

// The old key also stored automatic browser detection, even without a user choice.
const LOCALE_STORAGE_KEY = 'regy-portfolio-preferred-locale';

function updateMeta(selector, content) {
  const tag = document.querySelector(selector);

  if (tag) {
    tag.setAttribute('content', content);
  }
}

function getInitialLocale() {
  if (typeof window === 'undefined') {
    return defaultLocale;
  }

  try {
    const savedLocale = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (supportedLocales.includes(savedLocale)) {
      return savedLocale;
    }
  } catch {
    // Browser language is still available when storage is blocked.
  }

  const browserLocale = window.navigator.language?.split('-')[0].toLowerCase();
  return supportedLocales.includes(browserLocale) ? browserLocale : defaultLocale;
}

export default function App() {
  const [locale, setLocale] = useState(getInitialLocale);
  const content = portfolio[locale] || portfolio[defaultLocale];

  function handleLocaleChange(nextLocale) {
    setLocale(nextLocale);
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, nextLocale);
    } catch {
      // The switch still works when the browser blocks storage.
    }
  }

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = content.meta.title;

    updateMeta('meta[name="description"]', content.meta.description);
    updateMeta('meta[property="og:title"]', content.meta.title);
    updateMeta('meta[property="og:description"]', content.meta.description);
    updateMeta('meta[property="og:locale"]', locale === 'es' ? 'es_ES' : 'en_US');
    updateMeta('meta[property="og:locale:alternate"]', locale === 'es' ? 'en_US' : 'es_ES');
    updateMeta('meta[name="twitter:title"]', content.meta.title);
    updateMeta('meta[name="twitter:description"]', content.meta.description);
  }, [content.meta.description, content.meta.title, locale]);

  return (
    <div className="relative isolate overflow-hidden bg-base text-ink">
      <a
        href="#main-content"
        className="sr-only fixed left-4 top-4 z-[100] rounded-full bg-white px-4 py-2 text-sm font-medium text-base focus:not-sr-only"
      >
        {content.ui.skipToContent}
      </a>
      <div className="fixed inset-0 -z-20 bg-base" />
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute left-[-12rem] top-[-8rem] h-[34rem] w-[34rem] rounded-full bg-violet/30 blur-[150px]" />
        <div className="absolute right-[-10rem] top-[8rem] h-[26rem] w-[26rem] rounded-full bg-cobalt/20 blur-[140px]" />
        <div className="absolute bottom-[-14rem] left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-cobalt/10 blur-[170px]" />
        <div className="absolute inset-0 bg-grid bg-[size:72px_72px] opacity-[0.04]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,11,24,0.32)_0%,rgba(7,11,24,0.82)_55%,rgba(7,11,24,1)_100%)]" />
      </div>

      <Header
        items={content.navigation}
        locale={locale}
        onLocaleChange={handleLocaleChange}
        ui={content.ui.header}
      />

      <main id="main-content" className="relative z-10" tabIndex="-1">
        <HeroSection hero={content.hero} ui={content.ui.hero} />
        <AboutSection about={content.about} eyebrow={content.ui.sections.about} />
        <SkillsSection skills={content.skills} eyebrow={content.ui.sections.skills} />
        <ExperienceSection experience={content.experience} ui={content.ui.experience} />
        <CaseStudiesSection caseStudies={content.caseStudies} ui={content.ui.caseStudies} />
        <InnovationSection innovation={content.innovation} ui={content.ui.innovation} />
        <ProjectsSection projects={content.projects} ui={content.ui.projects} />
        <CertificationsSection certifications={content.certifications} ui={content.ui.certifications} />
        <InsightsSection insights={content.insights} ui={content.ui.insights} />
        <ContactSection contact={content.contact} ui={content.ui.contact} />
      </main>
    </div>
  );
}

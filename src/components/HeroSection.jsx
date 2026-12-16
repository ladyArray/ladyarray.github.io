import { Suspense, lazy, useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Brain, Cloud, CodeXml, Layers, Workflow } from 'lucide-react';
import Reveal from './Reveal';

const pillarIcons = { work: Layers, design: Workflow, engineering: CodeXml, azure: Cloud, ai: Brain };

const SceneCanvas = lazy(() => import('./SceneCanvas'));

function SceneFallback() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute left-1/2 top-1/2 h-60 w-60 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet/26 blur-[80px]" />
      <div className="absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 border border-cobalt/28 [clip-path:polygon(50%_0%,84%_18%,100%_50%,82%_84%,50%_100%,18%_82%,0%_50%,16%_18%)]" />
      <div className="absolute left-1/2 top-1/2 h-36 w-36 -translate-x-1/2 -translate-y-1/2 rounded-[1.8rem] border border-white/12 bg-cobalt/10 rotate-12" />
      <div className="absolute inset-[18%] border border-white/[0.06] [clip-path:polygon(50%_0%,84%_18%,100%_50%,82%_84%,50%_100%,18%_82%,0%_50%,16%_18%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08),transparent_35%),radial-gradient(circle_at_35%_30%,rgba(130,121,255,0.18),transparent_25%),radial-gradient(circle_at_70%_40%,rgba(55,168,255,0.18),transparent_28%)]" />
    </div>
  );
}

function useEnhancedScene() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 768px) and (prefers-reduced-motion: no-preference)');
    const updatePreference = () => {
      const saveData = window.navigator.connection?.saveData === true;
      setEnabled(mediaQuery.matches && !saveData);
    };

    updatePreference();
    mediaQuery.addEventListener('change', updatePreference);

    return () => mediaQuery.removeEventListener('change', updatePreference);
  }, []);

  return enabled;
}

function Specialisms({ pillars }) {
  return (
    <ul className="relative grid gap-4 p-1 sm:px-3 md:pt-5 lg:gap-3 lg:px-1 xl:px-3">
      {pillars.map(({ id, title, description }) => {
        const Icon = pillarIcons[id];

        return (
          <li key={id} className="flex items-center gap-3">
            <span className="grid h-[50px] w-[50px] shrink-0 place-items-center rounded-xl bg-violet/[0.12] text-[#a882ff]">
              <Icon aria-hidden="true" size={23} strokeWidth={1.8} />
            </span>
            <div>
              <p className="text-lg font-bold leading-6 text-white xl:text-xl xl:leading-6">{title}</p>
              <p className="mt-0.5 text-[0.95rem] leading-snug text-ink/80 xl:text-[1.05rem]">{description}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export default function HeroSection({ hero, ui }) {
  const enhancedScene = useEnhancedScene();

  return (
    <section id="top" className="relative overflow-hidden pb-14 pt-24 sm:pb-20 lg:pt-[clamp(6.75rem,15vh,8rem)]">
      <div className="section-shell grid items-center gap-10 lg:grid-cols-[1.02fr_0.98fr] xl:gap-14">
        <div className="min-w-0">
          <Reveal>
            <p className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-[10px] uppercase tracking-[0.16em] text-ink/80 sm:text-xs sm:tracking-[0.2em]">
              <span className="h-2 w-2 rounded-full bg-ice shadow-[0_0_18px_rgba(125,226,255,0.95)]" />
              {hero.specialty}
            </p>
          </Reveal>

          <Reveal delay={0.08} className="mt-5">
            <p className="text-sm uppercase tracking-[0.28em] text-cobalt">{hero.name}</p>
            <h1 className="mt-3 font-display text-[clamp(2.4rem,11vw,4.5rem)] leading-[0.98] tracking-tight text-white lg:text-[clamp(3.75rem,min(6.6vw,9.5vh),5.4rem)]">
              {hero.title}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-7 text-ink/90 sm:text-xl sm:leading-7">
              {hero.subtitle}
            </p>
            <p className="mt-3 max-w-2xl text-base leading-7 text-mist sm:text-[1.0625rem]">{hero.description}</p>
          </Reveal>

          <Reveal delay={0.14} className="mt-6 flex flex-wrap gap-3">
            <a href={hero.primaryCta.href} className="button-primary px-3 sm:px-5">
              {hero.primaryCta.label}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href={hero.secondaryCta.href} className="button-secondary px-3 sm:px-5">
              {hero.secondaryCta.label}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </Reveal>
        </div>

        <Reveal delay={0.16}>
          <div className="panel bg-[#080b16]/90 p-4">
            <div className="relative hidden h-[clamp(14rem,calc(75vh-19.5rem),19rem)] overflow-hidden rounded-[1.5rem] border border-white/10 bg-panel shadow-glow md:block">
              {enhancedScene ? (
                <Suspense fallback={<SceneFallback />}>
                  <SceneCanvas />
                </Suspense>
              ) : (
                <SceneFallback />
              )}
              {enhancedScene && (
                <div className="scene-ui">
                  <div className="scene-badge">
                    <span className="scene-badge-dot" />
                    {ui.sceneLabel}
                  </div>
                  <div className="scene-hint">{ui.sceneHint}</div>
                </div>
              )}
            </div>
            <Specialisms pillars={hero.pillars} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

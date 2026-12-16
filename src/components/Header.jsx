import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';

function LanguageToggle({ locale, onLocaleChange, ui }) {
  return (
    <div
      role="group"
      aria-label={ui.label}
      className="pointer-events-auto mx-auto w-fit shrink-0 rounded-full border border-white/15 bg-[#0c1224]/95 p-1 shadow-soft backdrop-blur-xl"
    >
      <div className="relative grid w-28 grid-cols-2 rounded-full bg-base">
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 left-0 w-1/2 rounded-full bg-gradient-to-br from-[#7550e5] to-[#2466c9] ring-1 ring-inset ring-white/20 transition-transform duration-300 ease-out motion-reduce:transition-none ${
            locale === ui.options[1].value ? 'translate-x-full' : 'translate-x-0'
          }`}
        />
        {ui.options.map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={locale === option.value}
            aria-label={`${ui.label}: ${option.shortLabel}`}
            onClick={() => onLocaleChange(option.value)}
            className="relative grid h-9 place-items-center rounded-full text-xs font-bold tracking-[0.12em] text-mist transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-ice aria-pressed:text-white"
          >
            {option.shortLabel}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function Header({ items, locale, onLocaleChange, ui }) {
  const [activeSection, setActiveSection] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const firstMobileLinkRef = useRef(null);
  const { scrollYProgress } = useScroll();
  const progressScale = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    mass: 0.28
  });

  useEffect(() => {
    const sections = items
      .map((item) => document.querySelector(item.href))
      .filter(Boolean);

    if (!sections.length) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((entryA, entryB) => entryB.intersectionRatio - entryA.intersectionRatio);

        if (visibleEntries[0]) {
          setActiveSection(`#${visibleEntries[0].target.id}`);
        }
      },
      {
        rootMargin: '-30% 0px -45% 0px',
        threshold: [0.15, 0.3, 0.5, 0.75]
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
    };
  }, [items]);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [locale]);

  useEffect(() => {
    if (!mobileMenuOpen) {
      return undefined;
    }

    firstMobileLinkRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
        requestAnimationFrame(() => menuButtonRef.current?.focus());
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1280) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [mobileMenuOpen]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 bg-base/85 backdrop-blur-md">
      <div className="section-shell relative flex items-center justify-between gap-4 py-5 2xl:max-w-[88rem]">
        <motion.a
          href="#top"
          className="pointer-events-auto inline-flex shrink-0 items-center gap-3 whitespace-nowrap rounded-full border border-white/12 bg-white/[0.06] px-4 py-2 text-sm shadow-soft backdrop-blur-xl"
          initial={{ opacity: 0, y: -18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="h-2.5 w-2.5 rounded-full bg-ice shadow-[0_0_18px_rgba(125,226,255,0.95)]" />
          <span className="font-display text-base tracking-[0.2em] text-white">REGY</span>
          <span className="hidden text-xs uppercase tracking-[0.16em] text-mist 2xl:block">
            {ui.brandTagline}
          </span>
        </motion.a>

        <motion.nav
          aria-label={ui.navigationLabel}
          className="pointer-events-auto hidden shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-white/10 bg-white/[0.05] p-1 shadow-soft backdrop-blur-xl xl:flex"
          initial={{ opacity: 0, y: -18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          {items.map((item) => (
            <a
              key={item.href}
              href={item.href}
              data-active={activeSection === item.href}
              aria-current={activeSection === item.href ? 'location' : undefined}
              className="nav-link px-3"
            >
              {item.label}
            </a>
          ))}
        </motion.nav>

        <div className="flex shrink-0 items-center gap-3">
          <motion.div
            className="hidden sm:block"
            initial={{ opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <LanguageToggle locale={locale} onLocaleChange={onLocaleChange} ui={ui.language} />
          </motion.div>

          <motion.a
            href="#contact"
            className="pointer-events-auto button-secondary hidden min-w-[6.5rem] whitespace-nowrap px-4 2xl:inline-flex"
            initial={{ opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          >
            {ui.contactCta}
          </motion.a>

          <motion.button
            ref={menuButtonRef}
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? ui.closeMenuLabel : ui.openMenuLabel}
            onClick={() => setMobileMenuOpen((isOpen) => !isOpen)}
            className="pointer-events-auto inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-white shadow-soft backdrop-blur-xl transition hover:border-cobalt/30 hover:bg-white/[0.1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt/60 xl:hidden"
            initial={{ opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </motion.button>
        </div>

        <div className="pointer-events-none absolute inset-x-4 bottom-0 hidden h-px overflow-hidden rounded-full bg-white/[0.08] xl:block">
          <motion.div
            className="h-full origin-left bg-[linear-gradient(90deg,rgba(136,102,255,0.2),rgba(125,226,255,0.95),rgba(55,168,255,0.2))] shadow-[0_0_18px_rgba(125,226,255,0.35)]"
            style={{ scaleX: progressScale }}
          />
        </div>

        <AnimatePresence>
          {mobileMenuOpen ? (
            <motion.div
              id="mobile-navigation"
              className="pointer-events-auto absolute inset-x-4 top-[calc(100%-0.25rem)] overflow-hidden rounded-[1.7rem] border border-white/12 bg-[#080d1d]/95 p-3 shadow-[0_24px_70px_rgba(2,7,18,0.72)] backdrop-blur-2xl xl:hidden"
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              <nav aria-label={ui.navigationLabel} className="grid gap-1 sm:grid-cols-2">
                {items.map((item, index) => (
                  <a
                    key={item.href}
                    ref={index === 0 ? firstMobileLinkRef : undefined}
                    href={item.href}
                    data-active={activeSection === item.href}
                    aria-current={activeSection === item.href ? 'location' : undefined}
                    onClick={() => setMobileMenuOpen(false)}
                    className="nav-link px-4 py-3"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>

              <div className="mt-3 border-t border-white/10 pt-3 sm:hidden">
                <LanguageToggle locale={locale} onLocaleChange={onLocaleChange} ui={ui.language} />
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  );
}

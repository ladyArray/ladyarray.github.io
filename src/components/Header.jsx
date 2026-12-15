import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';

function LanguageToggle({ locale, onLocaleChange, ui }) {
  return (
    <div className="pointer-events-auto group relative overflow-hidden rounded-full border border-white/10 bg-[linear-gradient(135deg,rgba(10,15,30,0.96),rgba(12,18,36,0.92))] p-1 shadow-soft backdrop-blur-xl transition duration-300 hover:border-cobalt/20 hover:shadow-[0_18px_40px_rgba(16,28,66,0.34)]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(55,168,255,0.14),transparent_30%),radial-gradient(circle_at_80%_50%,rgba(193,139,255,0.14),transparent_30%)] opacity-90 transition duration-500 group-hover:opacity-100" />
      <div className="absolute inset-[1px] rounded-full border border-white/[0.04]" />

      <div className="relative grid grid-cols-2 gap-1 rounded-full bg-[#070b18]/85">
        {ui.options.map((option) => {
          const isActive = locale === option.value;

          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={isActive}
              aria-label={`${ui.label}: ${option.shortLabel}`}
              onClick={() => onLocaleChange(option.value)}
              className="relative w-[3.65rem] overflow-hidden rounded-full px-0 py-2 text-center text-[11px] font-medium uppercase tracking-[0.24em] outline-none transition duration-300 hover:-translate-y-[1px] focus-visible:-translate-y-[1px] focus-visible:shadow-[0_0_0_1px_rgba(125,226,255,0.35),0_0_0_6px_rgba(55,168,255,0.12)] sm:w-[3.85rem]"
            >
              {isActive ? (
                <motion.span
                  layoutId="language-toggle-pill"
                  className="absolute inset-0 overflow-hidden rounded-full"
                  transition={{ type: 'spring', stiffness: 340, damping: 28 }}
                >
                  <span className="absolute inset-0 rounded-full border border-cobalt/30 bg-[linear-gradient(135deg,rgba(132,102,255,0.9),rgba(42,147,255,0.84))] shadow-[0_12px_28px_rgba(62,82,255,0.28)]" />
                  <span className="absolute inset-[1px] rounded-full bg-[linear-gradient(135deg,rgba(154,122,255,0.98),rgba(70,176,255,0.86))]" />
                  <span className="absolute left-1/2 top-1/2 h-5 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/18 blur-md" />
                  <span className="absolute inset-x-3 top-[2px] h-[42%] rounded-full bg-[linear-gradient(180deg,rgba(255,255,255,0.28),rgba(255,255,255,0))]" />
                  <span className="absolute inset-x-4 bottom-[3px] h-[1px] rounded-full bg-white/18" />
                </motion.span>
              ) : null}

              <span
                className={`relative z-10 block transition duration-300 ${
                  isActive ? 'text-white' : 'text-mist hover:text-white focus-visible:text-white'
                }`}
              >
                {option.shortLabel}
              </span>
            </button>
          );
        })}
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
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40">
      <div className="section-shell relative flex items-center justify-between py-5">
        <motion.a
          href="#top"
          className="pointer-events-auto inline-flex items-center gap-3 rounded-full border border-white/12 bg-white/[0.06] px-4 py-2 text-sm shadow-soft backdrop-blur-xl"
          initial={{ opacity: 0, y: -18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="h-2.5 w-2.5 rounded-full bg-ice shadow-[0_0_18px_rgba(125,226,255,0.95)]" />
          <span className="font-display text-base tracking-[0.2em] text-white">REGY</span>
          <span className="hidden text-xs uppercase tracking-[0.24em] text-mist/80 2xl:block">
            {ui.brandTagline}
          </span>
        </motion.a>

        <motion.nav
          aria-label={ui.navigationLabel}
          className="pointer-events-auto hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.05] p-1 shadow-soft backdrop-blur-xl xl:flex"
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
              className="nav-link"
            >
              {item.label}
            </a>
          ))}
        </motion.nav>

        <div className="flex items-center gap-3">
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
            className="pointer-events-auto button-secondary hidden 2xl:inline-flex"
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

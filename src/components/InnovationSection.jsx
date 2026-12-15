import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import InteractiveSurface from './InteractiveSurface';

export default function InnovationSection({ innovation, ui }) {
  return (
    <section id="innovation" className="section-space">
      <div className="section-shell">
        <SectionHeading
          eyebrow={ui.eyebrow}
          title={innovation.title}
          description={innovation.description}
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {innovation.items.map((item, index) => (
            <Reveal key={item.title} delay={0.04 * index}>
              <InteractiveSurface as="article" className="panel h-full p-6" intensity={9} lift={8}>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="section-kicker">{item.focus}</p>
                    <h3 className="mt-4 text-xl font-medium text-white">{item.title}</h3>
                  </div>
                  <span className="shrink-0 rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-mist">
                    {item.status}
                  </span>
                </div>

                <p className="mt-5 text-base leading-7 text-mist">{item.contribution}</p>

                <div className="mt-6 border-t border-white/10 pt-5">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-cobalt/90">{ui.scopeLabel}</p>
                  <p className="mt-3 text-sm leading-6 text-mist/80">{item.scope}</p>
                </div>
              </InteractiveSurface>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

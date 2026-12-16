import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import InteractiveSurface from './InteractiveSurface';

export default function ExperienceSection({ experience, ui }) {
  return (
    <section id="experience" className="section-space">
      <div className="section-shell">
        <SectionHeading eyebrow={ui.eyebrow} title={experience.title} />

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {experience.stages.map((stage, index) => (
            <Reveal key={stage.company} delay={0.05 * index}>
              <InteractiveSurface as="article" className="panel h-full p-6 sm:p-8" intensity={6} lift={5}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-lg font-bold text-ice">{stage.company}</p>
                  <p className="text-sm text-mist">{stage.period} · {ui.remote}</p>
                </div>
                <h3 className="mt-4 text-2xl font-medium text-white">{stage.title}</h3>
                <ul className="mt-5 space-y-4 border-t border-white/10 pt-5">
                  {stage.items.map((item) => (
                    <li key={item} className="flex gap-3 text-base leading-7 text-ink/80">
                      <span className="mt-[0.65rem] h-1.5 w-1.5 shrink-0 rounded-full bg-violet" />
                      {item}
                    </li>
                  ))}
                </ul>
              </InteractiveSurface>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

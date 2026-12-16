import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import InteractiveSurface from './InteractiveSurface';

export default function SkillsSection({ skills, eyebrow }) {
  return (
    <section id="skills" className="section-space">
      <div className="section-shell">
        <SectionHeading eyebrow={eyebrow} title={skills.title} />

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-6">
          {skills.groups.map((group, index) => (
            <Reveal
              key={group.mark}
              delay={0.05 * index}
              className={index < 2 ? 'xl:col-span-3' : 'md:last:col-span-2 xl:col-span-2'}
            >
              <InteractiveSurface
                as="article"
                className="panel h-full p-6 sm:p-7"
                intensity={8}
                lift={6}
              >
                <div className="flex items-center gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-violet/25 bg-violet/10 font-display text-lg text-[#bba6ff]" aria-hidden="true">
                    {group.mark}
                  </span>
                  <h3 className="text-xl font-medium leading-tight text-white sm:text-2xl">{group.title}</h3>
                </div>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li key={item} className="tag-chip px-3 py-1.5 text-sm text-ink/80">
                      <span>{item}</span>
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

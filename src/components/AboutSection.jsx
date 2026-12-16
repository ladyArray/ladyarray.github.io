import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function AboutSection({ about, eyebrow }) {
  return (
    <section id="about" className="section-space">
      <div className="section-shell grid items-center gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <SectionHeading eyebrow={eyebrow} title={about.title} />
        <Reveal delay={0.06} className="space-y-4 border-l-2 border-violet/60 pl-6 text-base leading-8 text-ink/80 sm:pl-9 sm:text-lg sm:leading-8">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

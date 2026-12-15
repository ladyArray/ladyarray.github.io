import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import InteractiveSurface from './InteractiveSurface';

export default function InsightsSection({ insights, ui }) {
  return (
    <section id="insights" className="section-space">
      <div className="section-shell">
        <SectionHeading eyebrow={ui.eyebrow} title={insights.title} description={insights.description} />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {insights.items.map((item, index) => (
            <Reveal key={item.title} delay={0.05 * index}>
              <InteractiveSurface as="article" className="panel h-full p-6" intensity={8} lift={7}>
                <p className="section-kicker">{item.label}</p>
                <h3 className="mt-4 text-xl font-medium text-white">{item.title}</h3>
                <p className="mt-4 text-base leading-7 text-mist">{item.copy}</p>
                <p className="mt-6 border-t border-white/10 pt-4 text-xs uppercase tracking-[0.2em] text-mist/65">
                  {item.visibility}
                </p>
              </InteractiveSurface>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

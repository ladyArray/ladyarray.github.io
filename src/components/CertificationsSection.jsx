import { Award, BookOpen, Route } from 'lucide-react';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import InteractiveSurface from './InteractiveSurface';

const iconMap = {
  earned: Award,
  internal: Award,
  progress: BookOpen,
  roadmap: Route
};

export default function CertificationsSection({ certifications, ui }) {
  return (
    <section id="certifications" className="section-space">
      <div className="section-shell">
        <SectionHeading
          eyebrow={ui.eyebrow}
          title={certifications.title}
          description={certifications.description}
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {certifications.items.map((item, index) => {
            const Icon = iconMap[item.kind] || BookOpen;

            return (
              <Reveal key={item.title} delay={0.05 * index}>
                <InteractiveSurface as="article" className="panel h-full p-6" intensity={8} lift={7}>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05]">
                      <Icon className="h-5 w-5 text-cobalt" />
                    </div>
                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-mist">
                      {item.status}
                    </span>
                  </div>

                  <p className="mt-6 section-kicker">{item.code}</p>
                  <h3 className="mt-3 text-xl font-medium text-white">{item.title}</h3>
                  <p className="mt-4 text-sm leading-6 text-mist">{item.issuer}</p>
                  <p className="mt-2 text-sm text-mist/70">{item.date}</p>
                </InteractiveSurface>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

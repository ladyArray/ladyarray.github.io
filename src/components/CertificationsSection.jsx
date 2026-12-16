import { Award, BookOpen, GraduationCap } from 'lucide-react';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import InteractiveSurface from './InteractiveSurface';

function CredentialIcon({ icon: Icon }) {
  return (
    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05]">
      <Icon aria-hidden="true" className="h-5 w-5 text-cobalt" />
    </span>
  );
}

export default function CertificationsSection({ certifications, ui }) {
  const { education } = certifications;

  return (
    <section id="certifications" className="section-space">
      <div className="section-shell">
        <SectionHeading eyebrow={ui.eyebrow} title={certifications.title} />

        <div className="mt-10 grid gap-4 md:grid-cols-2 md:gap-6 xl:grid-cols-3">
          {certifications.items.map((item, index) => {
            const preparing = item.kind === 'progress';

            return (
              <Reveal key={item.code} delay={0.05 * index}>
                <InteractiveSurface as="article" className="panel flex h-full flex-col p-5 sm:p-6" intensity={8} lift={7}>
                  <div className="flex items-center justify-between gap-3">
                    <CredentialIcon icon={preparing ? BookOpen : Award} />
                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-mist">
                      {certifications.status[item.kind]}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-medium text-white sm:text-xl">
                    <span className="section-kicker mb-2 block">{item.code}</span>
                    {item.title}
                  </h3>
                  <p className="mt-auto pt-3 text-sm text-mist">
                    {item.issuer && `${item.issuer} · `}
                    {preparing && `${certifications.target} `}
                    {item.year}
                  </p>
                </InteractiveSurface>
              </Reveal>
            );
          })}
          <Reveal>
            <InteractiveSurface as="article" className="panel h-full p-5 sm:p-6" intensity={8} lift={7}>
              <div className="flex items-center gap-3">
                <CredentialIcon icon={GraduationCap} />
                <div>
                  <h3 className="text-lg font-medium text-white">{education.title}</h3>
                  <p className="text-sm text-mist">{education.school}</p>
                </div>
              </div>
              <ul className="mt-4 space-y-3 text-sm">
                {education.diplomas.map((diploma) => (
                  <li key={diploma.title}>
                    <span className="block text-cobalt">{diploma.dates}</span>
                    {diploma.title}
                  </li>
                ))}
              </ul>
            </InteractiveSurface>
          </Reveal>
        </div>

        <details className="mt-6 text-sm">
          <summary className="w-fit cursor-pointer rounded-lg py-3 text-mist hover:text-white focus-visible:outline-cobalt">
            {certifications.coursesTitle}
          </summary>
          <ul className="grid gap-4 border-t border-white/10 pt-4 md:grid-cols-2">
            {certifications.courses.map((course) => (
              <li key={course.title}>
                {course.title}
                <span className="block text-mist">{course.details}</span>
              </li>
            ))}
          </ul>
        </details>
      </div>
    </section>
  );
}

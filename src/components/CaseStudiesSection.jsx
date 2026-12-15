import { CheckCircle2, FileText } from 'lucide-react';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import InteractiveSurface from './InteractiveSurface';

export default function CaseStudiesSection({ caseStudies, ui }) {
  return (
    <section id="case-studies" className="section-space">
      <div className="section-shell">
        <SectionHeading
          eyebrow={ui.eyebrow}
          title={caseStudies.title}
          description={caseStudies.description}
        />

        <div className="mt-12 grid gap-6 xl:grid-cols-3">
          {caseStudies.items.map((study, index) => (
            <Reveal key={study.title} delay={0.05 * index}>
              <InteractiveSurface
                as="article"
                className="panel flex h-full flex-col p-6 sm:p-7"
                intensity={9}
                lift={8}
              >
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full border border-cobalt/25 bg-cobalt/10 px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-cobalt">
                    {study.status}
                  </span>
                  <span className="text-xs uppercase tracking-[0.2em] text-mist/75">{study.category}</span>
                </div>

                <h3 className="mt-5 text-2xl font-medium text-white">{study.title}</h3>
                <p className="mt-4 text-base leading-7 text-mist">{study.summary}</p>

                <div className="mt-6 rounded-[1.35rem] border border-white/10 bg-white/[0.035] p-4">
                  <p className="section-kicker">{ui.challengeLabel}</p>
                  <p className="mt-3 text-sm leading-7 text-mist">{study.challenge}</p>
                </div>

                <div className="mt-6">
                  <p className="section-kicker">{ui.decisionsLabel}</p>
                  <ul className="mt-4 space-y-3">
                    {study.decisions.map((decision) => (
                      <li key={decision} className="flex gap-3 text-sm leading-6 text-mist">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-ice" />
                        <span>{decision}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto pt-7">
                  <div className="rounded-[1.35rem] border border-dashed border-white/12 bg-white/[0.025] p-4">
                    <div className="flex items-center gap-2 text-cobalt">
                      <FileText className="h-4 w-4" />
                      <p className="text-[11px] uppercase tracking-[0.22em]">{ui.evidenceLabel}</p>
                    </div>
                    <p className="mt-3 text-sm leading-6 text-mist/80">{study.evidence}</p>
                  </div>
                </div>
              </InteractiveSurface>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

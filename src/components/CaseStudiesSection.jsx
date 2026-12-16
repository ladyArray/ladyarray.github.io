import {
  ArrowDown, Bot, Cloud, FileCheck2, FolderLock,
  MessageCircleQuestion, Network, Search, ShieldCheck, Users
} from 'lucide-react';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const flowIcons = {
  approval: FileCheck2,
  automation: Cloud,
  access: ShieldCheck,
  search: Search,
  api: Network,
  results: Users,
  question: MessageCircleQuestion,
  sources: FolderLock,
  agent: Bot
};

function SolutionFlow({ label, steps }) {
  return (
    <figure className="rounded-2xl border border-white/10 bg-base/60 p-4">
      <figcaption className="text-sm font-medium text-ink/80">{label}</figcaption>
      <ol className="mt-4">
        {steps.map(({ icon, text }, index) => {
          const Icon = flowIcons[icon];

          return (
            <li key={icon}>
              {index > 0 && <ArrowDown className="my-1 ml-2 h-4 w-4 text-violet" aria-hidden="true" />}
              <div className="flex items-center gap-3">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-cobalt/20 bg-cobalt/10">
                  <Icon className="h-4 w-4 text-ice" aria-hidden="true" />
                </span>
                <span className="text-sm leading-5 text-ink">{text}</span>
              </div>
            </li>
          );
        })}
      </ol>
    </figure>
  );
}

export default function CaseStudiesSection({ caseStudies, ui }) {
  return (
    <section id="case-studies" className="section-space">
      <div className="section-shell">
        <SectionHeading eyebrow={ui.eyebrow} title={caseStudies.title} />

        <div className="mt-10 grid gap-6 xl:grid-cols-3">
          {caseStudies.items.map((study, index) => (
            <Reveal key={study.title} delay={0.05 * index}>
              <article className="panel flex h-full flex-col gap-6 p-5 sm:p-7 md:grid md:grid-cols-[1.15fr_1fr] md:items-center xl:flex xl:items-stretch">
                <div>
                  <span className={`inline-block rounded-full border px-3 py-1 text-xs font-medium ${study.prototype
                    ? 'border-violet/35 bg-violet/10 text-[#c2afff]'
                    : 'border-cobalt/25 bg-cobalt/10 text-ice'}`}>
                    {study.prototype ? ui.prototype : ui.businessCase}
                  </span>
                  <h3 className="mt-5 text-balance text-2xl font-medium text-white xl:min-h-16">{study.title}</h3>
                  <p className="mt-3 text-base leading-7 text-mist">{study.challenge}</p>
                  <h4 className="mt-6 font-medium text-white">{ui.contribution}</h4>
                  <p className="mt-2 text-base leading-7 text-ink/80">{study.contribution}</p>
                </div>

                <div className="xl:mt-auto">
                  <SolutionFlow label={ui.flow} steps={study.flow} />
                  <h4 className="mt-6 text-sm font-medium text-[#c2afff]">
                    {study.prototype ? ui.validation : ui.proposal}
                  </h4>
                  <p className="mt-2 text-sm leading-6 text-mist">{study.nextStep}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

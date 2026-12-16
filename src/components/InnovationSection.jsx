import { Blocks, Bot, GitPullRequest } from 'lucide-react';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import InteractiveSurface from './InteractiveSurface';

const icons = { agents: Bot, assets: Blocks, development: GitPullRequest };

export default function InnovationSection({ innovation, ui }) {
  return (
    <section id="innovation" className="section-space">
      <div className="section-shell">
        <SectionHeading eyebrow={ui.eyebrow} title={innovation.title} />

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {innovation.items.map((item, index) => {
            const Icon = icons[item.id];

            return (
              <Reveal key={item.id} delay={0.04 * index}>
                <InteractiveSurface as="article" className="panel h-full p-6 sm:p-7" intensity={8} lift={6}>
                  <div className="flex items-center gap-3 text-ice">
                    <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <p className="text-xs uppercase tracking-[0.16em]">{item.status}</p>
                  </div>
                  <h3 className="mt-5 text-xl font-medium text-white">{item.title}</h3>
                  <p className="mt-3 text-base leading-7 text-mist">{item.contribution}</p>
                </InteractiveSurface>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

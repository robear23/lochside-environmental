import { siteContent } from '../../content/site';
import { Section } from '../ui/Section';
import { Heading } from '../ui/Heading';
import { Reveal } from '../ui/Reveal';
import { Counter } from '../ui/Counter';

export function Mission() {
  return (
    <Section treatment="default" id="about">
      <Reveal>
        <Heading level={2} className="mb-[32px] md:mb-[40px] lg:mb-[44px] max-w-[700px]">
          {siteContent.mission.headingPre} <strong>{siteContent.mission.headingStrong}</strong> {siteContent.mission.headingPost}
        </Heading>
      </Reveal>
      
      <div className="grid grid-cols-1 md:grid-cols-12 gap-[32px] md:gap-[48px] lg:gap-[60px] mb-[48px] md:mb-[60px]">
        <div className="md:col-span-6 lg:col-span-5 flex flex-col justify-center gap-[20px]">
          <Reveal delay={0.1}>
            <p className="text-[18px] leading-[1.45] text-[var(--color-secondary)]">
              {siteContent.mission.paragraphs[0]}
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-[16px] leading-[1.45] text-[var(--color-secondary)]">
              {siteContent.mission.paragraphs[1]}
            </p>
          </Reveal>
        </div>
        
        <Reveal delay={0.3} className="md:col-span-6 lg:col-span-7">
          <div className="w-full h-full min-h-[240px] md:min-h-[320px] lg:min-h-[360px] rounded-[5px] overflow-hidden relative shadow-[var(--shadow-lg)]">
            <img 
              src="/img/mission-shoreline.jpg" 
              alt="Volunteers walking shoreline with litter-pickers" 
              className="absolute inset-0 w-full h-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>
        </Reveal>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-[30px] border-t border-[var(--color-neutral-200)] pt-[32px] md:pt-[40px]">
        {siteContent.mission.stats.map((stat, idx) => (
          <Reveal key={idx} delay={0.1 * idx}>
            <div className="flex flex-col">
              <Counter value={stat.value} suffix={stat.suffix} className="text-[var(--color-primary)] mb-[5px]" />
              <span className="font-sans text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--color-neutral-500)]">
                {stat.label}
              </span>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

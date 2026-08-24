import { siteContent } from '../../content/site';
import { Section } from '../ui/Section';
import { Heading } from '../ui/Heading';
import { Reveal } from '../ui/Reveal';

export function WhereWeWork() {
  return (
    <Section treatment="default">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-[40px] lg:gap-[80px] items-center">
        <div>
          <Reveal>
            <Heading level={2} className="mb-[30px] md:mb-[40px]">
              {siteContent.whereWeWork.headingPre} <strong>{siteContent.whereWeWork.headingStrong}</strong>
            </Heading>
          </Reveal>
          
          <div className="flex flex-col gap-[20px]">
            {siteContent.whereWeWork.paragraphs.map((p, idx) => (
              <Reveal key={idx} delay={0.1 * (idx + 1)}>
                <p className="text-[18px] leading-[1.45] text-[var(--color-secondary)]">
                  {p}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
        
        <Reveal delay={0.2} className="w-full">
          <div className="w-full aspect-[16/9] rounded-[5px] overflow-hidden relative shadow-[var(--shadow-lg)]">
            <img 
              src="/img/where-we-work.jpg" 
              alt="Elevated view over a Central Belt lowland loch" 
              className="absolute inset-0 w-full h-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

import { siteContent } from '../../content/site';
import { Section } from '../ui/Section';
import { Heading } from '../ui/Heading';
import { Reveal } from '../ui/Reveal';
import * as LucideIcons from 'lucide-react';

export function WhyGetInvolved() {
  return (
    <Section treatment="accent">
      <Reveal>
        <Heading level={2} className="mb-[60px] text-center text-white">
          {siteContent.whyGetInvolved.headingPre} <strong>{siteContent.whyGetInvolved.headingStrong}</strong>
        </Heading>
      </Reveal>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-[40px] md:gap-[30px] lg:gap-[60px]">
        {siteContent.whyGetInvolved.pillars.map((pillar, idx) => {
          const IconComponent = LucideIcons[pillar.icon as keyof typeof LucideIcons] as LucideIcons.LucideIcon;
          return (
            <Reveal key={idx} delay={0.1 * idx}>
              <div className="flex flex-col items-center text-center">
                <div className="w-[80px] h-[80px] rounded-full border border-white/30 flex items-center justify-center mb-[25px]">
                  {IconComponent && <IconComponent size={32} strokeWidth={1} className="text-white" />}
                </div>
                <Heading level={4} className="mb-[15px] text-white text-[20px]">
                  {pillar.title}
                </Heading>
                <p className="text-[16px] leading-[1.45] text-white/90">
                  {pillar.description}
                </p>
              </div>
            </Reveal>
          )
        })}
      </div>
    </Section>
  );
}

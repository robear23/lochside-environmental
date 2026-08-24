import { siteContent } from '../../content/site';
import { Section } from '../ui/Section';
import { Heading } from '../ui/Heading';
import { Reveal } from '../ui/Reveal';
import { Card } from '../ui/Card';
import * as LucideIcons from 'lucide-react';

export function OurWork() {
  return (
    <Section treatment="sunken" id="our-work">
      <Reveal>
        <Heading level={2} className="mb-[60px] text-center">
          {siteContent.ourWork.headingPre} <strong>{siteContent.ourWork.headingStrong}</strong>
        </Heading>
      </Reveal>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[20px] md:gap-[30px] pt-[20px]">
        {siteContent.ourWork.cards.map((card, idx) => {
          const IconComponent = card.icon ? LucideIcons[card.icon as keyof typeof LucideIcons] as LucideIcons.LucideIcon : null;
          return (
            <Reveal key={idx} delay={0.1 * idx}>
              <Card 
                title={card.title} 
                description={card.description} 
                href={card.href} 
                icon={IconComponent ? <IconComponent size={20} strokeWidth={1.5} /> : undefined}
                className="h-full"
              />
            </Reveal>
          )
        })}
      </div>
    </Section>
  );
}

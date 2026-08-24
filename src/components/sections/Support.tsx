import { siteContent } from '../../content/site';
import { Section } from '../ui/Section';
import { Heading } from '../ui/Heading';
import { Reveal } from '../ui/Reveal';
import { Button } from '../ui/Button';

export function Support() {
  return (
    <Section treatment="default">
      <div className="max-w-[800px] mx-auto text-center">
        <Reveal>
          <Heading level={2} className="mb-[30px] md:mb-[40px]">
            {siteContent.support.headingPre} <strong>{siteContent.support.headingStrong}</strong>
          </Heading>
        </Reveal>
        
        <Reveal delay={0.1}>
          <p className="text-[18px] leading-[1.45] text-[var(--color-secondary)] mb-[40px]">
            {siteContent.support.paragraphs[0]}
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <Button variant="support" asChild className="w-full sm:w-auto">
            {/* TODO: Replace mailto with actual donation URL backend */}
            <a href={siteContent.support.cta.href}>
              {siteContent.support.cta.label}
            </a>
          </Button>
        </Reveal>
      </div>
    </Section>
  );
}

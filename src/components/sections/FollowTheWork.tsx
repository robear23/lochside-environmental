import { siteContent } from '../../content/site';
import { Section } from '../ui/Section';
import { Heading } from '../ui/Heading';
import { Reveal } from '../ui/Reveal';
import { Button } from '../ui/Button';

export function FollowTheWork() {
  return (
    <Section treatment="dark">
      <div className="flex flex-col md:flex-row justify-between items-center mb-[40px] md:mb-[60px] gap-[20px]">
        <Reveal width="w-fit">
          <Heading level={2} className="text-[var(--color-primary-bright)]">
            {siteContent.followTheWork.headingPre} <strong>{siteContent.followTheWork.headingStrong}</strong>
          </Heading>
        </Reveal>
        
        <Reveal delay={0.1} width="w-fit">
          <Button variant="ghost" asChild>
            <a href={siteContent.followTheWork.tiktokUrl} target="_blank" rel="noopener noreferrer">
              FOLLOW ON TIKTOK
            </a>
          </Button>
        </Reveal>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-[20px] md:gap-[30px]">
        {[1, 2, 3].map((i, idx) => (
          <Reveal key={i} delay={0.1 * (idx + 1)}>
            <a 
              href={siteContent.followTheWork.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group block relative w-full aspect-[9/16] max-w-[320px] mx-auto rounded-[5px] overflow-hidden bg-[var(--color-secondary)] transition-transform duration-200 ease-[cubic-bezier(0.645,0.045,0.355,1)] hover:-translate-y-[10px] hover:-rotate-1 shadow-[var(--shadow-md)]"
            >
              <img 
                src={`/img/tiktok-still-${i}.jpg`} 
                alt={`TikTok still frame ${i}`} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[rgba(13,51,65,0.8)] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
              <div className="absolute bottom-[20px] left-[20px] right-[20px] flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-200 translate-y-[10px] group-hover:translate-y-0">
                <span className="text-white font-semibold text-[14px]">Play Video</span>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M5 3L19 12L5 21V3Z" fill="white"/>
                </svg>
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

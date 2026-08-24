import { useScroll, useTransform, m, useReducedMotion } from 'framer-motion';
import { useRef } from 'react';
import { cn } from '../../lib/utils';
import { siteContent } from '../../content/site';
import { Heading } from '../ui/Heading';
import { Button } from '../ui/Button';

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);

  return (
    <section ref={ref} className="relative w-full h-[100svh] min-h-[600px] flex items-center overflow-hidden bg-[var(--color-secondary-dark)]">
      {/* Background Image with Ken Burns & Parallax */}
      <m.div 
        className="absolute inset-0 w-full h-full"
        style={{ y: shouldReduceMotion ? 0 : y }}
      >
        <picture>
          <source media="(max-width: 768px)" srcSet="/img/hero-loch-mobile.jpg" />
          <img 
            src="/img/hero-loch-dawn.jpg" 
            alt="Loch at dawn" 
            className="w-full h-full object-cover"
          />
        </picture>
        {/* CSS Animation for Ken Burns on the wrapper to keep Framer Motion transforms separate */}
        {!shouldReduceMotion && (
          <style dangerouslySetInnerHTML={{__html: `
            img {
              animation: kenBurns 20s ease-out forwards;
            }
            @keyframes kenBurns {
              0% { transform: scale(1.0); }
              100% { transform: scale(1.08); }
            }
          `}} />
        )}
      </m.div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[rgba(13,51,65,0.55)] via-[rgba(13,51,65,0.35)] to-[rgba(13,51,65,0.85)]" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-[1180px] mx-auto px-[20px] md:px-[40px] pt-[62px] md:pt-[75px]">
        <div className="max-w-[800px]">
          <m.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.645, 0.045, 0.355, 1] }}
          >
            <div className="font-sans text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--color-primary-bright)] mb-[15px] md:mb-[20px]">
              {siteContent.hero.label}
            </div>
            <Heading level={1} className="text-white mb-[20px] md:mb-[30px]">
              {siteContent.hero.headingPre} <strong>{siteContent.hero.headingStrong}</strong>
            </Heading>
            <p className="font-sans text-[18px] leading-[1.45] text-white max-w-[640px] mb-[30px] md:mb-[40px]">
              {siteContent.hero.lead}
            </p>
            <div className="flex flex-col sm:flex-row gap-[15px]">
              <Button asChild>
                <a href={siteContent.hero.primaryCta.href}>{siteContent.hero.primaryCta.label}</a>
              </Button>
              <Button variant="ghost" asChild>
                <a href={siteContent.hero.secondaryCta.href}>{siteContent.hero.secondaryCta.label}</a>
              </Button>
            </div>
          </m.div>
        </div>
      </div>

      {/* Scroll Cue */}
      <div className="absolute bottom-[40px] left-1/2 -translate-x-1/2 flex flex-col items-center">
        <div className="w-[1px] h-[60px] bg-[rgba(255,255,255,0.3)] relative overflow-hidden">
          <m.div 
            className="absolute top-0 left-0 w-full h-[50%] bg-white"
            animate={shouldReduceMotion ? {} : {
              y: ["-100%", "200%"],
              opacity: [0, 1, 0]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "linear"
            }}
          />
        </div>
      </div>
    </section>
  );
}

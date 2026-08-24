import { useState, useRef, useEffect } from 'react';
import { m, useReducedMotion } from 'framer-motion';
import { siteContent } from '../../content/site';
import { Section } from '../ui/Section';
import { Heading } from '../ui/Heading';
import { Reveal } from '../ui/Reveal';

export function BeforeAfter() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [hasAnimated, setHasAnimated] = useState(false);

  // Initial animation
  useEffect(() => {
    if (shouldReduceMotion || hasAnimated) return;
    
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasAnimated(true);
          // Start at 65%, animate to 50%
          setSliderPosition(65);
          setTimeout(() => {
            setSliderPosition(50);
          }, 100);
        }
      },
      { threshold: 0.5 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [shouldReduceMotion, hasAnimated]);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = Math.max(0, Math.min((x / rect.width) * 100, 100));
    setSliderPosition(percent);
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(true);
    handleMove(e.clientX);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (isDragging) {
      handleMove(e.clientX);
    }
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    setIsDragging(false);
    e.currentTarget.releasePointerCapture(e.pointerId);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      setSliderPosition(prev => Math.max(0, prev - 5));
    } else if (e.key === 'ArrowRight') {
      setSliderPosition(prev => Math.min(100, prev + 5));
    }
  };

  return (
    <Section treatment="dark" id="impact">
      <Reveal>
        <Heading level={2} className="mb-[40px] md:mb-[60px] text-[var(--color-primary-bright)] text-center">
          {siteContent.beforeAfter.headingPre} <strong>{siteContent.beforeAfter.headingStrong}</strong> {siteContent.beforeAfter.headingPost}
        </Heading>
      </Reveal>
      
      <Reveal delay={0.2}>
        <div className="max-w-[900px] mx-auto">
          <div 
            ref={containerRef}
            className="relative w-full aspect-[3/2] overflow-hidden rounded-[5px] select-none touch-none bg-[var(--color-secondary-dark)]"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
          >
            {/* After Image (Background) */}
            <img 
              src="/img/beforeafter-after.jpg" 
              alt="Cleaned loch shoreline"
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              loading="lazy"
              decoding="async"
            />
            
            {/* Before Image (Foreground, Clipped) */}
            <div 
              className="absolute inset-0 w-full h-full"
              style={{
                clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)`,
                transition: isDragging ? 'none' : 'clip-path 0.6s cubic-bezier(0.645, 0.045, 0.355, 1)'
              }}
            >
              <img 
                src="/img/beforeafter-before.jpg" 
                alt="Loch shoreline strewn with litter before cleanup"
                className="absolute inset-0 w-[100vw] max-w-[900px] h-full object-cover pointer-events-none"
                style={{ width: containerRef.current?.offsetWidth || '100%' }}
              />
            </div>

            {/* Slider Handle */}
            <div 
              className="absolute top-0 bottom-0 w-[2px] bg-[var(--color-primary-bright)] z-10 -ml-[1px]"
              style={{
                left: `${sliderPosition}%`,
                transition: isDragging ? 'none' : 'left 0.6s cubic-bezier(0.645, 0.045, 0.355, 1)'
              }}
            >
              <div 
                role="slider"
                aria-valuenow={Math.round(sliderPosition)}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Drag to compare before and after cleanup"
                tabIndex={0}
                onKeyDown={handleKeyDown}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40px] h-[40px] rounded-full bg-[var(--color-primary-bright)] flex items-center justify-center cursor-grab active:cursor-grabbing focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[rgba(67,143,177,0.5)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-secondary-dark)] text-[var(--color-secondary-dark)]"
              >
                <div className="flex gap-[4px]">
                  <div className="w-[2px] h-[12px] bg-current rounded-full" />
                  <div className="w-[2px] h-[12px] bg-current rounded-full" />
                </div>
              </div>
            </div>
            
            {/* Labels */}
            <div className="absolute top-[20px] left-[20px] bg-[rgba(13,51,65,0.7)] text-white text-[12px] font-semibold uppercase tracking-[0.08em] px-[10px] py-[5px] rounded-[2px] backdrop-blur-sm z-0">
              Before
            </div>
            <div className="absolute top-[20px] right-[20px] bg-[rgba(13,51,65,0.7)] text-white text-[12px] font-semibold uppercase tracking-[0.08em] px-[10px] py-[5px] rounded-[2px] backdrop-blur-sm z-0">
              After
            </div>
          </div>
          
          <div className="mt-[15px] text-center">
            <span className="font-sans text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--color-neutral-300)]">
              {siteContent.beforeAfter.caption}
            </span>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

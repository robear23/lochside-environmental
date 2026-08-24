import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion, animate } from 'framer-motion';
import { cn } from '../../lib/utils';

interface CounterProps {
  value: number;
  suffix?: string;
  className?: string;
}

export function Counter({ value, suffix = '', className }: CounterProps) {
  const shouldReduceMotion = useReducedMotion();

  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (shouldReduceMotion) {
      setDisplayValue(value);
      return;
    }

    if (isInView) {
      const controls = animate(0, value, {
        duration: 1.6,
        ease: "easeOut",
        onUpdate(current) {
          setDisplayValue(Math.floor(current));
        }
      });

      return () => controls.stop();
    }
  }, [isInView, value, shouldReduceMotion]);

  return (
    <span
      ref={ref}
      className={cn("font-mono text-[40px] md:text-[52px] lg:text-[64px] font-light leading-[1.0] tracking-[-0.05em] tabular-nums", className)}
    >
      {displayValue}{suffix}
    </span>
  );
}

import React from 'react';
import { m, useReducedMotion } from 'framer-motion';
import { cn } from '../../lib/utils';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  width?: "w-fit" | "w-full";
}

export function Reveal({ children, className, delay = 0, width = "w-full" }: RevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={cn(width, className)}>{children}</div>;
  }

  return (
    <div className={cn("relative", width, className)}>
      <m.div
        className="h-full"
        variants={{
          hidden: { opacity: 0, y: 16 },
          visible: { opacity: 1, y: 0 },
        }}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        transition={{ 
          duration: 0.5, 
          delay: delay,
          ease: [0.645, 0.045, 0.355, 1] 
        }}
      >
        {children}
      </m.div>
    </div>
  );
}

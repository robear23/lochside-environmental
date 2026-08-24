import React from 'react';
import { cn } from '../../lib/utils';

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  treatment?: 'default' | 'sunken' | 'dark' | 'accent' | 'pine';
  children: React.ReactNode;
  containerClassName?: string;
}

export function Section({ 
  treatment = 'default', 
  className, 
  containerClassName,
  children, 
  ...props 
}: SectionProps) {
  
  const treatments = {
    default: "bg-white text-[var(--color-secondary)]",
    sunken: "bg-[var(--color-neutral-50)] text-[var(--color-secondary)]",
    dark: "bg-[var(--color-secondary-dark)] text-white",
    accent: "bg-[var(--color-primary)] text-white",
    pine: "bg-[var(--color-pine)] text-white",
  };

  return (
    <section 
      className={cn(
        "py-[40px] md:py-[60px] lg:py-[80px] w-full",
        treatments[treatment],
        className
      )} 
      {...props}
    >
      <div className={cn("max-w-[1180px] mx-auto px-[20px] md:px-[40px]", containerClassName)}>
        {children}
      </div>
    </section>
  );
}

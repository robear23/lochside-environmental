import React from 'react';
import { cn } from '../../lib/utils';
import { ArrowRight } from 'lucide-react';
import { Heading } from './Heading';

interface CardProps {
  title: string;
  description: string;
  href: string;
  icon?: React.ReactNode;
  className?: string;
}

export function Card({ title, description, href, icon, className }: CardProps) {
  return (
    <a 
      href={href}
      className={cn(
        "group relative flex flex-col bg-white rounded-[5px] transition-all duration-200 ease-[cubic-bezier(0.645,0.045,0.355,1)] hover:-translate-y-[5px] hover:shadow-[var(--shadow-lg)]",
        "pt-[60px] pb-[25px] px-[25px]",
        className
      )}
    >
      {icon && (
        <div className="absolute top-0 left-[25px] -translate-y-1/2 w-[40px] h-[40px] rounded-[50%] bg-[var(--color-pine)] text-white flex items-center justify-center">
          {icon}
        </div>
      )}
      <Heading level={4} className="mb-[15px] text-[var(--color-secondary)]">{title}</Heading>
      <p className="text-[16px] leading-[1.45] text-[var(--color-secondary)] mb-[25px] flex-grow">
        {description}
      </p>
      <div className="mt-auto flex items-center text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--color-secondary)] group-hover:text-[var(--color-primary)] transition-colors duration-200">
        LEARN MORE 
        <ArrowRight className="ml-[5px] w-[16px] h-[16px] transition-transform duration-200 ease-[cubic-bezier(0.645,0.045,0.355,1)] group-hover:translate-x-[5px]" />
      </div>
    </a>
  );
}

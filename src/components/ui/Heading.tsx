import React from 'react';
import { cn } from '../../lib/utils';

interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  level?: 1 | 2 | 3 | 4;
  children: React.ReactNode;
}

export function Heading({ level = 2, className, children, ...props }: HeadingProps) {
  const Component = `h${level}` as React.ElementType;
  
  const baseClasses = "font-sans uppercase tracking-[-0.035em]";
  
  const levelClasses = {
    1: "text-[40px] md:text-[60px] lg:text-[85px] leading-[0.95] font-light",
    2: "text-[28px] md:text-[34px] lg:text-[48px] leading-[1.05] font-light",
    3: "text-[24px] md:text-[28px] lg:text-[34px] leading-[1.1] font-light",
    4: "text-[20px] leading-[1.2] font-semibold tracking-normal normal-case", // Card title / h4
  };

  return (
    <Component 
      className={cn(baseClasses, levelClasses[level], "[&>strong]:font-semibold [&>strong]:font-sans", className)} 
      {...props}
    >
      {children}
    </Component>
  );
}

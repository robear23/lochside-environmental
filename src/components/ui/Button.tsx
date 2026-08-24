import React from 'react';
import { cn } from '../../lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'support';
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', ...props }, ref) => {
    const baseStyles = "inline-flex items-center justify-center rounded-[2px] font-sans text-[14px] lg:text-[16px] font-semibold uppercase leading-[1.2] tracking-normal transition-colors duration-100 px-[25px] py-[15px] outline-none focus-visible:ring-[3px] focus-visible:ring-[rgba(42,126,160,0.5)] focus-visible:ring-offset-2";
    
    const variants = {
      primary: "bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-dark)]",
      secondary: "bg-[var(--color-secondary)] text-white hover:bg-[var(--color-secondary-dark)]",
      ghost: "bg-transparent text-white border border-white hover:bg-white hover:text-[var(--color-secondary-dark)]",
      support: "bg-[var(--color-accent)] text-[var(--color-secondary-dark)] hover:bg-[var(--color-accent-dark)]",
    };

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant], className)}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

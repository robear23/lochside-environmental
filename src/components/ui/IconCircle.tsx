import React from 'react';
import { cn } from '../../lib/utils';
import * as LucideIcons from 'lucide-react';

interface IconCircleProps {
  iconName: keyof typeof LucideIcons;
  className?: string;
}

export function IconCircle({ iconName, className }: IconCircleProps) {
  const Icon = LucideIcons[iconName] as LucideIcons.LucideIcon;
  
  if (!Icon) return null;
  
  return (
    <div className={cn("w-[40px] h-[40px] rounded-[50%] bg-[var(--color-pine)] text-white flex items-center justify-center", className)}>
      <Icon size={20} strokeWidth={1.5} />
    </div>
  );
}

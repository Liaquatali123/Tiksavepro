import type { HTMLAttributes, ReactNode } from 'react';

export type GlassVariant = 'light' | 'medium' | 'heavy';

const glassVariants: Record<GlassVariant, string> = {
  light: 'glass-tier-light',
  medium: 'glass-tier-medium',
  heavy: 'glass-tier-heavy',
};

type GlassCardProps = HTMLAttributes<HTMLElement> & {
  variant?: GlassVariant;
  children: ReactNode;
};

export default function GlassCard({
  variant = 'medium',
  className = '',
  children,
  ...props
}: GlassCardProps) {
  return (
    <article
      {...props}
      data-glass-variant={variant}
      className={`glass-card ${glassVariants[variant]} ${className}`.trim()}
    >
      {children}
    </article>
  );
}

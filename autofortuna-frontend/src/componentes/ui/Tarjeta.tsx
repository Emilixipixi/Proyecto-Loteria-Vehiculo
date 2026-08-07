import type { HTMLAttributes, ReactNode } from 'react';
import clsx from 'clsx';

interface PropiedadesTarjeta extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  interactiva?: boolean;
  relleno?: 'none' | 'sm' | 'md' | 'lg';
}

const paddings = { none: 'p-0', sm: 'p-4', md: 'p-6', lg: 'p-8' };

export function Tarjeta({ children, interactiva, relleno = 'md', className, ...rest }: PropiedadesTarjeta) {
  return (
    <div
      className={clsx(
        'rounded-[var(--radius-af-md)] bg-[var(--color-negro-card)] border border-white/[0.06]',
        interactiva && 'transition-all duration-300 hover:border-[var(--color-dorado)]/40 hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(0,0,0,0.4)]',
        paddings[relleno],
        className
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

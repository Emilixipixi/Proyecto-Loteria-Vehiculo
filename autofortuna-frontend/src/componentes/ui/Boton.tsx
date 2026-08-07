import { type ButtonHTMLAttributes, type ReactNode } from 'react';
import clsx from 'clsx';

type Variante = 'primary' | 'secondary' | 'outline' | 'ghost' | 'peligro';
type Size = 'sm' | 'md' | 'lg';

interface PropiedadesBoton extends ButtonHTMLAttributes<HTMLButtonElement> {
  variante?: Variante;
  size?: Size;
  icono?: ReactNode;
  posicionIcono?: 'left' | 'right';
  cargando?: boolean;
  anchoCompleto?: boolean;
}

const variantClasses: Record<Variante, string> = {
  primary: 'bg-[var(--color-dorado)] text-[var(--color-negro)] hover:bg-[var(--color-dorado-soft)] shadow-[0_4px_20px_rgba(212,175,55,0.25)]',
  secondary: 'bg-[var(--color-negro-card)] text-[var(--color-blanco)] hover:bg-[#262626] border border-white/10',
  outline: 'bg-transparent text-[var(--color-dorado)] border border-[var(--color-dorado)] hover:bg-[var(--color-dorado)]/10',
  ghost: 'bg-transparent text-[var(--color-blanco)] hover:bg-white/5',
  peligro: 'bg-[var(--color-rojo)] text-white hover:brightness-110',
};

const sizeClasses: Record<Size, string> = {
  sm: 'text-sm px-3.5 py-1.5 gap-1.5',
  md: 'text-sm px-5 py-2.5 gap-2',
  lg: 'text-base px-7 py-3.5 gap-2.5',
};

export function Boton({
  variante = 'primary',
  size = 'md',
  icono,
  posicionIcono = 'left',
  cargando,
  anchoCompleto,
  className,
  children,
  disabled,
  ...rest
}: PropiedadesBoton) {
  return (
    <button
      className={clsx(
        'inline-flex elementos-center justify-center rounded-full font-semibold font-body transition-all duration-200 active:scale-[0.97] disabled:opacity-50 disabled:pointer-events-none',
        variantClasses[variante],
        sizeClasses[size],
        anchoCompleto && 'w-full',
        className
      )}
      disabled={disabled || cargando}
      {...rest}
    >
      {cargando ? (
        <span className="h-4 w-4 rounded-full border-2 border-current border-t-transparent animate-spin" />
      ) : (
        <>
          {icono && posicionIcono === 'left' && icono}
          {children}
          {icono && posicionIcono === 'right' && icono}
        </>
      )}
    </button>
  );
}

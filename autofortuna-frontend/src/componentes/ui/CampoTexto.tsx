import { type InputHTMLAttributes, forwardRef } from 'react';
import clsx from 'clsx';

interface PropiedadesCampoTexto extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  ayuda?: string;
}

export const CampoTexto = forwardRef<HTMLInputElement, PropiedadesCampoTexto>(
  ({ label, error, ayuda, className, id, ...rest }, ref) => {
    const inputId = id ?? label?.toLowerCase().replace(/\s+/g, '-');
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={inputId} className="text-sm font-medium text-[var(--color-gris-claro)]">
            {label}
          </label>
        )}
        <input
          id={inputId}
          ref={ref}
          className={clsx(
            'rounded-[var(--radius-af-sm)] bg-[var(--color-negro-soft)] border px-4 py-2.5 text-sm text-white placeholder:text-white/30 outline-none transition-colors',
            error ? 'border-[var(--color-rojo)]' : 'border-white/10 focus:border-[var(--color-dorado)]',
            className
          )}
          {...rest}
        />
        {error ? (
          <span className="text-xs text-[var(--color-rojo)]">{error}</span>
        ) : ayuda ? (
          <span className="text-xs text-white/40">{ayuda}</span>
        ) : null}
      </div>
    );
  }
);
CampoTexto.displayName = 'CampoTexto';

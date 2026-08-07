import { type SelectHTMLAttributes, forwardRef } from 'react';
import { ChevronDown } from 'lucide-react';
import clsx from 'clsx';

interface OpcionSelector {
  value: string;
  label: string;
}

interface PropiedadesSelector extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  opciones: OpcionSelector[];
  placeholder?: string;
  error?: string;
}

export const Selector = forwardRef<HTMLSelectElement, PropiedadesSelector>(
  ({ label, opciones, placeholder, error, className, id, ...rest }, ref) => {
    const selectId = id ?? label?.toLowerCase().replace(/\s+/g, '-');
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={selectId} className="text-sm font-medium text-[var(--color-gris-claro)]">
            {label}
          </label>
        )}
        <div className="relative">
          <select
            id={selectId}
            ref={ref}
            className={clsx(
              'w-full appearance-none rounded-[var(--radius-af-sm)] bg-[var(--color-negro-soft)] border px-4 py-2.5 text-sm text-white outline-none transition-colors',
              error ? 'border-[var(--color-rojo)]' : 'border-white/10 focus:border-[var(--color-dorado)]',
              className
            )}
            {...rest}
          >
            {placeholder && <option value="">{placeholder}</option>}
            {opciones.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
          <ChevronDown size={16} className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-white/40" />
        </div>
        {error && <span className="text-xs text-[var(--color-rojo)]">{error}</span>}
      </div>
    );
  }
);
Selector.displayName = 'Selector';

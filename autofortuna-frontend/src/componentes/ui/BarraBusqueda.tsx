import { Search } from 'lucide-react';

interface PropiedadesBarraBusqueda {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function BarraBusqueda({ value, onChange, placeholder = 'Buscar...' }: PropiedadesBarraBusqueda) {
  return (
    <div className="relative w-full max-w-sm">
      <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40" />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-full bg-[var(--color-negro-soft)] border border-white/10 py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-white/30 outline-none focus:border-[var(--color-dorado)] transition-colors"
      />
    </div>
  );
}

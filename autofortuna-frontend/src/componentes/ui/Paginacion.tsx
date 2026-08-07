import { ChevronLeft, ChevronRight } from 'lucide-react';
import clsx from 'clsx';

interface PropiedadesPaginacion {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}

export function Paginacion({ page, totalPages, onChange }: PropiedadesPaginacion) {
  if (totalPages <= 1) return null;
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="flex elementos-center justify-center gap-1.5">
      <button
        onClick={() => onChange(Math.max(1, page - 1))}
        disabled={page === 1}
        className="rounded-full p-2 text-white/60 hover:bg-white/10 disabled:opacity-30"
      >
        <ChevronLeft size={16} />
      </button>
      {pages.map((p) => (
        <button
          key={p}
          onClick={() => onChange(p)}
          className={clsx(
            'h-8 w-8 rounded-full text-sm font-mono-num transition-colors',
            p === page ? 'bg-[var(--color-dorado)] text-[var(--color-negro)] font-semibold' : 'text-white/60 hover:bg-white/10'
          )}
        >
          {p}
        </button>
      ))}
      <button
        onClick={() => onChange(Math.min(totalPages, page + 1))}
        disabled={page === totalPages}
        className="rounded-full p-2 text-white/60 hover:bg-white/10 disabled:opacity-30"
      >
        <ChevronRight size={16} />
      </button>
    </div>
  );
}

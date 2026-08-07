import type { ReactNode } from 'react';
import { X } from 'lucide-react';
import { createPortal } from 'react-dom';

interface PropiedadesVentanaModal {
  abierto: boolean;
  alCerrar: () => void;
  titulo?: string;
  children: ReactNode;
  size?: 'sm' | 'md' | 'lg';
}

const sizes = { sm: 'max-w-md', md: 'max-w-xl', lg: 'max-w-3xl' };

export function VentanaModal({ abierto, alCerrar, titulo, children, size = 'md' }: PropiedadesVentanaModal) {
  if (!abierto) return null;

  return createPortal(
    <div className="fixed inset-0 z-50 flex elementos-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-fade-up" onClick={alCerrar} />
      <div className={`relative w-full ${sizes[size]} rounded-[var(--radius-af-lg)] bg-[var(--color-negro-card)] border border-white/10 p-6 shadow-2xl animate-fade-up`}>
        <div className="mb-4 flex elementos-center justify-between">
          {titulo && <h3 className="font-display text-lg font-semibold text-white">{titulo}</h3>}
          <button
            onClick={alCerrar}
            aria-label="Cerrar"
            className="ml-auto rounded-full p-1.5 text-white/60 hover:bg-white/10 hover:text-white transition-colors"
          >
            <X size={18} />
          </button>
        </div>
        {children}
      </div>
    </div>,
    document.body
  );
}

import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import type { LucideIcon } from 'lucide-react';
import { Trophy, LogOut, Menu, X } from 'lucide-react';
import clsx from 'clsx';
import { RUTAS } from '../../constantes/rutas';

export interface ElementoBarraLateral {
  label: string;
  to: string;
  icono: LucideIcon;
}

interface PropiedadesBarraLateral {
  elementos: ElementoBarraLateral[];
  etiquetaPie?: string;
}

function ContenidoBarraLateral({ elementos, etiquetaPie, onNavigate }: PropiedadesBarraLateral & { onNavigate?: () => void }) {
  return (
    <>
      <Link to={RUTAS.home} className="flex items-center gap-2 px-2 mb-8">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-dorado)]">
          <Trophy size={16} className="text-[var(--color-negro)]" />
        </div>
        <span className="font-display text-base font-bold text-white">Auto<span className="text-[var(--color-dorado)]">Fortuna</span></span>
      </Link>

      <nav className="flex flex-1 flex-col gap-1">
        {elementos.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end
            onClick={onNavigate}
            className={({ isActive }) =>
              clsx(
                'flex items-center gap-3 rounded-[var(--radius-af-sm)] px-3.5 py-2.5 text-sm font-medium transition-colors',
                isActive ? 'bg-[var(--color-dorado)]/12 text-[var(--color-dorado)]' : 'text-white/60 hover:bg-white/5 hover:text-white'
              )
            }
          >
            <item.icono size={17} />
            {item.label}
          </NavLink>
        ))}
      </nav>

      <Link to={RUTAS.home} onClick={onNavigate} className="flex items-center gap-3 rounded-[var(--radius-af-sm)] px-3.5 py-2.5 text-sm font-medium text-white/50 hover:bg-white/5 hover:text-[var(--color-rojo)] transition-colors">
        <LogOut size={17} />
        {etiquetaPie}
      </Link>
    </>
  );
}

export function BarraLateral({ elementos, etiquetaPie = 'Cerrar sesión' }: PropiedadesBarraLateral) {
  const [abierto, setAbierto] = useState(false);

  return (
    <>
      {/* Barra superior móvil, visible solo debajo de lg */}
      <div className="sticky top-0 z-30 flex items-center justify-between border-b border-white/10 bg-[var(--color-negro-soft)]/95 backdrop-blur px-4 py-3 lg:hidden">
        <Link to={RUTAS.home} className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--color-dorado)]">
            <Trophy size={14} className="text-[var(--color-negro)]" />
          </div>
          <span className="font-display text-sm font-bold text-white">Auto<span className="text-[var(--color-dorado)]">Fortuna</span></span>
        </Link>
        <button
          onClick={() => setAbierto(true)}
          aria-label="Abrir menú"
          className="rounded-full p-2 text-white/70 hover:bg-white/10 hover:text-white"
        >
          <Menu size={22} />
        </button>
      </div>

      {/* Drawer móvil */}
      {abierto && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-fade-up" onClick={() => setAbierto(false)} />
          <aside className="relative flex h-full w-72 max-w-[80vw] flex-col border-r border-white/10 bg-[var(--color-negro-soft)] px-4 py-6 animate-fade-up">
            <button
              onClick={() => setAbierto(false)}
              aria-label="Cerrar menú"
              className="absolute right-3 top-3 rounded-full p-2 text-white/60 hover:bg-white/10 hover:text-white"
            >
              <X size={18} />
            </button>
            <ContenidoBarraLateral elementos={elementos} etiquetaPie={etiquetaPie} onNavigate={() => setAbierto(false)} />
          </aside>
        </div>
      )}

      {/* Barra lateral fija de escritorio */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-white/10 bg-[var(--color-negro-soft)] px-4 py-6 lg:flex">
        <ContenidoBarraLateral elementos={elementos} etiquetaPie={etiquetaPie} />
      </aside>
    </>
  );
}
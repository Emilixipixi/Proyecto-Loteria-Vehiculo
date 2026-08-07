import { NavLink, Link } from 'react-router-dom';
import type { LucideIcon } from 'lucide-react';
import { Trophy, LogOut } from 'lucide-react';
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

export function BarraLateral({ elementos, etiquetaPie = 'Cerrar sesión' }: PropiedadesBarraLateral) {
  return (
    <aside className="hidden w-64 shrink-0 flex-col border-r border-white/10 bg-[var(--color-negro-soft)] px-4 py-6 lg:flex">
      <Link to={RUTAS.home} className="flex elementos-center gap-2 px-2 mb-8">
        <div className="flex h-8 w-8 elementos-center justify-center rounded-full bg-[var(--color-dorado)]">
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
            className={({ isActive }) =>
              clsx(
                'flex elementos-center gap-3 rounded-[var(--radius-af-sm)] px-3.5 py-2.5 text-sm font-medium transition-colors',
                isActive ? 'bg-[var(--color-dorado)]/12 text-[var(--color-dorado)]' : 'text-white/60 hover:bg-white/5 hover:text-white'
              )
            }
          >
            <item.icono size={17} />
            {item.label}
          </NavLink>
        ))}
      </nav>

      <Link to={RUTAS.home} className="flex elementos-center gap-3 rounded-[var(--radius-af-sm)] px-3.5 py-2.5 text-sm font-medium text-white/50 hover:bg-white/5 hover:text-[var(--color-rojo)] transition-colors">
        <LogOut size={17} />
        {etiquetaPie}
      </Link>
    </aside>
  );
}

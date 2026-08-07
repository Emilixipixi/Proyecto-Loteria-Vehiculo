import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Trophy } from 'lucide-react';
import { RUTAS } from '../../constantes/rutas';

interface AuthShellProps {
  titulo: string;
  subtitle: string;
  children: ReactNode;
}

export function EstructuraAutenticacion({ titulo, subtitle, children }: AuthShellProps) {
  return (
    <div className="relative flex min-h-screen elementos-center justify-center overflow-hidden bg-[var(--color-negro)] px-5 py-12">
      <div className="pointer-events-none absolute -top-32 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-[var(--color-dorado)]/8 blur-[130px]" />
      <div className="relative w-full max-w-md">
        <Link to={RUTAS.home} className="mb-8 flex elementos-center justify-center gap-2">
          <div className="flex h-9 w-9 elementos-center justify-center rounded-full bg-[var(--color-dorado)]">
            <Trophy size={18} className="text-[var(--color-negro)]" />
          </div>
          <span className="font-display text-lg font-bold text-white">Auto<span className="text-[var(--color-dorado)]">Fortuna</span></span>
        </Link>

        <div className="rounded-[var(--radius-af-lg)] border border-white/10 bg-[var(--color-negro-card)] p-8 shadow-2xl">
          <h1 className="font-display text-2xl font-bold text-white text-center">{titulo}</h1>
          <p className="mt-1.5 text-center text-sm text-white/50">{subtitle}</p>
          <div className="mt-7">{children}</div>
        </div>
      </div>
    </div>
  );
}

import { Outlet } from 'react-router-dom';
import { BarraNavegacion } from '../componentes/diseno/BarraNavegacion';
import { PiePagina } from '../componentes/diseno/PiePagina';

export function DisenoPublico() {
  return (
    <div className="min-h-screen bg-[var(--color-negro)]">
      <BarraNavegacion />
      <main>
        <Outlet />
      </main>
      <PiePagina />
    </div>
  );
}

import { Outlet } from 'react-router-dom';
import { BarraNavegacion } from '../componentes/diseno/BarraNavegacion';
import { PiePagina } from '../componentes/diseno/PiePagina';
import { BarraRedesSociales } from './BarraRedesSociales';

export function DisenoPublico() {
  return (
    <div className="min-h-screen bg-[var(--color-negro)]">
      <BarraNavegacion />
      <BarraRedesSociales />
      <main>
        <Outlet />
      </main>
      <PiePagina />
    </div>
  );
}
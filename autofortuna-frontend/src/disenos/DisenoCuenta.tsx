import { Outlet } from 'react-router-dom';
import { LayoutDashboard, Ticket, Receipt, Star, Settings } from 'lucide-react';
import { BarraLateral } from '../componentes/diseno/BarraLateral';
import { RUTAS } from '../constantes/rutas';

const elementos = [
  { label: 'Mi cuenta', to: RUTAS.cuenta, icono: LayoutDashboard },
  { label: 'Mis boletos', to: RUTAS.cuentaBoletos, icono: Ticket },
  { label: 'Mis facturas', to: RUTAS.cuentaFacturas, icono: Receipt },
  { label: 'Suscripción', to: RUTAS.cuentaSuscripcion, icono: Star },
  { label: 'Configuración', to: RUTAS.cuentaConfiguracion, icono: Settings },
];

export function DisenoCuenta() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-negro)] lg:flex-row">
      <BarraLateral elementos={elementos} />
      <div className="flex-1 px-5 py-6 sm:py-8 lg:px-10">
        <Outlet />
      </div>
    </div>
  );
}

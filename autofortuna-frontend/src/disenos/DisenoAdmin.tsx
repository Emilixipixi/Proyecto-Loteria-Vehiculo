import { Outlet } from 'react-router-dom';
import { LayoutDashboard, Users, Trophy, Car, Ticket, CreditCard, FileText, BarChart3 } from 'lucide-react';
import { BarraLateral } from '../componentes/diseno/BarraLateral';
import { RUTAS } from '../constantes/rutas';

const elementos = [
  { label: 'Dashboard', to: RUTAS.admin, icono: LayoutDashboard },
  { label: 'Usuarios', to: RUTAS.adminUsuarios, icono: Users },
  { label: 'Sorteos', to: RUTAS.adminSorteos, icono: Trophy },
  { label: 'Premios', to: RUTAS.adminPremios, icono: Car },
  { label: 'Boletos', to: RUTAS.adminBoletos, icono: Ticket },
  { label: 'Pagos', to: RUTAS.adminPagos, icono: CreditCard },
  { label: 'Facturas', to: RUTAS.adminFacturas, icono: FileText },
  { label: 'Reportes', to: RUTAS.adminReportes, icono: BarChart3 },
];

export function DisenoAdmin() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-negro)] lg:flex-row">
      <BarraLateral elementos={elementos} />
      <div className="flex-1 px-5 py-6 sm:py-8 lg:px-10">
        <Outlet />
      </div>
    </div>
  );
}

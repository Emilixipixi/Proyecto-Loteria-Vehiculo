import { Routes, Route } from 'react-router-dom';
import { ProveedorNotificaciones } from './componentes/ui/Notificacion';
import { DisenoPublico } from './disenos/DisenoPublico';
import { DisenoCuenta } from './disenos/DisenoCuenta';
import { DisenoAdmin } from './disenos/DisenoAdmin';

import { PaginaInicio } from './paginas/publicas/PaginaInicio';
import { PaginaGanadores } from './paginas/publicas/PaginaGanadores';
import { PaginaContacto } from './paginas/publicas/PaginaContacto';
import { PaginaCheckout } from './paginas/publicas/PaginaCheckout';

import { PaginaIniciarSesion } from './paginas/autenticacion/PaginaIniciarSesion';
import { PaginaRegistro } from './paginas/autenticacion/PaginaRegistro';
import { PaginaRecuperarContrasena } from './paginas/autenticacion/PaginaRecuperarContrasena';

import { PaginaPanelCuenta } from './paginas/cuenta/PaginaPanelCuenta';
import { PaginaMisBoletos } from './paginas/cuenta/PaginaMisBoletos';
import { PaginaMisFacturas } from './paginas/cuenta/PaginaMisFacturas';
import { PaginaSuscripcion } from './paginas/cuenta/PaginaSuscripcion';
import { PaginaConfiguracion } from './paginas/cuenta/PaginaConfiguracion';

import { PaginaPanelAdmin } from './paginas/administracion/PaginaPanelAdmin';
import { PaginaUsuariosAdmin } from './paginas/administracion/PaginaUsuariosAdmin';
import { PaginaSorteosAdmin } from './paginas/administracion/PaginaSorteosAdmin';
import { PaginaPremiosAdmin } from './paginas/administracion/PaginaPremiosAdmin';
import { PaginaBoletosAdmin } from './paginas/administracion/PaginaBoletosAdmin';
import { PaginaPagosAdmin } from './paginas/administracion/PaginaPagosAdmin';
import { PaginaFacturasAdmin } from './paginas/administracion/PaginaFacturasAdmin';
import { PaginaReportesAdmin } from './paginas/administracion/PaginaReportesAdmin';

function App() {
  return (
    <ProveedorNotificaciones>
      <Routes>
        <Route element={<DisenoPublico />}>
          <Route path="/" element={<PaginaInicio />} />
          <Route path="/ganadores" element={<PaginaGanadores />} />
          <Route path="/contacto" element={<PaginaContacto />} />
          <Route path="/checkout" element={<PaginaCheckout />} />
        </Route>

        <Route path="/login" element={<PaginaIniciarSesion />} />
        <Route path="/registro" element={<PaginaRegistro />} />
        <Route path="/recuperar-password" element={<PaginaRecuperarContrasena />} />

        <Route path="/cuenta" element={<DisenoCuenta />}>
          <Route index element={<PaginaPanelCuenta />} />
          <Route path="boletos" element={<PaginaMisBoletos />} />
          <Route path="facturas" element={<PaginaMisFacturas />} />
          <Route path="suscripcion" element={<PaginaSuscripcion />} />
          <Route path="configuracion" element={<PaginaConfiguracion />} />
          <Route path="perfil" element={<PaginaConfiguracion />} />
        </Route>

        <Route path="/admin" element={<DisenoAdmin />}>
          <Route index element={<PaginaPanelAdmin />} />
          <Route path="usuarios" element={<PaginaUsuariosAdmin />} />
          <Route path="sorteos" element={<PaginaSorteosAdmin />} />
          <Route path="premios" element={<PaginaPremiosAdmin />} />
          <Route path="boletos" element={<PaginaBoletosAdmin />} />
          <Route path="pagos" element={<PaginaPagosAdmin />} />
          <Route path="facturas" element={<PaginaFacturasAdmin />} />
          <Route path="reportes" element={<PaginaReportesAdmin />} />
        </Route>
      </Routes>
    </ProveedorNotificaciones>
  );
}

export default App;

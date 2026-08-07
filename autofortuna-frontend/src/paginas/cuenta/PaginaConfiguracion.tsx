import { useState } from 'react';
import { Save } from 'lucide-react';
import { EncabezadoPagina } from '../../componentes/comunes/EncabezadoPagina';
import { Tarjeta } from '../../componentes/ui/Tarjeta';
import { CampoTexto } from '../../componentes/ui/CampoTexto';
import { Selector } from '../../componentes/ui/Selector';
import { Boton } from '../../componentes/ui/Boton';
import { useNotificaciones } from '../../componentes/ui/Notificacion';
import { usuariosSimulados, provinciasEcuador } from '../../datos/datosSimulados';

const usuario = usuariosSimulados[0];

export function PaginaConfiguracion() {
  const { mostrarNotificacion } = useNotificaciones();
  const [cargando, setCargando] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setCargando(true);
    setTimeout(() => {
      setCargando(false);
      mostrarNotificacion('success', 'Perfil actualizado correctamente');
    }, 800);
  }

  return (
    <div>
      <EncabezadoPagina titulo="Configuración" descripcion="Actualiza tu información personal" />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Tarjeta className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-4">
              <CampoTexto label="Nombre" defaultValue={usuario.nombre} required />
              <CampoTexto label="Apellido" defaultValue={usuario.apellido} required />
            </div>
            <CampoTexto label="Correo electrónico" type="email" defaultValue={usuario.correo} required />
            <CampoTexto label="Teléfono" defaultValue={usuario.telefono} required />
            <div className="grid grid-cols-2 gap-4">
              <Selector label="Provincia" defaultValue={usuario.provincia} opciones={provinciasEcuador.map((p) => ({ value: p, label: p }))} />
              <CampoTexto label="Ciudad" defaultValue={usuario.ciudad} required />
            </div>
            <CampoTexto label="Dirección" defaultValue={usuario.direccion} required />
            <Boton type="submit" cargando={cargando} icono={<Save size={16} />} className="self-start">Guardar cambios</Boton>
          </form>
        </Tarjeta>

        <Tarjeta>
          <h3 className="font-display font-semibold text-white mb-4">Cambiar contraseña</h3>
          <div className="flex flex-col gap-4">
            <CampoTexto label="Contraseña actual" type="password" placeholder="••••••••" />
            <CampoTexto label="Nueva contraseña" type="password" placeholder="••••••••" />
            <Boton variante="secondary" anchoCompleto onClick={() => mostrarNotificacion('success', 'Contraseña actualizada')}>
              Actualizar contraseña
            </Boton>
          </div>
        </Tarjeta>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { Save } from 'lucide-react';
import { EncabezadoPagina } from '../../componentes/comunes/EncabezadoPagina';
import { Tarjeta } from '../../componentes/ui/Tarjeta';
import { CampoTexto } from '../../componentes/ui/CampoTexto';
import { Selector } from '../../componentes/ui/Selector';
import { Boton } from '../../componentes/ui/Boton';
import { useNotificaciones } from '../../componentes/ui/Notificacion';
import { usuariosSimulados, provinciasEcuador } from '../../datos/datosSimulados';
import { filtrarSoloLetras, filtrarTelefono, esNombreValido, esCorreoValido, esTelefonoValido } from '../../utilidades/validaciones';

const usuario = usuariosSimulados[0];

export function PaginaConfiguracion() {
  const { mostrarNotificacion } = useNotificaciones();
  const [cargando, setCargando] = useState(false);

  const [nombre, setNombre] = useState(usuario.nombre);
  const [apellido, setApellido] = useState(usuario.apellido);
  const [correo, setCorreo] = useState(usuario.correo);
  const [telefono, setTelefono] = useState(usuario.telefono);
  const [errores, setErrores] = useState<Record<string, string>>({});

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const nuevosErrores: Record<string, string> = {};
    if (!esNombreValido(nombre)) nuevosErrores.nombre = 'Solo se permiten letras';
    if (!esNombreValido(apellido)) nuevosErrores.apellido = 'Solo se permiten letras';
    if (!esCorreoValido(correo)) nuevosErrores.correo = 'Ingresa un correo válido (debe contener "@")';
    if (!esTelefonoValido(telefono)) nuevosErrores.telefono = 'Ingresa un teléfono válido (7 a 10 dígitos)';

    setErrores(nuevosErrores);
    if (Object.keys(nuevosErrores).length > 0) return;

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
              <CampoTexto
                label="Nombre" required
                value={nombre} onChange={(e) => setNombre(filtrarSoloLetras(e.target.value))}
                error={errores.nombre}
              />
              <CampoTexto
                label="Apellido" required
                value={apellido} onChange={(e) => setApellido(filtrarSoloLetras(e.target.value))}
                error={errores.apellido}
              />
            </div>
            <CampoTexto
              label="Correo electrónico" type="email" required
              value={correo} onChange={(e) => setCorreo(e.target.value)}
              error={errores.correo}
            />
            <CampoTexto
              label="Teléfono" required
              value={telefono} onChange={(e) => setTelefono(filtrarTelefono(e.target.value))}
              error={errores.telefono}
            />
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
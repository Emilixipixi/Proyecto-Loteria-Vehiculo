import { useState } from 'react';
import { Plus, Pencil, Trash2, Lock, Unlock } from 'lucide-react';
import { EncabezadoPagina } from '../../componentes/comunes/EncabezadoPagina';
import { BarraFiltros } from '../../componentes/comunes/BarraFiltros';
import { Tabla, type Columna } from '../../componentes/ui/Tabla';
import { Insignia } from '../../componentes/ui/Insignia';
import { Boton } from '../../componentes/ui/Boton';
import { VentanaModal } from '../../componentes/ui/VentanaModal';
import { Dialogo } from '../../componentes/ui/Dialogo';
import { CampoTexto } from '../../componentes/ui/CampoTexto';
import { Selector } from '../../componentes/ui/Selector';
import { usuariosSimulados, provinciasEcuador } from '../../datos/datosSimulados';
import { formatearFecha } from '../../utilidades/formato';
import type { Usuario } from '../../tipos';
import { useNotificaciones } from '../../componentes/ui/Notificacion';
import { filtrarSoloLetras, esNombreValido, esCorreoValido } from '../../utilidades/validaciones';

const estadoTone = { activo: 'verde', bloqueado: 'rojo', pendiente: 'azul' } as const;

export function PaginaUsuariosAdmin() {
  const [usuarios, setUsuarios] = useState(usuariosSimulados);
  const [busqueda, setSearch] = useState('');
  const [provincia, setProvincia] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [dialogTarget, setDialogTarget] = useState<Usuario | null>(null);
  const { mostrarNotificacion } = useNotificaciones();

  const [nuevoNombre, setNuevoNombre] = useState('');
  const [nuevoApellido, setNuevoApellido] = useState('');
  const [nuevoCorreo, setNuevoCorreo] = useState('');
  const [erroresModal, setErroresModal] = useState<Record<string, string>>({});

  function crearUsuario(e: React.FormEvent) {
    e.preventDefault();
    const nuevosErrores: Record<string, string> = {};
    if (!esNombreValido(nuevoNombre)) nuevosErrores.nombre = 'Solo se permiten letras';
    if (!esNombreValido(nuevoApellido)) nuevosErrores.apellido = 'Solo se permiten letras';
    if (!esCorreoValido(nuevoCorreo)) nuevosErrores.correo = 'Ingresa un correo válido (debe contener "@")';

    setErroresModal(nuevosErrores);
    if (Object.keys(nuevosErrores).length > 0) return;

    setModalOpen(false);
    setNuevoNombre('');
    setNuevoApellido('');
    setNuevoCorreo('');
    setErroresModal({});
    mostrarNotificacion('success', 'Usuario creado');
  }

  const filtrados = usuarios.filter(
    (u) => `${u.nombre} ${u.apellido} ${u.correo}`.toLowerCase().includes(busqueda.toLowerCase()) &&
      (provincia ? u.provincia === provincia : true)
  );

  function toggleEstado(u: Usuario) {
    setUsuarios((prev) => prev.map((x) => x.id === u.id ? { ...x, estado: x.estado === 'bloqueado' ? 'activo' : 'bloqueado' } : x));
    mostrarNotificacion('success', `${u.nombre} ${u.estado === 'bloqueado' ? 'activado' : 'bloqueado'} correctamente`);
  }

  function eliminarUsuario() {
    if (!dialogTarget) return;
    setUsuarios((prev) => prev.filter((x) => x.id !== dialogTarget.id));
    mostrarNotificacion('success', 'Usuario eliminado');
    setDialogTarget(null);
  }

  const columnas: Columna<Usuario>[] = [
    { header: 'Usuario', renderizador: (u) => <div><div className="font-medium text-white">{u.nombre} {u.apellido}</div><div className="text-xs text-white/40">{u.correo}</div></div> },
    { header: 'Ubicación', renderizador: (u) => `${u.ciudad}, ${u.provincia}` },
    { header: 'Registro', renderizador: (u) => formatearFecha(u.fechaRegistro) },
    { header: 'Plan', renderizador: (u) => <Insignia tono={u.plan === 'premium' ? 'dorado' : 'gris'}>{u.plan}</Insignia> },
    { header: 'Estado', renderizador: (u) => <Insignia tono={estadoTone[u.estado]}>{u.estado}</Insignia> },
    {
      header: '',
      renderizador: (u) => (
        <div className="flex items-center gap-1.5">
          <button onClick={() => mostrarNotificacion('info', `Editando a ${u.nombre}`)} className="rounded-full p-2 text-white/50 hover:bg-white/10 hover:text-white"><Pencil size={14} /></button>
          <button onClick={() => toggleEstado(u)} className="rounded-full p-2 text-white/50 hover:bg-white/10 hover:text-white">
            {u.estado === 'bloqueado' ? <Unlock size={14} /> : <Lock size={14} />}
          </button>
          <button onClick={() => setDialogTarget(u)} className="rounded-full p-2 text-white/50 hover:bg-[var(--color-rojo)]/15 hover:text-[var(--color-rojo)]"><Trash2 size={14} /></button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <EncabezadoPagina titulo="Usuarios" descripcion={`${usuarios.length} usuarios registrados`} accion={<Boton icono={<Plus size={15} />} onClick={() => setModalOpen(true)}>Crear usuario</Boton>} />
      <BarraFiltros
        busqueda={busqueda}
        alCambiarBusqueda={setSearch}
        filtros={[{ label: 'Provincia', value: provincia, onChange: setProvincia, opciones: provinciasEcuador.map((p) => ({ value: p, label: p })) }]}
      />
      <Tabla columnas={columnas} data={filtrados} extractorClave={(u) => u.id} etiquetaVacio="No se encontraron usuarios" />

      <VentanaModal abierto={modalOpen} alCerrar={() => setModalOpen(false)} titulo="Crear usuario">
        <form onSubmit={crearUsuario} className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-3">
            <CampoTexto
              label="Nombre" required
              value={nuevoNombre} onChange={(e) => setNuevoNombre(filtrarSoloLetras(e.target.value))}
              error={erroresModal.nombre}
            />
            <CampoTexto
              label="Apellido" required
              value={nuevoApellido} onChange={(e) => setNuevoApellido(filtrarSoloLetras(e.target.value))}
              error={erroresModal.apellido}
            />
          </div>
          <CampoTexto
            label="Correo" type="email" required
            value={nuevoCorreo} onChange={(e) => setNuevoCorreo(e.target.value)}
            error={erroresModal.correo}
          />
          <Selector label="Provincia" placeholder="Selecciona" opciones={provinciasEcuador.map((p) => ({ value: p, label: p }))} />
          <Boton type="submit" anchoCompleto>Guardar</Boton>
        </form>
      </VentanaModal>

      <Dialogo
        abierto={!!dialogTarget}
        alCerrar={() => setDialogTarget(null)}
        alConfirmar={eliminarUsuario}
        titulo="¿Eliminar usuario?"
        descripcion={`Esta acción eliminará a ${dialogTarget?.nombre} permanentemente.`}
        etiquetaConfirmar="Eliminar"
        peligro
      />
    </div>
  );
}
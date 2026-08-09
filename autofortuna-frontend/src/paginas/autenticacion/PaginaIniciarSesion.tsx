import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogIn, Info } from 'lucide-react';
import { EstructuraAutenticacion } from './EstructuraAutenticacion';
import { CampoTexto } from '../../componentes/ui/CampoTexto';
import { Boton } from '../../componentes/ui/Boton';
import { useNotificaciones } from '../../componentes/ui/Notificacion';
import { RUTAS } from '../../constantes/rutas';
import { usuariosSimulados } from '../../datos/datosSimulados';
import { esCorreoValido } from '../../utilidades/validaciones';

export function PaginaIniciarSesion() {
  const navigate = useNavigate();
  const { mostrarNotificacion } = useNotificaciones();
  const [cargando, setCargando] = useState(false);
  const [recordar, setRecordar] = useState(false);
  const [correo, setCorreo] = useState('');
  const [errorCorreo, setErrorCorreo] = useState('');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!esCorreoValido(correo)) {
      setErrorCorreo('Ingresa un correo válido (debe contener "@")');
      return;
    }
    setErrorCorreo('');
    setCargando(true);

    setTimeout(() => {
      setCargando(false);
      const usuario = usuariosSimulados.find((u) => u.correo.toLowerCase() === correo.trim().toLowerCase());

      if (!usuario) {
        mostrarNotificacion('error', 'Usuario no encontrado. Usa una de las cuentas de prueba.');
        return;
      }

      mostrarNotificacion('success', `Sesión iniciada como ${usuario.nombre} (${usuario.rol === 'admin' ? 'Administrador' : 'Usuario'})`);
      navigate(usuario.rol === 'admin' ? RUTAS.admin : RUTAS.cuenta);
    }, 900);
  }

  function autocompletar(email: string) {
    setCorreo(email);
    setErrorCorreo('');
  }

  return (
    <EstructuraAutenticacion titulo="Bienvenido de vuelta" subtitle="Inicia sesión para gestionar tus boletos">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <CampoTexto
          label="Correo electrónico"
          type="email"
          placeholder="tu@correo.com"
          required
          value={correo}
          onChange={(e) => setCorreo(e.target.value)}
          error={errorCorreo}
        />
        <CampoTexto label="Contraseña" type="password" placeholder="••••••••" required />

        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2 text-white/60">
            <input type="checkbox" checked={recordar} onChange={(e) => setRecordar(e.target.checked)} className="accent-[var(--color-dorado)]" />
            Recordar sesión
          </label>
          <Link to={RUTAS.recuperarPassword} className="font-medium text-[var(--color-dorado)] hover:underline">
            Olvidé mi contraseña
          </Link>
        </div>

        <Boton type="submit" anchoCompleto cargando={cargando} icono={<LogIn size={16} />}>Iniciar sesión</Boton>
      </form>

      <div className="mt-6 rounded-[var(--radius-af-sm)] border border-white/10 bg-[var(--color-negro-soft)] p-4">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--color-dorado)] mb-2.5">
          <Info size={13} /> Cuentas de prueba (mock, sin contraseña real)
        </div>
        <div className="flex flex-col gap-2">
          <button
            type="button"
            onClick={() => autocompletar('diego.paredes@example.com')}
            className="flex items-center justify-between rounded-md px-2.5 py-1.5 text-left text-xs text-white/60 hover:bg-white/5 hover:text-white transition-colors"
          >
            <span>Administrador — diego.paredes@example.com</span>
            <span className="text-[var(--color-dorado)]">Usar</span>
          </button>
          <button
            type="button"
            onClick={() => autocompletar('emilio.morales@example.com')}
            className="flex items-center justify-between rounded-md px-2.5 py-1.5 text-left text-xs text-white/60 hover:bg-white/5 hover:text-white transition-colors"
          >
            <span>Usuario — emilio.morales@example.com</span>
            <span className="text-[var(--color-dorado)]">Usar</span>
          </button>
        </div>
        <p className="mt-2.5 text-[11px] text-white/35">Cualquier contraseña funciona — esta es una interfaz de demostración con datos simulados.</p>
      </div>

      <p className="mt-6 text-center text-sm text-white/50">
        ¿No tienes cuenta?{' '}
        <Link to={RUTAS.registro} className="font-semibold text-[var(--color-dorado)] hover:underline">Regístrate</Link>
      </p>
    </EstructuraAutenticacion>
  );
}
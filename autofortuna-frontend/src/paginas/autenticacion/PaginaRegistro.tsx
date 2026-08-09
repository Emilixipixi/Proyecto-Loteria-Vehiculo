import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus } from 'lucide-react';
import { EstructuraAutenticacion } from './EstructuraAutenticacion';
import { CampoTexto } from '../../componentes/ui/CampoTexto';
import { Selector } from '../../componentes/ui/Selector';
import { Boton } from '../../componentes/ui/Boton';
import { useNotificaciones } from '../../componentes/ui/Notificacion';
import { RUTAS } from '../../constantes/rutas';
import { provinciasEcuador } from '../../datos/datosSimulados';
import { filtrarSoloLetras, filtrarTelefono, esNombreValido, esCorreoValido, esTelefonoValido } from '../../utilidades/validaciones';

export function PaginaRegistro() {
  const navigate = useNavigate();
  const { mostrarNotificacion } = useNotificaciones();
  const [cargando, setCargando] = useState(false);
  const [aceptaTerminos, setAceptaTerminos] = useState(false);
  const [errorPassword, setErrorPassword] = useState('');

  const [nombre, setNombre] = useState('');
  const [apellido, setApellido] = useState('');
  const [correo, setCorreo] = useState('');
  const [telefono, setTelefono] = useState('');
  const [errores, setErrores] = useState<Record<string, string>>({});

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const password = form.get('password') as string;
    const confirmar = form.get('confirmar') as string;

    const nuevosErrores: Record<string, string> = {};
    if (!esNombreValido(nombre)) nuevosErrores.nombre = 'Solo se permiten letras';
    if (!esNombreValido(apellido)) nuevosErrores.apellido = 'Solo se permiten letras';
    if (!esCorreoValido(correo)) nuevosErrores.correo = 'Ingresa un correo válido (debe contener "@")';
    if (!esTelefonoValido(telefono)) nuevosErrores.telefono = 'Ingresa un teléfono válido (7 a 10 dígitos)';

    if (password !== confirmar) {
      setErrorPassword('Las contraseñas no coinciden');
      nuevosErrores.password = 'Las contraseñas no coinciden';
    } else {
      setErrorPassword('');
    }

    setErrores(nuevosErrores);
    if (Object.keys(nuevosErrores).length > 0) return;

    setCargando(true);
    setTimeout(() => {
      setCargando(false);
      mostrarNotificacion('success', 'Cuenta creada correctamente.');
      navigate(RUTAS.login);
    }, 900);
  }

  return (
    <EstructuraAutenticacion titulo="Crea tu cuenta" subtitle="Regístrate y empieza a participar hoy mismo">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="grid grid-cols-2 gap-3">
          <CampoTexto
            label="Nombre" name="nombre" placeholder="Emilio" required
            value={nombre} onChange={(e) => setNombre(filtrarSoloLetras(e.target.value))}
            error={errores.nombre}
          />
          <CampoTexto
            label="Apellido" name="apellido" placeholder="Morales" required
            value={apellido} onChange={(e) => setApellido(filtrarSoloLetras(e.target.value))}
            error={errores.apellido}
          />
        </div>
        <CampoTexto
          label="Correo electrónico" name="correo" type="email" placeholder="tu@correo.com" required
          value={correo} onChange={(e) => setCorreo(e.target.value)}
          error={errores.correo}
        />
        <CampoTexto
          label="Teléfono" name="telefono" type="tel" placeholder="099 999 9999" required
          value={telefono} onChange={(e) => setTelefono(filtrarTelefono(e.target.value))}
          error={errores.telefono}
        />
        <div className="grid grid-cols-2 gap-3">
          <Selector label="Provincia" name="provincia" placeholder="Selecciona" required opciones={provinciasEcuador.map((p) => ({ value: p, label: p }))} />
          <CampoTexto label="Ciudad" name="ciudad" placeholder="Quito" required />
        </div>
        <CampoTexto label="Dirección" name="direccion" placeholder="Av. Principal y Secundaria" required />
        <div className="grid grid-cols-2 gap-3">
          <CampoTexto label="Contraseña" name="password" type="password" placeholder="••••••••" required />
          <CampoTexto label="Confirmar contraseña" name="confirmar" type="password" placeholder="••••••••" required error={errorPassword} />
        </div>

        <label className="flex items-start gap-2.5 text-sm text-white/60">
          <input type="checkbox" checked={aceptaTerminos} onChange={(e) => setAceptaTerminos(e.target.checked)} required className="mt-0.5 accent-[var(--color-dorado)]" />
          Acepto los <span className="text-[var(--color-dorado)]">términos y condiciones</span> y la política de privacidad.
        </label>

        <Boton type="submit" anchoCompleto cargando={cargando} disabled={!aceptaTerminos} icono={<UserPlus size={16} />}>
          Crear cuenta
        </Boton>
      </form>

      <p className="mt-6 text-center text-sm text-white/50">
        ¿Ya tienes cuenta?{' '}
        <Link to={RUTAS.login} className="font-semibold text-[var(--color-dorado)] hover:underline">Inicia sesión</Link>
      </p>
    </EstructuraAutenticacion>
  );
}
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MailCheck, Send } from 'lucide-react';
import { EstructuraAutenticacion } from './EstructuraAutenticacion';
import { CampoTexto } from '../../componentes/ui/CampoTexto';
import { Boton } from '../../componentes/ui/Boton';
import { RUTAS } from '../../constantes/rutas';

export function PaginaRecuperarContrasena() {
  const [enviado, setEnviado] = useState(false);
  const [cargando, setCargando] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setCargando(true);
    setTimeout(() => {
      setCargando(false);
      setEnviado(true);
    }, 900);
  }

  return (
    <EstructuraAutenticacion titulo="Recuperar contraseña" subtitle="Te enviaremos un enlace para restablecerla">
      {enviado ? (
        <div className="flex flex-col elementos-center gap-3 py-4 text-center">
          <div className="rounded-full bg-[var(--color-verde)]/15 p-3">
            <MailCheck size={24} className="text-[#5fbf65]" />
          </div>
          <p className="text-sm text-white/60">
            Hemos enviado un enlace de recuperación a tu correo electrónico. Revisa tu bandeja de entrada.
          </p>
          <Link to={RUTAS.login} className="mt-2 text-sm font-semibold text-[var(--color-dorado)] hover:underline">
            Volver a iniciar sesión
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <CampoTexto label="Correo electrónico" type="email" placeholder="tu@correo.com" required />
          <Boton type="submit" anchoCompleto cargando={cargando} icono={<Send size={16} />}>Enviar enlace</Boton>
          <Link to={RUTAS.login} className="text-center text-sm text-white/50 hover:text-white">
            Volver a iniciar sesión
          </Link>
        </form>
      )}
    </EstructuraAutenticacion>
  );
}

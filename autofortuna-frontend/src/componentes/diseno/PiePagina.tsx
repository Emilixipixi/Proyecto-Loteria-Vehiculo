import { Trophy, AtSign, Camera, MessageCircle, Video, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { RUTAS } from '../../constantes/rutas';

export function PiePagina() {
  return (
    <footer className="border-t border-white/10 bg-[var(--color-negro-soft)]">
      <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex elementos-center gap-2">
              <div className="flex h-9 w-9 elementos-center justify-center rounded-full bg-[var(--color-dorado)]">
                <Trophy size={18} className="text-[var(--color-negro)]" />
              </div>
              <span className="font-display text-lg font-bold text-white">Auto<span className="text-[var(--color-dorado)]">Fortuna</span></span>
            </div>
            <p className="mt-4 text-sm text-white/50 leading-relaxed">
              Sorteos nacionales de vehículos 100% transparentes, verificados y transmitidos en vivo.
            </p>
            <div className="mt-5 flex elementos-center gap-1.5 text-xs text-white/40">
              <ShieldCheck size={14} className="text-[var(--color-dorado)]" /> Plataforma verificada
            </div>
          </div>

          <div>
            <h5 className="font-display text-sm font-semibold text-white mb-4">Navegación</h5>
            <ul className="flex flex-col gap-2.5 text-sm text-white/50">
              <li><a href={RUTAS.comoFunciona} className="hover:text-[var(--color-dorado)]">Cómo funciona</a></li>
              <li><a href={RUTAS.premio} className="hover:text-[var(--color-dorado)]">El premio</a></li>
              <li><Link to={RUTAS.ganadores} className="hover:text-[var(--color-dorado)]">Ganadores</Link></li>
              <li><a href={RUTAS.faq} className="hover:text-[var(--color-dorado)]">Preguntas frecuentes</a></li>
            </ul>
          </div>

          <div>
            <h5 className="font-display text-sm font-semibold text-white mb-4">Mi cuenta</h5>
            <ul className="flex flex-col gap-2.5 text-sm text-white/50">
              <li><Link to={RUTAS.login} className="hover:text-[var(--color-dorado)]">Iniciar sesión</Link></li>
              <li><Link to={RUTAS.registro} className="hover:text-[var(--color-dorado)]">Registrarse</Link></li>
              <li><Link to={RUTAS.cuentaBoletos} className="hover:text-[var(--color-dorado)]">Mis boletos</Link></li>
              <li><Link to={RUTAS.contacto} className="hover:text-[var(--color-dorado)]">Contacto</Link></li>
            </ul>
          </div>

          <div>
            <h5 className="font-display text-sm font-semibold text-white mb-4">Síguenos</h5>
            <div className="flex gap-2.5">
              {[AtSign, Camera, MessageCircle, Video].map((Icono, i) => (
                <a key={i} href="#" className="flex h-9 w-9 elementos-center justify-center rounded-full bg-white/5 text-white/60 transition-colors hover:bg-[var(--color-dorado)] hover:text-[var(--color-negro)]">
                  <Icono size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col elementos-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/35 sm:flex-row">
          <span>© 2026 AutoFortuna. Todos los derechos reservados.</span>
          <span>Quito, Ecuador · Sorteo verificado ante notario público</span>
        </div>
      </div>
    </footer>
  );
}

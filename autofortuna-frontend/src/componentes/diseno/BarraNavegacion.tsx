import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Trophy } from 'lucide-react';
import { Boton } from '../ui/Boton';
import { RUTAS } from '../../constantes/rutas';

const links = [
  { label: 'Cómo funciona', to: RUTAS.comoFunciona },
  { label: 'El premio', to: RUTAS.premio },
  { label: 'Ganadores', to: RUTAS.ganadores },
  { label: 'Preguntas frecuentes', to: RUTAS.faq },
  { label: 'Contacto', to: RUTAS.contacto },
];

export function BarraNavegacion() {
  const [scrolled, setScrolled] = useState(false);
  const [abierto, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled ? 'bg-[var(--color-negro)]/90 backdrop-blur-lg border-b border-white/10' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl elementos-center justify-between px-5 py-4 lg:px-8">
        <Link to={RUTAS.home} className="flex elementos-center gap-2">
          <div className="flex h-9 w-9 elementos-center justify-center rounded-full bg-[var(--color-dorado)]">
            <Trophy size={18} className="text-[var(--color-negro)]" />
          </div>
          <span className="font-display text-lg font-bold tracking-tight text-white">
            Auto<span className="text-[var(--color-dorado)]">Fortuna</span>
          </span>
        </Link>

        <nav className="hidden elementos-center gap-7 lg:flex">
          {links.map((l) => (
            <a key={l.label} href={l.to} className="text-sm font-medium text-white/70 transition-colors hover:text-[var(--color-dorado)]">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden elementos-center gap-3 lg:flex">
          <NavLink to={RUTAS.login} className="text-sm font-medium text-white/80 hover:text-white">Iniciar sesión</NavLink>
          <Boton size="sm" variante="secondary" onClick={() => (window.location.href = RUTAS.registro)}>
            Registrarse
          </Boton>
          <Boton size="sm" onClick={() => (window.location.href = RUTAS.comprar)}>Comprar boletos</Boton>
        </div>

        <button className="lg:hidden text-white" onClick={() => setOpen(!abierto)} aria-label="Menú">
          {abierto ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {abierto && (
        <div className="lg:hidden border-t border-white/10 bg-[var(--color-negro)] px-5 py-5 flex flex-col gap-4">
          {links.map((l) => (
            <a key={l.label} href={l.to} onClick={() => setOpen(false)} className="text-sm font-medium text-white/80">
              {l.label}
            </a>
          ))}
          <div className="flex flex-col gap-2.5 pt-2">
            <NavLink to={RUTAS.login} className="text-sm font-medium text-white/80">Iniciar sesión</NavLink>
            <Boton variante="secondary" onClick={() => (window.location.href = RUTAS.registro)}>Registrarse</Boton>
            <Boton onClick={() => (window.location.href = RUTAS.comprar)}>Comprar boletos</Boton>
          </div>
        </div>
      )}
    </header>
  );
}

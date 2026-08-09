import { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { Tarjeta } from '../../componentes/ui/Tarjeta';
import { CampoTexto } from '../../componentes/ui/CampoTexto';
import { Boton } from '../../componentes/ui/Boton';
import { Migas } from '../../componentes/ui/Migas';
import { useNotificaciones } from '../../componentes/ui/Notificacion';
import { RUTAS } from '../../constantes/rutas';
import { filtrarSoloLetras, esNombreValido, esCorreoValido } from '../../utilidades/validaciones';

export function PaginaContacto() {
  const { mostrarNotificacion } = useNotificaciones();
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [errores, setErrores] = useState<Record<string, string>>({});

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const nuevosErrores: Record<string, string> = {};
    if (!esNombreValido(nombre)) nuevosErrores.nombre = 'Solo se permiten letras';
    if (!esCorreoValido(correo)) nuevosErrores.correo = 'Ingresa un correo válido (debe contener "@")';

    setErrores(nuevosErrores);
    if (Object.keys(nuevosErrores).length > 0) return;

    mostrarNotificacion('success', 'Mensaje enviado. Te responderemos pronto.');
  }

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 lg:px-8">
      <Migas elementos={[{ label: 'Inicio', to: RUTAS.home }, { label: 'Contacto' }]} />

      <div className="mt-6 mb-10 text-center">
        <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">Hablemos</h1>
        <p className="mt-3 text-white/50 max-w-lg mx-auto">¿Tienes dudas sobre un sorteo o tu compra? Escríbenos y te ayudamos.</p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
        <div className="lg:col-span-2 flex flex-col gap-4">
          <Tarjeta className="flex items-center gap-4">
            <div className="rounded-full bg-[var(--color-dorado)]/12 p-3 text-[var(--color-dorado)]"><Mail size={18} /></div>
            <div>
              <div className="text-xs text-white/40">Correo</div>
              <div className="text-sm font-medium text-white">soporte@autofortuna.ec</div>
            </div>
          </Tarjeta>
          <Tarjeta className="flex items-center gap-4">
            <div className="rounded-full bg-[var(--color-dorado)]/12 p-3 text-[var(--color-dorado)]"><Phone size={18} /></div>
            <div>
              <div className="text-xs text-white/40">Teléfono</div>
              <div className="text-sm font-medium text-white">+593 99 123 4567</div>
            </div>
          </Tarjeta>
          <Tarjeta className="flex items-center gap-4">
            <div className="rounded-full bg-[var(--color-dorado)]/12 p-3 text-[var(--color-dorado)]"><MapPin size={18} /></div>
            <div>
              <div className="text-xs text-white/40">Oficina</div>
              <div className="text-sm font-medium text-white">Av. Amazonas, Quito, Ecuador</div>
            </div>
          </Tarjeta>
          <Tarjeta relleno="none" className="h-56 overflow-hidden">
            <iframe
              title="Ubicación AutoFortuna"
              className="h-full w-full grayscale invert-[0.9] contrast-[1.1]"
              src="https://maps.google.com/maps?q=Quito,Ecuador&t=&z=13&ie=UTF8&iwloc=&output=embed"
            />
          </Tarjeta>
        </div>

        <Tarjeta className="lg:col-span-3">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <CampoTexto
                label="Nombre" placeholder="Tu nombre" required
                value={nombre} onChange={(e) => setNombre(filtrarSoloLetras(e.target.value))}
                error={errores.nombre}
              />
              <CampoTexto
                label="Correo" type="email" placeholder="tu@correo.com" required
                value={correo} onChange={(e) => setCorreo(e.target.value)}
                error={errores.correo}
              />
            </div>
            <CampoTexto label="Asunto" placeholder="¿En qué podemos ayudarte?" required />
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-[var(--color-gris-claro)]">Mensaje</label>
              <textarea
                required
                rows={5}
                placeholder="Cuéntanos los detalles..."
                className="rounded-[var(--radius-af-sm)] bg-[var(--color-negro-soft)] border border-white/10 px-4 py-2.5 text-sm text-white placeholder:text-white/30 outline-none focus:border-[var(--color-dorado)] transition-colors resize-none"
              />
            </div>
            <Boton type="submit" icono={<Send size={16} />} className="self-start">Enviar mensaje</Boton>
          </form>
        </Tarjeta>
      </div>
    </div>
  );
}
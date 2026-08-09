// Íconos de marca personalizados (lucide-react no incluye logos de redes sociales).
// Cada componente acepta las mismas props básicas que un ícono de lucide (size, className).

interface PropiedadesIcono {
  size?: number;
  className?: string;
}

export function IconoFacebook({ size = 18, className }: PropiedadesIcono) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.51 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.44 2.91h-2.34V22c4.78-.76 8.44-4.92 8.44-9.94Z" />
    </svg>
  );
}

export function IconoInstagram({ size = 18, className }: PropiedadesIcono) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className={className} aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
      <circle cx="12" cy="12" r="4.3" />
      <circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IconoTikTok({ size = 18, className }: PropiedadesIcono) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M16.6 5.82c-.8-.87-1.28-2-1.28-3.32h-3.03v13.6c0 1.6-1.3 2.9-2.9 2.9a2.9 2.9 0 0 1 0-5.8c.28 0 .55.04.8.11V10.3a5.94 5.94 0 0 0-.8-.05 5.93 5.93 0 1 0 5.93 5.93V9.05a7.96 7.96 0 0 0 4.63 1.48V7.5c-1.24 0-2.38-.4-3.35-1.68Z" />
    </svg>
  );
}
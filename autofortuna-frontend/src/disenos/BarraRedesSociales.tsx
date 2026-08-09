import { REDES_SOCIALES } from '../constantes/redesSociales';
import { IconoFacebook, IconoInstagram, IconoTikTok } from '../componentes/ui/IconosRedes';

export function BarraRedesSociales() {
  return (
    <div className="fixed left-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-2.5 sm:flex">

      <a
        href={REDES_SOCIALES.instagram}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram de AutoFortuna"
        className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-negro-card)] text-white/70 border border-white/10 shadow-lg transition-all hover:scale-110 hover:bg-gradient-to-tr hover:from-[#f58529] hover:via-[#dd2a7b] hover:to-[#8134af] hover:text-white hover:border-transparent"
      >
        <IconoInstagram size={19} />
      </a>
      <a
        href={REDES_SOCIALES.tiktok}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="TikTok de AutoFortuna"
        className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-negro-card)] text-white/70 border border-white/10 shadow-lg transition-all hover:scale-110 hover:bg-black hover:text-[#25F4EE] hover:border-black"
      >
        <IconoTikTok size={19} />
      </a>

      <a
        href={REDES_SOCIALES.facebook}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Facebook de AutoFortuna"
        className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-negro-card)] text-white/70 border border-white/10 shadow-lg transition-all hover:scale-110 hover:bg-[#1877F2] hover:text-white hover:border-[#1877F2]"
      >
  <IconoFacebook size={19} />
</a>
      
        


    </div>
  );
}
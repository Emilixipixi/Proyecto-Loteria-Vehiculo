import { SeccionHero } from './secciones/SeccionHero';
import { SeccionComoFunciona } from './secciones/SeccionComoFunciona';
import { SeccionPremio } from './secciones/SeccionPremio';
import { SeccionCompra } from './secciones/SeccionCompra';
import { SeccionGanadoresPreview } from './secciones/SeccionGanadoresPreview';
import { SeccionTestimonios } from './secciones/SeccionTestimonios';
import { SeccionFaq } from './secciones/SeccionFaq';

export function PaginaInicio() {
  return (
    <>
      <SeccionHero />
      <SeccionComoFunciona />
      <SeccionPremio />
      <SeccionCompra />
      <SeccionGanadoresPreview />
      <SeccionTestimonios />
      <SeccionFaq />
    </>
  );
}

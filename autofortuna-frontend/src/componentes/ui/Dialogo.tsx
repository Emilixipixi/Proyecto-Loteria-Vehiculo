import { AlertTriangle } from 'lucide-react';
import { VentanaModal } from './VentanaModal';
import { Boton } from './Boton';

interface PropiedadesDialogo {
  abierto: boolean;
  alCerrar: () => void;
  alConfirmar: () => void;
  titulo: string;
  descripcion: string;
  etiquetaConfirmar?: string;
  peligro?: boolean;
}

export function Dialogo({ abierto, alCerrar, alConfirmar, titulo, descripcion, etiquetaConfirmar = 'Confirmar', peligro }: PropiedadesDialogo) {
  return (
    <VentanaModal abierto={abierto} alCerrar={alCerrar} size="sm">
      <div className="flex flex-col elementos-center text-center gap-3 py-2">
        {peligro && (
          <div className="rounded-full bg-[var(--color-rojo)]/15 p-3">
            <AlertTriangle size={22} className="text-[var(--color-rojo)]" />
          </div>
        )}
        <h4 className="font-display text-lg font-semibold text-white">{titulo}</h4>
        <p className="text-sm text-white/60">{descripcion}</p>
        <div className="mt-4 flex w-full gap-3">
          <Boton variante="secondary" anchoCompleto onClick={alCerrar}>Cancelar</Boton>
          <Boton variante={peligro ? 'peligro' : 'primary'} anchoCompleto onClick={alConfirmar}>{etiquetaConfirmar}</Boton>
        </div>
      </div>
    </VentanaModal>
  );
}

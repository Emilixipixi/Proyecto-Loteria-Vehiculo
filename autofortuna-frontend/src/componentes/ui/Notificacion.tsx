import { CheckCircle2, XCircle, Info, X } from 'lucide-react';
import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';

type TipoNotificacion = 'success' | 'error' | 'info';
interface ElementoNotificacion { id: number; type: TipoNotificacion; message: string; }

interface ValorContextoNotificaciones {
  mostrarNotificacion: (type: TipoNotificacion, message: string) => void;
}

const ContextoNotificaciones = createContext<ValorContextoNotificaciones | null>(null);

const iconos = { success: CheckCircle2, error: XCircle, info: Info };
const colors = {
  success: 'border-[var(--color-verde)]/40 text-[#5fbf65]',
  error: 'border-[var(--color-rojo)]/40 text-[#e57373]',
  info: 'border-[var(--color-azul)]/40 text-[#5b9ce6]',
};

export function ProveedorNotificaciones({ children }: { children: ReactNode }) {
  const [notificaciones, setNotificaciones] = useState<ElementoNotificacion[]>([]);

  const mostrarNotificacion = useCallback((type: TipoNotificacion, message: string) => {
    const id = Date.now();
    setNotificaciones((prev) => [...prev, { id, type, message }]);
    setTimeout(() => setNotificaciones((prev) => prev.filter((t) => t.id !== id)), 4000);
  }, []);

  return (
    <ContextoNotificaciones.Provider value={{ mostrarNotificacion }}>
      {children}
      {createPortal(
        <div className="fixed bottom-5 right-5 z-[100] flex flex-col gap-2.5">
          {notificaciones.map((t) => {
            const Icono = iconos[t.type];
            return (
              <div
                key={t.id}
                className={`flex elementos-center gap-2.5 rounded-[var(--radius-af-sm)] border bg-[var(--color-negro-card)] px-4 py-3 shadow-xl animate-fade-up min-w-[260px] ${colors[t.type]}`}
              >
                <Icono size={18} />
                <span className="text-sm text-white">{t.message}</span>
                <button onClick={() => setNotificaciones((prev) => prev.filter((x) => x.id !== t.id))} className="ml-auto text-white/40 hover:text-white">
                  <X size={14} />
                </button>
              </div>
            );
          })}
        </div>,
        document.body
      )}
    </ContextoNotificaciones.Provider>
  );
}

export function useNotificaciones() {
  const ctx = useContext(ContextoNotificaciones);
  if (!ctx) throw new Error('useNotificaciones debe usarse dentro de ProveedorNotificaciones');
  return ctx;
}

import { useState } from 'react';
import { CreditCard, Landmark } from 'lucide-react';
import { EncabezadoPagina } from '../../componentes/comunes/EncabezadoPagina';
import { BarraFiltros } from '../../componentes/comunes/BarraFiltros';
import { Tabla, type Columna } from '../../componentes/ui/Tabla';
import { Insignia } from '../../componentes/ui/Insignia';
import { pagosSimulados, usuariosSimulados } from '../../datos/datosSimulados';
import { formatearMoneda, formatearFecha } from '../../utilidades/formato';
import type { Pago } from '../../tipos';

const estadoTone = { aprobado: 'verde', pendiente: 'azul', rechazado: 'rojo' } as const;
const metodoLabel = { tarjeta_credito: 'Tarjeta Crédito', tarjeta_debito: 'Tarjeta Débito', deuna: 'deUna' };

function usuarioNombre(id: string) {
  const u = usuariosSimulados.find((x) => x.id === id);
  return u ? `${u.nombre} ${u.apellido}` : id;
}

export function PaginaPagosAdmin() {
  const [busqueda, setSearch] = useState('');
  const [metodo, setMetodo] = useState('');

  const filtrados = pagosSimulados.filter(
    (p) => usuarioNombre(p.usuarioId).toLowerCase().includes(busqueda.toLowerCase()) && (metodo ? p.metodo === metodo : true)
  );

  const columnas: Columna<Pago>[] = [
    { header: 'Usuario', renderizador: (p) => usuarioNombre(p.usuarioId) },
    { header: 'Método', renderizador: (p) => (
      <span className="flex elementos-center gap-1.5 text-sm">
        {p.metodo === 'deuna' ? <Landmark size={13} /> : <CreditCard size={13} />} {metodoLabel[p.metodo]}
      </span>
    )},
    { header: 'Valor', renderizador: (p) => <span className="font-mono-num">{formatearMoneda(p.valor)}</span> },
    { header: 'Fecha', renderizador: (p) => formatearFecha(p.fecha) },
    { header: 'Estado', renderizador: (p) => <Insignia tono={estadoTone[p.estado]}>{p.estado}</Insignia> },
  ];

  return (
    <div>
      <EncabezadoPagina titulo="Pagos" descripcion={`${filtrados.length} transacciones`} />
      <BarraFiltros
        busqueda={busqueda}
        alCambiarBusqueda={setSearch}
        filtros={[{ label: 'Método de pago', value: metodo, onChange: setMetodo, opciones: [
          { value: 'tarjeta_credito', label: 'Tarjeta Crédito' },
          { value: 'tarjeta_debito', label: 'Tarjeta Débito' },
          { value: 'deuna', label: 'deUna' },
        ]}]}
      />
      <Tabla columnas={columnas} data={filtrados} extractorClave={(p) => p.id} />
    </div>
  );
}

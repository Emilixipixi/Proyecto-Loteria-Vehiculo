export function formatearMoneda(value: number): string {
  return new Intl.NumberFormat('es-EC', { style: 'currency', currency: 'USD' }).format(value);
}

export function formatearFecha(dateStr: string): string {
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return dateStr;
  return new Intl.DateTimeFormat('es-EC', { day: '2-digit', month: 'short', year: 'numeric' }).format(date);
}

export function formatearNumero(value: number): string {
  return new Intl.NumberFormat('es-EC').format(value);
}

/** Calcula boletos a partir de un monto personalizado (múltiplos de $5). */
export function calcularBoletosPersonalizados(monto: number): { boletos: number; gratis: number; valido: boolean } {
  if (monto <= 0 || monto % 5 !== 0) {
    return { boletos: 0, gratis: 0, valido: false };
  }
  const boletos = monto / 5;
  const gratis = monto >= 100 ? Math.floor(monto / 100) * 5 : 0;
  return { boletos, gratis, valido: true };
}

export function calcularIva(subtotal: number, porcentaje = 0.15): number {
  return Math.round(subtotal * porcentaje * 100) / 100;
}

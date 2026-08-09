import * as XLSX from 'xlsx';
import type { ReporteVentaMensual, Pago, Boleto } from '../tipos';

/** Genera y descarga un Excel con el reporte de ventas mensuales. */
export function generarExcelReporte(datos: ReporteVentaMensual[], nombreArchivo = 'reporte-ventas-autofortuna') {
  const filas = datos.map((d) => ({
    Mes: d.mes,
    'Ventas ($)': d.ventas,
    'Boletos vendidos': d.boletos,
  }));

  const hoja = XLSX.utils.json_to_sheet(filas);
  hoja['!cols'] = [{ wch: 12 }, { wch: 14 }, { wch: 18 }];

  const libro = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(libro, hoja, 'Ventas mensuales');
  XLSX.writeFile(libro, `${nombreArchivo}.xlsx`);
}

/** Genera y descarga un Excel con el listado de pagos. */
export function generarExcelPagos(pagos: Pago[], nombreUsuario: (id: string) => string) {
  const filas = pagos.map((p) => ({
    Usuario: nombreUsuario(p.usuarioId),
    Método: p.metodo,
    Valor: p.valor,
    Fecha: p.fecha,
    Estado: p.estado,
  }));

  const hoja = XLSX.utils.json_to_sheet(filas);
  const libro = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(libro, hoja, 'Pagos');
  XLSX.writeFile(libro, 'pagos-autofortuna.xlsx');
}

/** Genera y descarga un Excel con el listado de boletos. */
export function generarExcelBoletos(boletos: Boleto[]) {
  const filas = boletos.map((b) => ({
    Número: b.numero,
    Sorteo: b.sorteoNombre,
    Fecha: b.fecha,
    Estado: b.estado,
  }));

  const hoja = XLSX.utils.json_to_sheet(filas);
  const libro = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(libro, hoja, 'Boletos');
  XLSX.writeFile(libro, 'boletos-autofortuna.xlsx');
}
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import type { Factura, Usuario } from '../tipos';
import { formatearMoneda, formatearFecha } from './formato';

/** Genera y descarga un PDF de factura con los datos reales del registro. */
export function generarPdfFactura(factura: Factura, usuario?: Usuario) {
  const doc = new jsPDF();

  doc.setFillColor(18, 18, 18);
  doc.rect(0, 0, 210, 32, 'F');
  doc.setTextColor(212, 175, 55);
  doc.setFontSize(20);
  doc.setFont('helvetica', 'bold');
  doc.text('AutoFortuna', 14, 20);
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text('Sorteo Nacional de Vehículos', 14, 27);

  doc.setTextColor(20, 20, 20);
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.text('Factura', 14, 46);

  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(`Número: ${factura.numero}`, 14, 55);
  doc.text(`Fecha: ${formatearFecha(factura.fecha)}`, 14, 61);
  doc.text(`Estado: ${factura.estado}`, 14, 67);

  if (usuario) {
    doc.text(`Cliente: ${usuario.nombre} ${usuario.apellido}`, 120, 55);
    doc.text(`Correo: ${usuario.correo}`, 120, 61);
    doc.text(`Ciudad: ${usuario.ciudad}, ${usuario.provincia}`, 120, 67);
  }

  const subtotal = factura.valor / 1.15;
  const iva = factura.valor - subtotal;

  autoTable(doc, {
    startY: 78,
    head: [['Descripción', 'Subtotal', 'IVA (15%)', 'Total']],
    body: [['Boletos de participación — AutoFortuna', formatearMoneda(subtotal), formatearMoneda(iva), formatearMoneda(factura.valor)]],
    headStyles: { fillColor: [18, 18, 18], textColor: [212, 175, 55] },
    styles: { fontSize: 10 },
  });

  doc.setFontSize(9);
  doc.setTextColor(120, 120, 120);
  doc.text('Documento generado automáticamente por AutoFortuna — no requiere firma.', 14, 285);

  doc.save(`${factura.numero}.pdf`);
}

/** Genera y descarga un PDF con el boleto electrónico. */
export function generarPdfBoleto(numero: string, sorteoNombre: string, fecha: string, estado: string) {
  const doc = new jsPDF();

  doc.setFillColor(18, 18, 18);
  doc.rect(0, 0, 210, 297, 'F');

  doc.setTextColor(212, 175, 55);
  doc.setFontSize(22);
  doc.setFont('helvetica', 'bold');
  doc.text('AutoFortuna', 105, 40, { align: 'center' });

  doc.setFontSize(12);
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'normal');
  doc.text('Boleto electrónico de participación', 105, 50, { align: 'center' });

  doc.setDrawColor(212, 175, 55);
  doc.setLineDashPattern([2, 2], 0);
  doc.line(20, 65, 190, 65);

  doc.setFontSize(28);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(212, 175, 55);
  doc.text(numero, 105, 90, { align: 'center' });

  doc.setLineDashPattern([2, 2], 0);
  doc.line(20, 105, 190, 105);

  doc.setFontSize(11);
  doc.setTextColor(230, 230, 230);
  doc.setFont('helvetica', 'normal');
  doc.text(`Sorteo: ${sorteoNombre}`, 105, 120, { align: 'center' });
  doc.text(`Fecha de compra: ${formatearFecha(fecha)}`, 105, 128, { align: 'center' });
  doc.text(`Estado: ${estado}`, 105, 136, { align: 'center' });

  doc.setFontSize(9);
  doc.setTextColor(150, 150, 150);
  doc.text('Este boleto es válido para el sorteo indicado y no es transferible.', 105, 160, { align: 'center' });

  doc.save(`boleto-${numero}.pdf`);
}

/** Genera y descarga un XML simple con los datos de la factura. */
export function generarXmlFactura(factura: Factura, usuario?: Usuario) {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<factura>
  <numero>${factura.numero}</numero>
  <fecha>${factura.fecha}</fecha>
  <valor>${factura.valor}</valor>
  <estado>${factura.estado}</estado>
  ${usuario ? `<cliente>
    <nombre>${usuario.nombre} ${usuario.apellido}</nombre>
    <correo>${usuario.correo}</correo>
    <ciudad>${usuario.ciudad}</ciudad>
    <provincia>${usuario.provincia}</provincia>
  </cliente>` : ''}
</factura>`;

  const blob = new Blob([xml], { type: 'application/xml' });
  const url = URL.createObjectURL(blob);
  const enlace = document.createElement('a');
  enlace.href = url;
  enlace.download = `${factura.numero}.xml`;
  enlace.click();
  URL.revokeObjectURL(url);
}
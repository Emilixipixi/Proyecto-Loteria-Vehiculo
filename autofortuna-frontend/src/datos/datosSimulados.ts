import type {
  Sorteo, PaqueteBoletos, Usuario, Boleto, Factura, Ganador,
  Testimonio, Pago, PreguntaFrecuente, ReporteVentaMensual,
} from '../tipos';
import { vehiculoPrincipal } from './vehiculosSimulados';

export const sorteoActivo: Sorteo = {
  id: 'sor-2026-01',
  nombre: 'Sorteo Nacional AutoFortuna Edición Enero 2026',
  vehiculo: vehiculoPrincipal,
  estado: 'activo',
  boletosTotales: 10000,
  boletosVendidos: 7342,
  precioBoleto: 5,
  fechaInicio: '2026-06-01',
  fechaSorteo: '2026-09-15T20:00:00',
};

export const paquetesBoletos: PaqueteBoletos[] = [
  { id: 'pkg-1', precio: 5, boletos: 1, boletosGratis: 0 },
  { id: 'pkg-2', precio: 10, boletos: 2, boletosGratis: 0 },
  { id: 'pkg-3', precio: 25, boletos: 5, boletosGratis: 0 },
  { id: 'pkg-4', precio: 50, boletos: 10, boletosGratis: 0, destacado: true, etiqueta: 'Más popular' },
  { id: 'pkg-5', precio: 75, boletos: 15, boletosGratis: 0 },
  { id: 'pkg-6', precio: 100, boletos: 20, boletosGratis: 5, etiqueta: '+5 boletos gratis' },
];

export const usuariosSimulados: Usuario[] = [
  { id: 'usr-1', nombre: 'Emilio', apellido: 'Morales', correo: 'emilio.morales@example.com', telefono: '0991234567', provincia: 'Pichincha', ciudad: 'Quito', direccion: 'Av. Amazonas N34-120', rol: 'usuario', estado: 'activo', plan: 'premium', fechaRegistro: '2026-01-14' },
  { id: 'usr-2', nombre: 'María', apellido: 'Vega', correo: 'maria.vega@example.com', telefono: '0987654321', provincia: 'Guayas', ciudad: 'Guayaquil', direccion: 'Cdla. Kennedy, Calle 4ta', rol: 'usuario', estado: 'activo', plan: 'gratuito', fechaRegistro: '2026-02-03' },
  { id: 'usr-3', nombre: 'Carlos', apellido: 'Suárez', correo: 'carlos.suarez@example.com', telefono: '0978451236', provincia: 'Azuay', ciudad: 'Cuenca', direccion: 'Av. Solano y 12 de Abril', rol: 'usuario', estado: 'bloqueado', plan: 'gratuito', fechaRegistro: '2026-03-20' },
  { id: 'usr-4', nombre: 'Ana', apellido: 'Torres', correo: 'ana.torres@example.com', telefono: '0965478123', provincia: 'Manabí', ciudad: 'Manta', direccion: 'Malecón Escénico', rol: 'usuario', estado: 'activo', plan: 'premium', fechaRegistro: '2026-04-11' },
  { id: 'usr-5', nombre: 'Diego', apellido: 'Paredes', correo: 'diego.paredes@example.com', telefono: '0954789632', provincia: 'Pichincha', ciudad: 'Quito', direccion: 'Sector La Carolina', rol: 'admin', estado: 'activo', plan: 'premium', fechaRegistro: '2025-11-02' },
];

export const boletosSimulados: Boleto[] = Array.from({ length: 12 }).map((_, i) => ({
  id: `bol-${i + 1}`,
  numero: `AF-${(100234 + i).toString()}`,
  usuarioId: 'usr-1',
  sorteoId: sorteoActivo.id,
  sorteoNombre: sorteoActivo.nombre,
  estado: i === 0 ? 'ganador' : i % 5 === 0 ? 'anulado' : 'activo',
  fecha: `2026-0${(i % 7) + 1}-${10 + i}`,
}));

export const facturasSimuladas: Factura[] = Array.from({ length: 8 }).map((_, i) => ({
  id: `fac-${i + 1}`,
  numero: `FAC-00${i + 1}-2026`,
  usuarioId: 'usr-1',
  fecha: `2026-0${(i % 7) + 1}-1${i}`,
  valor: [5, 10, 25, 50, 75, 100, 25, 10][i],
  estado: i === 3 ? 'pendiente' : i === 6 ? 'anulada' : 'pagada',
}));

export const pagosSimulados: Pago[] = Array.from({ length: 10 }).map((_, i) => ({
  id: `pag-${i + 1}`,
  usuarioId: usuariosSimulados[i % usuariosSimulados.length].id,
  metodo: (['tarjeta_credito', 'tarjeta_debito', 'deuna'] as const)[i % 3],
  estado: (['aprobado', 'pendiente', 'rechazado'] as const)[i % 3],
  valor: [5, 10, 25, 50, 75, 100][i % 6],
  fecha: `2026-0${(i % 7) + 1}-0${(i % 8) + 1}`,
}));

export const ganadoresSimulados: Ganador[] = [
  { id: 'gan-1', nombre: 'Patricia Sánchez', ciudad: 'Ambato', fecha: '2026-03-15', vehiculo: 'Kia Sportage 2025', fotoUrl: '/ganadores/1.jpg', testimonio: 'Jamás pensé que sería yo. Todo el proceso fue transparente y el equipo me acompañó hasta la entrega.' },
  { id: 'gan-2', nombre: 'Jorge Iza', ciudad: 'Loja', fecha: '2025-12-20', vehiculo: 'Chevrolet Onix 2024', fotoUrl: '/ganadores/2.jpg', testimonio: 'Compré 5 boletos por probar suerte y el sorteo en vivo fue súper claro. Recomendado al 100%.' },
  { id: 'gan-3', nombre: 'Lucía Ramírez', ciudad: 'Portoviejo', fecha: '2025-09-10', vehiculo: 'Mazda CX-30 2025', fotoUrl: '/ganadores/3.jpg', testimonio: 'La atención fue excelente desde la compra hasta la entrega de mi vehículo en la puerta de mi casa.' },
];

export const testimoniosSimulados: Testimonio[] = [
  { id: 'tes-1', nombre: 'Andrés Cevallos', comentario: 'Plataforma muy confiable, los boletos llegan al correo al instante.', calificacion: 5, fotoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200' },
  { id: 'tes-2', nombre: 'Gabriela Ponce', comentario: 'Me encantó ver el sorteo en vivo, todo muy transparente.', calificacion: 5, fotoUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200' },
  { id: 'tes-3', nombre: 'Fernando Salas', comentario: 'Buen soporte al cliente, resolvieron mis dudas rápido.', calificacion: 4, fotoUrl: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=200' },
];

export const preguntasFrecuentesSimuladas: PreguntaFrecuente[] = [
  { id: 'faq-1', pregunta: '¿Cómo funciona el sorteo?', respuesta: 'Cada boleto comprado participa automáticamente en el sorteo nacional transmitido en vivo, con selección aleatoria verificable ante notario.' },
  { id: 'faq-2', pregunta: '¿Cuándo recibo mis boletos?', respuesta: 'Recibes tus boletos electrónicos por correo de forma inmediata luego de confirmarse el pago.' },
  { id: 'faq-3', pregunta: '¿Qué pasa si gano?', respuesta: 'Nuestro equipo se contacta contigo el mismo día del sorteo para coordinar la entrega del vehículo y la documentación legal.' },
  { id: 'faq-4', pregunta: '¿Puedo comprar boletos por un monto personalizado?', respuesta: 'Sí, puedes ingresar cualquier monto múltiplo de $5 y el sistema calculará automáticamente tus boletos.' },
  { id: 'faq-5', pregunta: '¿Qué métodos de pago aceptan?', respuesta: 'Aceptamos tarjeta de crédito, tarjeta de débito y deUna Banco Pichincha.' },
];

export const reporteMensualSimulado: ReporteVentaMensual[] = [
  { mes: 'Feb', ventas: 4200, boletos: 840 },
  { mes: 'Mar', ventas: 5100, boletos: 1020 },
  { mes: 'Abr', ventas: 4800, boletos: 960 },
  { mes: 'May', ventas: 6300, boletos: 1260 },
  { mes: 'Jun', ventas: 7100, boletos: 1420 },
  { mes: 'Jul', ventas: 8450, boletos: 1690 },
  { mes: 'Ago', ventas: 6900, boletos: 1380 },
];

export const provinciasEcuador = [
  'Azuay', 'Bolívar', 'Cañar', 'Carchi', 'Chimborazo', 'Cotopaxi', 'El Oro',
  'Esmeraldas', 'Galápagos', 'Guayas', 'Imbabura', 'Loja', 'Los Ríos',
  'Manabí', 'Morona Santiago', 'Napo', 'Orellana', 'Pastaza', 'Pichincha',
  'Santa Elena', 'Santo Domingo', 'Sucumbíos', 'Tungurahua', 'Zamora Chinchipe',
];

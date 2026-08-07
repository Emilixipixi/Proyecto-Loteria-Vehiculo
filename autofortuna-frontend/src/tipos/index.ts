export type EstadoBoleto = 'activo' | 'ganador' | 'perdedor' | 'anulado';
export type EstadoFactura = 'pagada' | 'pendiente' | 'anulada';
export type EstadoSorteo = 'borrador' | 'publicado' | 'activo' | 'cerrado' | 'finalizado';
export type EstadoUsuario = 'activo' | 'bloqueado' | 'pendiente';
export type MetodoPago = 'tarjeta_credito' | 'tarjeta_debito' | 'deuna';
export type EstadoPago = 'aprobado' | 'pendiente' | 'rechazado';
export type PlanSuscripcion = 'gratuito' | 'premium';
export type RolUsuario = 'admin' | 'usuario';

export interface Usuario {
  id: string;
  nombre: string;
  apellido: string;
  correo: string;
  telefono: string;
  provincia: string;
  ciudad: string;
  direccion: string;
  rol: RolUsuario;
  estado: EstadoUsuario;
  plan: PlanSuscripcion;
  fechaRegistro: string;
  avatarUrl?: string;
}

export interface Vehiculo {
  id: string;
  marca: string;
  modelo: string;
  anio: number;
  color: string;
  valorComercial: number;
  descripcion: string;
  caracteristicas: string[];
  imagenes: string[];
}

export interface Sorteo {
  id: string;
  nombre: string;
  vehiculo: Vehiculo;
  estado: EstadoSorteo;
  boletosTotales: number;
  boletosVendidos: number;
  precioBoleto: number;
  fechaInicio: string;
  fechaSorteo: string;
}

export interface PaqueteBoletos {
  id: string;
  precio: number;
  boletos: number;
  boletosGratis: number;
  destacado?: boolean;
  etiqueta?: string;
}

export interface Boleto {
  id: string;
  numero: string;
  usuarioId: string;
  sorteoId: string;
  sorteoNombre: string;
  estado: EstadoBoleto;
  fecha: string;
}

export interface Factura {
  id: string;
  numero: string;
  usuarioId: string;
  fecha: string;
  valor: number;
  estado: EstadoFactura;
}

export interface Ganador {
  id: string;
  nombre: string;
  ciudad: string;
  fecha: string;
  vehiculo: string;
  fotoUrl: string;
  testimonio: string;
}

export interface Testimonio {
  id: string;
  nombre: string;
  comentario: string;
  calificacion: number;
  fotoUrl: string;
  videoUrl?: string;
}

export interface Pago {
  id: string;
  usuarioId: string;
  metodo: MetodoPago;
  estado: EstadoPago;
  valor: number;
  fecha: string;
}

export interface PreguntaFrecuente {
  id: string;
  pregunta: string;
  respuesta: string;
}

export interface ReporteVentaMensual {
  mes: string;
  ventas: number;
  boletos: number;
}

export interface FiltrosAdmin {
  fechaDesde?: string;
  fechaHasta?: string;
  usuario?: string;
  provincia?: string;
  estado?: string;
  metodoPago?: string;
  premio?: string;
  sorteo?: string;
}

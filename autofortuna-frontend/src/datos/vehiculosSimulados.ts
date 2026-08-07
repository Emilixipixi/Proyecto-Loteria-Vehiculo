import type { Vehiculo } from '../tipos';

export const vehiculoPrincipal: Vehiculo = {
  id: 'veh-001',
  marca: 'Toyota',
  modelo: 'Corolla Cross Hybrid',
  anio: 2026,
  color: 'Blanco Perlado',
  valorComercial: 38500,
  descripcion:
    'SUV híbrida de última generación, equipada con tecnología de asistencia al conductor, motor eficiente y diseño premium. Cero kilómetros, entrega inmediata a nivel nacional.',
  caracteristicas: [
    'Motor Híbrido 1.8L',
    'Tracción AWD',
    'Pantalla táctil 10.5"',
    'Cámara 360°',
    'Techo panorámico',
    'Garantía de fábrica 5 años',
  ],
 imagenes: [
    '/toyota/1.jpg',
    '/toyota/2.jpg',
    '/toyota/3.jpg',
    '/toyota/4.jpg',
  ],
};

export const vehiculosGanadores: { vehiculo: string; imagenUrl: string }[] = [
  { vehiculo: 'Kia Sportage 2025', imagenUrl: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=800' },
  { vehiculo: 'Chevrolet Onix 2024', imagenUrl: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=800' },
  { vehiculo: 'Mazda CX-30 2025', imagenUrl: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800' },
];

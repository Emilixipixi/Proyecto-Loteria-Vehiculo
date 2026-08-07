# AutoFortuna — Frontend

Plataforma de sorteo nacional de vehículos mediante venta de boletos electrónicos.
Frontend completo en React + TypeScript + Vite, listo para integrarse con un backend en Java Spring Boot.

Todo el código (componentes, props, funciones, archivos y carpetas) está nombrado en español,
salvo los atributos nativos de HTML/DOM y las props de librerías externas (React Router, lucide-react,
recharts), que deben mantenerse en inglés porque forman parte del estándar del navegador y de esas
librerías (por ejemplo: `className`, `onClick`, `value`, `placeholder`, `size` en íconos, etc.).

## Instalación

```bash
npm install
npm run dev
```

## Build de producción

```bash
npm run build
npm run preview
```

## Conexión al backend

El cliente HTTP ya está preparado en `src/servicios/clienteApi.ts`.
Define la variable de entorno `VITE_API_BASE_URL` apuntando a tu API Spring Boot (por defecto `http://localhost:8080/api`).

## Estructura de carpetas

```
src/
  componentes/
    ui/          Botones, tarjetas, tablas, modales, etc.
    diseno/      BarraNavegacion, PiePagina, BarraLateral
    comunes/     EncabezadoPagina, TarjetaEstadistica, BarraFiltros
  disenos/       DisenoPublico, DisenoCuenta, DisenoAdmin
  paginas/
    publicas/    Inicio, Ganadores, Contacto, Checkout
    autenticacion/  Login, Registro, Recuperar contraseña
    cuenta/      Panel de usuario (privado)
    administracion/ Panel de administrador
  ganchos/       useCuentaRegresiva
  servicios/     clienteApi (listo para Spring Boot)
  tipos/         Interfaces TypeScript
  utilidades/    formatearMoneda, formatearFecha, etc.
  constantes/    RUTAS
  datos/         datosSimulados, vehiculosSimulados
  estilos/       index.css (tokens de diseño)
```

## Rutas principales

- `/` — Landing (hero, cómo funciona, premio, compra, ganadores, testimonios, FAQ)
- `/ganadores`, `/contacto`, `/checkout`
- `/login`, `/registro`, `/recuperar-password`
- `/cuenta/*` — Área privada del usuario
- `/admin/*` — Panel administrativo

## Cuentas de prueba (login simulado)

- Administrador: `diego.paredes@example.com`
- Usuario: `emilio.morales@example.com`
- Cualquier contraseña funciona (no hay autenticación real todavía).

## Notas

- Toda la data es simulada (`src/datos/datosSimulados.ts`, `src/datos/vehiculosSimulados.ts`).
- No hay autenticación, pagos ni integraciones reales (SRI, deUna). Todo queda preparado para conectarse a futuro.

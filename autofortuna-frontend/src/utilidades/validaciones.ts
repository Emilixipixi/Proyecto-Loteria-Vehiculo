// Utilidades de validación reutilizables para formularios de todo el sitio.

const REGEX_SOLO_LETRAS = /^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s]*$/;
const REGEX_SOLO_NUMEROS = /^[0-9]*$/;
const REGEX_CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const REGEX_TELEFONO = /^[0-9+\s-]*$/;

/** Elimina cualquier carácter que no sea letra o espacio (permite tildes y ñ). */
export function filtrarSoloLetras(valor: string): string {
  return valor.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s]/g, '');
}

/** Elimina cualquier carácter que no sea un dígito. */
export function filtrarSoloNumeros(valor: string): string {
  return valor.replace(/[^0-9]/g, '');
}

/** Elimina cualquier carácter que no sea válido en un número telefónico. */
export function filtrarTelefono(valor: string): string {
  return valor.replace(/[^0-9+\s-]/g, '');
}

/** Da formato al número de tarjeta en grupos de 4 dígitos, máximo 16 dígitos. */
export function formatearNumeroTarjeta(valor: string): string {
  const soloDigitos = filtrarSoloNumeros(valor).slice(0, 16);
  return soloDigitos.replace(/(.{4})(?=.)/g, '$1 ');
}

/** Valida que el texto contenga únicamente letras y espacios, y no esté vacío. */
export function esNombreValido(valor: string): boolean {
  return valor.trim().length > 0 && REGEX_SOLO_LETRAS.test(valor);
}

/** Valida que el texto contenga únicamente dígitos. */
export function esSoloNumeros(valor: string): boolean {
  return REGEX_SOLO_NUMEROS.test(valor);
}

/** Valida formato de correo electrónico (requiere "@" y un dominio con punto). */
export function esCorreoValido(valor: string): boolean {
  return REGEX_CORREO.test(valor.trim());
}

/** Valida que el número de tarjeta tenga entre 13 y 16 dígitos. */
export function esNumeroTarjetaValido(valor: string): boolean {
  const soloDigitos = filtrarSoloNumeros(valor);
  return soloDigitos.length >= 13 && soloDigitos.length <= 16;
}

/** Valida vencimiento de tarjeta en formato MM/AA. */
export function esVencimientoValido(valor: string): boolean {
  const match = /^(\d{2})\/(\d{2})$/.exec(valor.trim());
  if (!match) return false;
  const mes = Number(match[1]);
  return mes >= 1 && mes <= 12;
}

/** Valida CVV de 3 o 4 dígitos. */
export function esCvvValido(valor: string): boolean {
  return /^[0-9]{3,4}$/.test(valor.trim());
}

/** Valida un número de teléfono ecuatoriano simple (7 a 10 dígitos). */
export function esTelefonoValido(valor: string): boolean {
  const soloDigitos = filtrarSoloNumeros(valor);
  return soloDigitos.length >= 7 && soloDigitos.length <= 10;
}

export { REGEX_SOLO_LETRAS, REGEX_SOLO_NUMEROS, REGEX_CORREO, REGEX_TELEFONO };
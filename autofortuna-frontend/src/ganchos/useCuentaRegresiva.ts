import { useEffect, useState } from 'react';

interface CuentaRegresiva {
  dias: number;
  horas: number;
  minutos: number;
  segundos: number;
  finalizado: boolean;
}

export function useCuentaRegresiva(targetDate: string): CuentaRegresiva {
  const [countdown, setCountdown] = useState<CuentaRegresiva>(() => calcular(targetDate));

  useEffect(() => {
    const interval = setInterval(() => setCountdown(calcular(targetDate)), 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  return countdown;
}

function calcular(targetDate: string): CuentaRegresiva {
  const diff = new Date(targetDate).getTime() - Date.now();
  if (diff <= 0) return { dias: 0, horas: 0, minutos: 0, segundos: 0, finalizado: true };

  return {
    dias: Math.floor(diff / (1000 * 60 * 60 * 24)),
    horas: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutos: Math.floor((diff / (1000 * 60)) % 60),
    segundos: Math.floor((diff / 1000) % 60),
    finalizado: false,
  };
}

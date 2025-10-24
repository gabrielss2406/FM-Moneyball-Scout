import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function parseCurrency(value: string | number): number {
  console.log('Parsing currency value:', value);
  if (typeof value === 'number') {
    return value;
  }
  if (typeof value !== 'string' || !value) {
    return 0;
  }

  // Para intervalos, usar o valor mais alto
  if (value.includes(' - ')) {
    const parts = value.split(' - ');
    const value1 = parseCurrency(parts[0]);
    const value2 = parseCurrency(parts[1]);
    return Math.max(value1, value2);
  }

  const hasM = value.includes('M'); // Milhões (maiúsculo)
  const hasm = value.includes('m'); // Milhares (minúsculo)
  const hasK = value.includes('k') || value.includes('K'); // Milhares

  // Remove pontos (separador de milhar) e depois caracteres não numéricos (exceto vírgula)
  let numericString = value.replace(/\./g, '').replace(/[^0-9,]/g, '');
  
  // Substitui vírgula por ponto para o parseFloat
  numericString = numericString.replace(',', '.');

  let numericValue = parseFloat(numericString);

  if (isNaN(numericValue)) {
    return 0;
  }

  if (hasM) {
    numericValue *= 1_000_000; // Milhões
  } else if (hasm || hasK) {
    numericValue *= 1_000; // Milhares
  }

  return numericValue;
}

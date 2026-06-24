/**
 * Formatea un precio en COP con separador de miles (punto).
 * Ejemplo: formatPrice(9500) → "$9.500 COP/mes"
 */
export function formatPrice(price: number): string {
  const formatted = price.toLocaleString('es-CO', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
  return `$${formatted} COP/mes`;
}

/**
 * Genera un Quote ID con formato SB-AVENTURA-XXXXX
 * donde XXXXX son exactamente 5 dígitos numéricos aleatorios.
 */
export function generateQuoteId(): string {
  const digits = Math.floor(Math.random() * 100000)
    .toString()
    .padStart(5, '0');
  return `SB-AVENTURA-${digits}`;
}

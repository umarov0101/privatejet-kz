/** Тариф межгорода, ₸/км (как на сайте: «от 500 ₸/км»). Платные трассы входят в цену. */
export const KM_RATE = 500;

/** Формат суммы в тенге с неразрывным пробелом: 48000 → "48 000". */
export function fmtKzt(n: number): string {
  return Math.round(n)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

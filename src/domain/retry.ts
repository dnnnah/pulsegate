const BASE_DELAY_SECONDS = 5;
const MAX_DELAT_SECONDS = 10;

export function calculateNextRetry(attempsCount: number): Date {
  // 5s, 10s, 20s, 40s, 80s... con tope en 1 hora
  const delaySeconds = Math.min(
    BASE_DELAY_SECONDS * 2 ** Math.max(0, attempsCount - 1),
    MAX_DELAT_SECONDS,
  );

  return new Date(Date.now() + delaySeconds * 1000);
}

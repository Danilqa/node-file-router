const THOUSAND = 1_000;
const MILLION = 1_000_000;

// Rounds down, so the label never claims more than the real count: 91630 → "91K+".
export function formatDownloads(total: number): string {
  if (total >= MILLION) {
    return `${Math.floor(total / (MILLION / 10)) / 10}M+`;
  }

  if (total >= THOUSAND) {
    return `${Math.floor(total / THOUSAND)}K+`;
  }

  return `${total}`;
}

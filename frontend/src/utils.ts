export function setText(id: string, value: string | number): void {
  const el = document.getElementById(id);
  if (el) el.textContent = String(value);
}

export function formatNumber(n: number | undefined | null): string {
  if (n === undefined || n === null) return '—';
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export function formatDate(str: string): string {
  if (!str) return '—';
  return new Date(str).toLocaleDateString('id-ID', {
    day: '2-digit', month: 'short', year: 'numeric'
  });
}

export function genderLabel(g: string): string {
  return g === 'M' ? 'Laki-laki' : 'Perempuan';
}

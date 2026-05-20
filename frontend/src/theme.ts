function applyTheme(theme: string): void {
  document.documentElement.setAttribute('data-theme', theme === 'dark' ? 'dark' : '');
}

function updateButton(theme: string): void {
  const btn = document.querySelector<HTMLButtonElement>('.theme-toggle');
  if (btn) btn.textContent = theme === 'dark' ? 'Mode Terang' : 'Mode Gelap';
}

export function toggleTheme(): void {
  const current = document.documentElement.getAttribute('data-theme') ?? '';
  const next    = current === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  updateButton(next);
  localStorage.setItem('theme', next);
}

// Apply saved theme immediately on script load
const saved = localStorage.getItem('theme') ?? 'light';
applyTheme(saved);
document.addEventListener('DOMContentLoaded', () => updateButton(saved));

// Expose to window for inline onclick attributes in HTML
(window as unknown as Record<string, unknown>).toggleTheme = toggleTheme;

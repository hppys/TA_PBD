import '../theme';
import '../../style.css';
import { api } from '../api';
import { setText, formatDate, genderLabel } from '../utils';
import type { Employee } from '../types';

function renderRow(e: Employee): string {
  return `
    <tr>
      <td class="td-id">${e.emp_no}</td>
      <td>${e.first_name}</td>
      <td class="td-bold">${e.last_name}</td>
      <td>${genderLabel(e.gender)}</td>
      <td>${formatDate(e.hire_date)}</td>
    </tr>`;
}

async function doSearch(): Promise<void> {
  const input = document.getElementById('search-input') as HTMLInputElement | null;
  const tbody = document.getElementById('search-tbody');
  if (!tbody) return;

  const q = input?.value.trim() ?? '';
  if (!q) {
    tbody.innerHTML = '<tr><td colspan="5" class="empty-state">Masukkan nama belakang untuk mulai pencarian.</td></tr>';
    setText('search-time', 'Belum ada pencarian.');
    return;
  }

  tbody.innerHTML = '<tr><td colspan="5" class="empty-state">Mencari...</td></tr>';

  try {
    const data = await api.search(q);
    tbody.innerHTML = data.data.length
      ? data.data.map(renderRow).join('')
      : `<tr><td colspan="5" class="empty-state">Tidak ditemukan karyawan dengan nama belakang "${q}".</td></tr>`;

    setText('search-time',
      `Query selesai dalam ${data.queryTime} ms — ditemukan ${data.data.length} karyawan dengan nama belakang "${q}"`);
  } catch (err) {
    tbody.innerHTML = '<tr><td colspan="5" class="empty-state">Gagal melakukan pencarian.</td></tr>';
    console.error('doSearch:', err);
  }
}

function clearSearch(): void {
  const input = document.getElementById('search-input') as HTMLInputElement | null;
  const tbody = document.getElementById('search-tbody');
  if (input) input.value = '';
  if (tbody) tbody.innerHTML = '<tr><td colspan="5" class="empty-state">Masukkan nama belakang untuk mulai pencarian.</td></tr>';
  setText('search-time', 'Belum ada pencarian.');
}

document.addEventListener('DOMContentLoaded', () => {
  const input = document.getElementById('search-input');
  input?.addEventListener('keydown', (e: Event) => {
    if ((e as KeyboardEvent).key === 'Enter') doSearch();
  });
});

(window as unknown as Record<string, unknown>).doSearch    = doSearch;
(window as unknown as Record<string, unknown>).clearSearch = clearSearch;

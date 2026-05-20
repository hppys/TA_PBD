import '../theme';
import '../../style.css';
import { api } from '../api';
import { setText, formatNumber, formatDate, genderLabel } from '../utils';
import type { Employee } from '../types';

let currentPage = 1;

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

async function loadEmployees(page: number): Promise<void> {
  currentPage = page;
  const tbody = document.getElementById('employee-tbody');
  if (!tbody) return;
  tbody.innerHTML = '<tr><td colspan="5" class="empty-state">Memuat...</td></tr>';

  try {
    const data = await api.employees(page);
    tbody.innerHTML = data.data.map(renderRow).join('');

    setText('page-info', `Halaman ${data.page} dari ${formatNumber(data.totalPages)}`);
    setText('emp-time',  `Query selesai dalam ${data.queryTime} ms — menampilkan ${data.data.length} baris`);

    const prev = document.getElementById('btn-prev') as HTMLButtonElement | null;
    const next = document.getElementById('btn-next') as HTMLButtonElement | null;
    if (prev) prev.disabled = data.page === 1;
    if (next) next.disabled = data.page === data.totalPages;
  } catch (err) {
    tbody.innerHTML = '<tr><td colspan="5" class="empty-state">Gagal memuat data.</td></tr>';
    console.error('loadEmployees:', err);
  }
}

function changePage(dir: number): void {
  loadEmployees(currentPage + dir);
}

document.addEventListener('DOMContentLoaded', () => loadEmployees(1));

// Expose for HTML onclick
(window as unknown as Record<string, unknown>).changePage = changePage;

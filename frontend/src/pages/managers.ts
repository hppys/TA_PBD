import '../theme';
import '../../style.css';
import { api } from '../api';
import { setText, formatDate } from '../utils';
import type { Manager } from '../types';

let managerData: Manager[] = [];

function renderRow(m: Manager): string {
  const active  = m.to_date === '9999-01-01';
  const toLabel = active ? 'Sekarang' : formatDate(m.to_date);
  const badge   = active
    ? '<span class="status-badge status-active">Aktif</span>'
    : '<span class="status-badge status-ended">Selesai</span>';
  return `
    <tr>
      <td class="td-id">${m.emp_no}</td>
      <td class="td-bold">${m.first_name} ${m.last_name}</td>
      <td>${m.dept_name}</td>
      <td>${formatDate(m.from_date)}</td>
      <td>${toLabel}</td>
      <td>${badge}</td>
    </tr>`;
}

async function loadManagers(): Promise<void> {
  const tbody = document.getElementById('manager-tbody');
  if (!tbody) return;
  try {
    const data  = await api.managers();
    managerData = data.data;
    tbody.innerHTML = data.data.map(renderRow).join('');
    setText('manager-time',
      `View dieksekusi dalam ${data.queryTime} ms — ${data.data.length} rekord manajer`);
  } catch (err) {
    tbody.innerHTML = '<tr><td colspan="6" class="empty-state">Gagal memuat data.</td></tr>';
    console.error('loadManagers:', err);
  }
}

function exportCSV(): void {
  if (!managerData.length) return;
  const header = ['ID Manajer','Nama Depan','Nama Belakang','Departemen','Mulai Jabatan','Akhir Jabatan'];
  const rows   = managerData.map(m => [
    m.emp_no, m.first_name, m.last_name, m.dept_name, m.from_date,
    m.to_date === '9999-01-01' ? 'Sekarang' : m.to_date
  ]);
  const csv  = [header, ...rows].map(r => r.join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url  = URL.createObjectURL(blob);
  const a    = Object.assign(document.createElement('a'), {
    href: url, download: 'laporan_manajer.csv'
  });
  a.click();
  URL.revokeObjectURL(url);
}

document.addEventListener('DOMContentLoaded', loadManagers);

(window as unknown as Record<string, unknown>).exportCSV = exportCSV;

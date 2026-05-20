import '../theme';
import '../../style.css';
import { api } from '../api';
import { setText, formatNumber } from '../utils';

async function loadStats(): Promise<void> {
  try {
    const data = await api.stats();
    setText('stat-employees',   formatNumber(data.totalEmployees));
    setText('stat-departments', formatNumber(data.totalDepartments));
    setText('stat-managers',    formatNumber(data.totalManagers));
    setText('stat-time',        `${data.queryTime} ms`);
  } catch (err) {
    setText('stat-employees', 'Error');
    console.error('loadStats:', err);
  }
}

async function loadDeptChart(): Promise<void> {
  const wrap = document.getElementById('dept-chart');
  if (!wrap) return;
  try {
    const data = await api.deptStats();
    const max  = data.data[0]?.total ?? 1;

    wrap.innerHTML = data.data.map(row => {
      const pct = Math.round((row.total / max) * 100);
      return `
        <div class="chart-row">
          <div class="chart-label">${row.dept_name}</div>
          <div class="chart-track">
            <div class="chart-fill" style="width:${pct}%"></div>
          </div>
          <div class="chart-val">${formatNumber(row.total)}</div>
        </div>`;
    }).join('');

    setText('dept-time', `Query selesai dalam ${data.queryTime} ms`);
  } catch (err) {
    setText('dept-time', 'Gagal memuat data departemen.');
    console.error('loadDeptChart:', err);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  Promise.all([loadStats(), loadDeptChart()]);
});

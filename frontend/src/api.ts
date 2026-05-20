import type { StatsData, EmployeesData, ManagersData, DeptStatsData, SearchData } from './types';

const BASE = '/api';

async function get<T>(path: string): Promise<T> {
  const res = await fetch(BASE + path);
  if (!res.ok) throw new Error(`HTTP error ${res.status}`);
  return res.json() as Promise<T>;
}

export const api = {
  stats:     ()             => get<StatsData>('/stats'),
  employees: (page: number) => get<EmployeesData>(`/employees?page=${page}`),
  managers:  ()             => get<ManagersData>('/managers'),
  deptStats: ()             => get<DeptStatsData>('/dept-stats'),
  search:    (q: string)    => get<SearchData>(`/search?q=${encodeURIComponent(q)}`),
};

export interface StatsData {
  totalEmployees:   number;
  totalDepartments: number;
  totalManagers:    number;
  queryTime:        number;
}

export interface Employee {
  emp_no:     number;
  first_name: string;
  last_name:  string;
  gender:     'M' | 'F';
  hire_date:  string;
}

export interface EmployeesData {
  data:       Employee[];
  page:       number;
  totalPages: number;
  queryTime:  number;
}

export interface Manager {
  emp_no:     number;
  first_name: string;
  last_name:  string;
  dept_name:  string;
  from_date:  string;
  to_date:    string;
}

export interface ManagersData {
  data:      Manager[];
  queryTime: number;
}

export interface DeptStat {
  dept_name: string;
  total:     number;
}

export interface DeptStatsData {
  data:      DeptStat[];
  queryTime: number;
}

export interface SearchData {
  data:      Employee[];
  queryTime: number;
}

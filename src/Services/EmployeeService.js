const STORAGE_KEY = 'employa-employees';

const seedEmployees = [
  { id: '1', name: 'Olivia Martin', email: 'olivia.martin@example.com', role: 'Product Designer', department: 'Design', status: 'Active', phone: '(555) 101-2010', location: 'New York, NY', startDate: '2023-01-16' },
  { id: '2', name: 'Jackson Lee', email: 'jackson.lee@example.com', role: 'Frontend Developer', department: 'Engineering', status: 'Active', phone: '(555) 102-2020', location: 'Austin, TX', startDate: '2022-08-08' },
  { id: '3', name: 'Sophia Williams', email: 'sophia.williams@example.com', role: 'Marketing Manager', department: 'Marketing', status: 'Active', phone: '(555) 103-2030', location: 'Chicago, IL', startDate: '2021-11-22' },
  { id: '4', name: 'Noah Brown', email: 'noah.brown@example.com', role: 'Backend Developer', department: 'Engineering', status: 'Inactive', phone: '(555) 104-2040', location: 'Seattle, WA', startDate: '2020-06-14' },
  { id: '5', name: 'Emma Davis', email: 'emma.davis@example.com', role: 'People Specialist', department: 'Human Resources', status: 'Active', phone: '(555) 105-2050', location: 'Boston, MA', startDate: '2023-04-03' },
  { id: '6', name: 'Liam Wilson', email: 'liam.wilson@example.com', role: 'Sales Lead', department: 'Sales', status: 'Active', phone: '(555) 106-2060', location: 'Denver, CO', startDate: '2022-02-20' },
];

function read() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : seedEmployees;
  } catch {
    return seedEmployees;
  }
}

function write(employees) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(employees));
}

export const EmployeeService = {
  getAll() {
    return read();
  },
  getById(id) {
    return read().find((employee) => employee.id === id);
  },
  create(employee) {
    const employees = read();
    const created = { ...employee, id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) };
    write([created, ...employees]);
    return created;
  },
  update(id, changes) {
    const employees = read();
    const updated = employees.map((employee) => employee.id === id ? { ...employee, ...changes } : employee);
    write(updated);
    return updated.find((employee) => employee.id === id);
  },
  remove(id) {
    write(read().filter((employee) => employee.id !== id));
  },
};
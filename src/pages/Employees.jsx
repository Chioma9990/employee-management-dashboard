import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useEmployees } from '../hooks/useEmployees';

function Employees() {
  const { employees, deleteEmployee } = useEmployees();
  const [query, setQuery] = useState('');
  const [department, setDepartment] = useState('All');

  const departments = useMemo(() => ['All', ...new Set(employees.map((employee) => employee.department))], [employees]);
  const filtered = useMemo(() => employees.filter((employee) => {
    const matchesQuery = `${employee.name} ${employee.email} ${employee.role}`.toLowerCase().includes(query.toLowerCase());
    return matchesQuery && (department === 'All' || employee.department === department);
  }), [employees, query, department]);

  const remove = (employee) => {
    if (window.confirm(`Remove ${employee.name}?`)) deleteEmployee(employee.id);
  };

  return (
    <main className="main-content">
      <div className="page-toolbar">
        <div>
          <p className="eyebrow">PEOPLE DIRECTORY</p>
          <h2>Team members</h2>
          <p>{employees.length} employees across {departments.length - 1} departments</p>
        </div>
        <Link className="btn-primary" to="/employees/add">+ Add Employee</Link>
      </div>

      <section className="panel">
        <div className="table-tools">
          <label className="search-box">
            <span aria-hidden="true">⌕</span>
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search employees..." aria-label="Search employees" />
          </label>
          <select value={department} onChange={(event) => setDepartment(event.target.value)} aria-label="Filter by department">
            {departments.map((item) => <option key={item}>{item}</option>)}
          </select>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr><th>Employee</th><th>Email</th><th>Role</th><th>Department</th><th>Status</th><th><span className="sr-only">Actions</span></th></tr>
            </thead>
            <tbody>
              {filtered.map((employee) => (
                <tr key={employee.id}>
                  <td>
                    <Link className="employee-cell" to={`/employees/${employee.id}`}>
                      <span className="initial-avatar">{employee.name.split(' ').map((part) => part[0]).join('').slice(0, 2)}</span>
                      <strong>{employee.name}</strong>
                    </Link>
                  </td>
                  <td className="employee-email">{employee.email}</td>
                  <td>{employee.role}</td>
                  <td><span className="department-pill">{employee.department}</span></td>
                  <td><span className={`status ${employee.status.toLowerCase()}`}>{employee.status}</span></td>
                  <td>
                    <div className="row-actions">
                      <Link className="text-button" to={`/employees/edit/${employee.id}`}>Edit</Link>
                      <button className="text-button danger" type="button" onClick={() => remove(employee)}>Remove</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && <div className="empty-state"><strong>No employees found</strong><p>Try changing your search or department filter.</p></div>}
        </div>
      </section>
    </main>
  );
}

export default Employees;
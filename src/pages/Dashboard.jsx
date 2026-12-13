import { Link } from 'react-router-dom';
import { useEmployees } from '../hooks/useEmployees';

function Dashboard() {
  const { employees } = useEmployees();
  const active = employees.filter((employee) => employee.status === 'Active').length;
  const departments = new Set(employees.map((employee) => employee.department)).size;
  const recentEmployees = employees.slice(0, 5);

  return (
    <main className="main-content">
      <div className="page-toolbar">
        <div>
          <p className="eyebrow">PEOPLE OVERVIEW</p>
          <h2>Dashboard</h2>
          <p>Welcome back! Here's what's happening with your employees today.</p>
        </div>
        <Link className="btn-primary" to="/employees/add">+ Add Employee</Link>
      </div>

      <section className="stats-grid" aria-label="Employee statistics">
        <article className="stat-card"><span className="stat-icon purple">♟</span><div><p>Total Employees</p><strong>{employees.length}</strong></div></article>
        <article className="stat-card"><span className="stat-icon green">✓</span><div><p>Active Employees</p><strong>{active}</strong></div></article>
        <article className="stat-card"><span className="stat-icon amber">−</span><div><p>Inactive Employees</p><strong>{employees.length - active}</strong></div></article>
        <article className="stat-card"><span className="stat-icon blue">▦</span><div><p>Departments</p><strong>{departments}</strong></div></article>
      </section>

      <section className="panel">
        <div className="panel-heading">
          <div><h3>Recently Added Employees</h3><p>A quick overview of your newest employees.</p></div>
          <Link to="/employees">View All Employees <span aria-hidden="true">→</span></Link>
        </div>
        <div className="recent-table">
          <table>
            <thead>
              <tr><th>Full Name</th><th>Department</th><th>Position</th><th>Status</th><th>Employment Date</th></tr>
            </thead>
            <tbody>
              {recentEmployees.map((employee) => (
                <tr key={employee.id}>
                  <td><Link className="employee-cell" to={`/employees/${employee.id}`}><span className="initial-avatar">{employee.name.split(' ').map((part) => part[0]).join('').slice(0, 2)}</span><strong>{employee.name}</strong></Link></td>
                  <td>{employee.department}</td>
                  <td>{employee.role}</td>
                  <td><span className={`status ${employee.status.toLowerCase()}`}>{employee.status}</span></td>
                  <td>{employee.startDate ? new Date(`${employee.startDate}T00:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}

export default Dashboard;
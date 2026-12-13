import { Link, useParams } from 'react-router-dom';
import { EmployeeService } from '../Services/EmployeeService';

function EmployeeDetails() {
  const { id } = useParams();
  const employee = EmployeeService.getById(id);

  if (!employee) {
    return (
      <main className="main-content">
        <div className="empty-state"><strong>Employee not found</strong><Link className="text-button" to="/employees">Back to employees</Link></div>
      </main>
    );
  }

  const initials = employee.name.split(' ').map((part) => part[0]).join('').slice(0, 2);

  return (
    <main className="main-content">
      <Link className="back-link" to="/employees">← Back to employees</Link>
      <section className="profile-panel">
        <div className="profile-banner"></div>
        <div className="profile-heading">
          <span className="profile-avatar">{initials}</span>
          <div><h2>{employee.name}</h2><p>{employee.role}</p></div>
          <Link className="btn-primary" to={`/employees/edit/${employee.id}`}>Edit Employee</Link>
        </div>
        <div className="profile-details">
          <div>
            <span>Email</span><strong>{employee.email}</strong>
          </div>
          <div>
            <span>Phone</span><strong>{employee.phone || 'Not provided'}</strong>
            </div>
          <div><span>Department</span><strong>{employee.department}</strong></div>
          <div><span>Location</span><strong>{employee.location || 'Not provided'}</strong></div>
          <div><span>Start date</span><strong>{employee.startDate ? new Date(`${employee.startDate}T00:00:00`).toLocaleDateString() : 'Not provided'}</strong></div>
          <div><span>Status</span><strong className={`status ${employee.status.toLowerCase()}`}>{employee.status}</strong></div>
        </div>
      </section>
    </main>
  );
}

export default EmployeeDetails;
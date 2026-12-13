import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { EmployeeService } from '../Services/EmployeeService';

const blankEmployee = {
  name: '',
  email: '',
  role: '',
  department: '',
  status: 'Active',
  phone: '',
  location: '',
  startDate: '',
};

function EmployeeForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const existing = id ? EmployeeService.getById(id) : null;
  const [form, setForm] = useState(existing ? { ...existing } : blankEmployee);
  const [errors, setErrors] = useState({});

  if (id && !existing) {
    return (
      <main className="main-content">
        <div className="empty-state"><strong>Employee not found</strong><Link className="text-button" to="/employees">Back to employees</Link></div>
      </main>
    );
  }

  const update = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const submit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Name is required';
    if (!form.email.trim()) nextErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) nextErrors.email = 'Enter a valid email';
    if (!form.role.trim()) nextErrors.role = 'Role is required';
    if (!form.department.trim()) nextErrors.department = 'Department is required';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    if (id) EmployeeService.update(id, form);
    else EmployeeService.create(form);
    navigate('/employees');
  };

  return (
    <main className="main-content">
      <Link className="back-link" to="/employees">← Back to employees</Link>
      <section className="panel form-panel">
        <div className="panel-heading">
          <div><h3>{id ? 'Edit employee' : 'Add new employee'}</h3><p>{id ? 'Update team member information' : 'Create a profile for a team member'}</p></div>
        </div>
        <form onSubmit={submit} noValidate>
          <div className="form-grid">
            <label>Full name<input name="name" value={form.name} onChange={update} placeholder="e.g. Alex Morgan" />{errors.name && <span className="field-error">{errors.name}</span>}</label>
            <label>Email address<input name="email" type="email" value={form.email} onChange={update} placeholder="alex@example.com" />{errors.email && <span className="field-error">{errors.email}</span>}</label>
            <label>Job role<input name="role" value={form.role} onChange={update} placeholder="e.g. Product Manager" />{errors.role && <span className="field-error">{errors.role}</span>}</label>
            <label>Department<input name="department" value={form.department} onChange={update} placeholder="e.g. Engineering" />{errors.department && <span className="field-error">{errors.department}</span>}</label>
            <label>Phone<input name="phone" value={form.phone} onChange={update} placeholder="(555) 000-0000" /></label>
            <label>Location<input name="location" value={form.location} onChange={update} placeholder="City, State" /></label>
            <label>Start date<input name="startDate" type="date" value={form.startDate} onChange={update} /></label>
            <label>Status<select name="status" value={form.status} onChange={update}><option>Active</option><option>Inactive</option></select></label>
          </div>
          <div className="form-actions">
            <Link className="secondary-button" to="/employees">Cancel</Link>
            <button className="btn-primary" type="submit">{id ? 'Save Changes' : 'Add Employee'}</button>
          </div>
        </form>
      </section>
    </main>
  );
}

export default EmployeeForm;
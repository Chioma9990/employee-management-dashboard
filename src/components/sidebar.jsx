
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  UserPlus,
  Settings,
  BriefcaseBusiness
} from 'lucide-react';

function Sidebar() {
  return (
    <aside className="sidebar">

      {/* Company Logo */}
      <div className="sidebar-logo">
        <BriefcaseBusiness size={25} />
        <span>StaffHub</span>
      </div>

      {/* Navigation Links */}
      <nav className="sidebar-menu">

        <NavLink to="/dashboard">
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/employees">
          <Users size={20} />
          <span>Employees</span>
        </NavLink>

        <NavLink to="/employees/add">
          <UserPlus size={20} />
          <span>Add Employee</span>
        </NavLink>

        <NavLink to="/settings">
          <Settings size={20} />
          <span>Settings</span>
        </NavLink>

      </nav>

      {/* Sidebar Footer */}
      <div className="sidebar-footer">
        <p>Employee Management System</p>
        <small>Version 1.0</small>
      </div>

    </aside>
  );
}

export default Sidebar;

import { useState } from 'react';
import { EmployeeService } from '../Services/EmployeeService';

export function useEmployees() {
  const [employees, setEmployees] = useState(() => EmployeeService.getAll());

  const createEmployee = (employee) => {
    const created = EmployeeService.create(employee);
    setEmployees(EmployeeService.getAll());
    return created;
  };

  const updateEmployee = (id, changes) => {
    const updated = EmployeeService.update(id, changes);
    setEmployees(EmployeeService.getAll());
    return updated;
  };

  const deleteEmployee = (id) => {
    EmployeeService.remove(id);
    setEmployees(EmployeeService.getAll());
  };

  return { employees, createEmployee, updateEmployee, deleteEmployee };
}
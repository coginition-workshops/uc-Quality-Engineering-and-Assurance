import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface Employee {
  id: number;
  name: string;
  email: string;
  department: string;
  designation: string;
  phone: string;
}

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
  private employees: Employee[] = [
    { id: 1, name: 'John Doe', email: 'john.doe@company.com', department: 'Engineering', designation: 'Senior Developer', phone: '555-0101' },
    { id: 2, name: 'Jane Smith', email: 'jane.smith@company.com', department: 'Marketing', designation: 'Marketing Manager', phone: '555-0102' },
    { id: 3, name: 'Bob Johnson', email: 'bob.johnson@company.com', department: 'HR', designation: 'HR Specialist', phone: '555-0103' },
    { id: 4, name: 'Alice Williams', email: 'alice.williams@company.com', department: 'Engineering', designation: 'QA Engineer', phone: '555-0104' },
    { id: 5, name: 'Charlie Brown', email: 'charlie.brown@company.com', department: 'Finance', designation: 'Financial Analyst', phone: '555-0105' },
  ];

  private nextId = 6;
  private employeesSubject = new BehaviorSubject<Employee[]>([...this.employees]);

  getAll(): Observable<Employee[]> {
    return this.employeesSubject.asObservable();
  }

  getAllSync(): Employee[] {
    return [...this.employees];
  }

  getById(id: number): Employee | undefined {
    return this.employees.find((e) => e.id === id);
  }

  add(employee: Omit<Employee, 'id'>): Employee {
    const newEmployee: Employee = { ...employee, id: this.nextId++ };
    this.employees.push(newEmployee);
    this.employeesSubject.next([...this.employees]);
    return newEmployee;
  }

  update(employee: Employee): Employee | undefined {
    const index = this.employees.findIndex((e) => e.id === employee.id);
    if (index === -1) return undefined;
    this.employees[index] = { ...employee };
    this.employeesSubject.next([...this.employees]);
    return this.employees[index];
  }

  delete(id: number): boolean {
    const index = this.employees.findIndex((e) => e.id === id);
    if (index === -1) return false;
    this.employees.splice(index, 1);
    this.employeesSubject.next([...this.employees]);
    return true;
  }

  getTotalCount(): number {
    return this.employees.length;
  }

  getDepartmentCount(): number {
    return new Set(this.employees.map((e) => e.department)).size;
  }
}

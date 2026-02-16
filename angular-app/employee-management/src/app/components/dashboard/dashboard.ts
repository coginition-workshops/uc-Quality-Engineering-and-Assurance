import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';
import { EmployeeService } from '../../services/employee';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  username = '';
  totalEmployees = 0;
  totalDepartments = 0;
  welcomeMessage = '';

  constructor(
    private authService: AuthService,
    private employeeService: EmployeeService,
  ) {}

  ngOnInit(): void {
    this.username = this.authService.getUsername();
    this.totalEmployees = this.employeeService.getTotalCount();
    this.totalDepartments = this.employeeService.getDepartmentCount();
    this.welcomeMessage = `Welcome back, ${this.username}!`;
  }
}

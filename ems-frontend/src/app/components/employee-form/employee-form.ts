import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { EmployeeService } from '../../services/employee.services';
import { Employee } from '../../models/employee';

@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './employee-form.html'
})
export class EmployeeForm implements OnInit {

  employeeId!: number;
  isEditMode = false;

  employeeForm;

  constructor(
    private fb: FormBuilder,
    private employeeService: EmployeeService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.employeeForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]]
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.params['id'];

    if (id) {
      this.isEditMode = true;
      this.employeeId = Number(id);

      this.employeeService.getEmployeeById(this.employeeId)
        .subscribe({
          next: (employee) => {
            this.employeeForm.patchValue(employee);
          }
        });
    }  
  }

  onSubmit(): void {

    if (this.employeeForm.invalid) {
      return;
    }

    const formValue = this.employeeForm.getRawValue();

    const employee: Employee = {
      firstName: formValue.firstName ?? '',
      lastName: formValue.lastName ?? '',
      email: formValue.email ?? ''
    };
    if (this.isEditMode) {

      this.employeeService.updateEmployee(
        this.employeeId,
        employee
      ).subscribe({
        next: () => this.router.navigate(['/employees'])
      });

    } else {

      this.employeeService.createEmployee(employee)
        .subscribe({
          next: () => this.router.navigate(['/employees'])
        });

    }
  }
}
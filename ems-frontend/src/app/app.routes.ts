import { Routes } from '@angular/router';
import { EmployeeList } from './components/employee-list/employee-list';
import { EmployeeForm } from './components/employee-form/employee-form';

export const routes: Routes = [

  {
    path: 'employees',
    component: EmployeeList
  },

  {
    path: 'add-employee',
    component: EmployeeForm
  },

  {
    path: 'edit-employee/:id',
    component: EmployeeForm
  },

  {
    path: '',
    redirectTo: 'employees',
    pathMatch: 'full'
  }

];
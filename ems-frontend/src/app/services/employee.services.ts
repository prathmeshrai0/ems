import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Employee } from '../models/employee';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  private baseURL = 'https://ems-6a2o.onrender.com/api/employees';

  constructor(private http: HttpClient) { }

  // GET all employees
  getEmployees(): Observable<Employee[]> {
    return this.http.get<Employee[]>(this.baseURL);
  }

  // POST - Create employee
  createEmployee(employee: Employee): Observable<Employee> {
    return this.http.post<Employee>(this.baseURL, employee);
  }

  // GET employee by ID
  getEmployeeById(id: number): Observable<Employee> {
    return this.http.get<Employee>(`${this.baseURL}/${id}`);
  }

  // PUT - Update employee
  updateEmployee(id: number, employee: Employee): Observable<Employee> {
    return this.http.put<Employee>(`${this.baseURL}/${id}`, employee);
  }

  // DELETE employee
  deleteEmployee(id: number): Observable<string> {
    return this.http.delete(`${this.baseURL}/${id}`, {
      responseType: 'text'
    });
  }
}
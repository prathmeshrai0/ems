package com.javaguides.ems_backend.service;

import java.util.List;

import com.javaguides.ems_backend.dto.EmployeeDto;

public interface EmployeeService {
    EmployeeDto createEmployee (EmployeeDto employeeDto);
    
    EmployeeDto getEmployeeById(Long id);

    List<EmployeeDto> getAllEmployees();

    EmployeeDto updateEmployee(long id ,EmployeeDto employeeDto);

    void deleteEmployee(long id);
}


package com.javaguides.ems_backend.service.impl;

import java.lang.module.ResolutionException;
import java.util.ArrayList;
import java.util.List; 
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.javaguides.ems_backend.dto.EmployeeDto;
import com.javaguides.ems_backend.entity.Employee;
import com.javaguides.ems_backend.exception.ResourceNotFoundException;
import com.javaguides.ems_backend.mapper.EmployeeMapper;
import com.javaguides.ems_backend.repository.EmployeeRepository;
import com.javaguides.ems_backend.service.EmployeeService;

import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class EmployeeServiceImpl implements EmployeeService {

    private  EmployeeRepository employeeRepository;

    @Override
    public EmployeeDto createEmployee(EmployeeDto employeeDto) {
        
        Employee employee = EmployeeMapper.mapToEmployee(employeeDto);
        Employee savedEmployee = employeeRepository.save(employee);
        return  EmployeeMapper.mapToEmployeeDto(savedEmployee);
    }

    @Override
    public EmployeeDto getEmployeeById(Long id) {
        Employee employee = employeeRepository.findById(id)
        .orElseThrow(()-> 
            new ResolutionException("Employee Not Found with Id : "+id));

        return EmployeeMapper.mapToEmployeeDto(employee);
    }

    @Override
    public List<EmployeeDto> getAllEmployees() {
        
        List<Employee> allEmp = employeeRepository.findAll();

        // return allEmp.stream().map((emp)->EmployeeMapper.mapToEmployeeDto(emp))
        // .collect(Collectors.toList());

        // convert to employee dto 

        List<EmployeeDto> allEmpDto = new ArrayList<>() ;

        for (Employee iEmployee : allEmp) {
            allEmpDto.add(EmployeeMapper.mapToEmployeeDto(iEmployee));
        }

        return allEmpDto;
    }

    @Override
    public EmployeeDto updateEmployee(long id ,EmployeeDto employeeDto) {
        Employee employee = employeeRepository.findById(id)
        .orElseThrow(()-> new ResourceNotFoundException("Employee Not Found with Id : "+ id));

        employee.setFirstName(employeeDto.getFirstName());
        employee.setLastName(employeeDto.getLastName());
        employee.setEmail(employeeDto.getEmail());

        Employee updatedEmployee = employeeRepository.save(employee);

        return EmployeeMapper.mapToEmployeeDto(updatedEmployee);
    }

    @Override
    public void deleteEmployee(long id) {
        
        employeeRepository.findById(id)
        .orElseThrow(()-> new ResourceNotFoundException("Employee Not Found with Id : "+id));

        employeeRepository.deleteById(id);

    }

    
}

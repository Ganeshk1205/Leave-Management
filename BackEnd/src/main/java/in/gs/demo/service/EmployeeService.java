package in.gs.demo.service;

import org.springframework.stereotype.Service;

import in.gs.demo.dto.EmployeeDTO;
import in.gs.demo.entity.Employee;
import in.gs.demo.exception.ResourceNotFoundException;
import in.gs.demo.repository.EmployeeRepository;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class EmployeeService {

    private final EmployeeRepository employeeRepository;

    public EmployeeService(EmployeeRepository employeeRepository) {
        this.employeeRepository = employeeRepository;
    }

    private EmployeeDTO mapToDTO(Employee employee) {
        return new EmployeeDTO(
                employee.getId(),
                employee.getName(),
                employee.getEmail(),
                employee.getPassword(),  
                employee.getDepartment(),
                employee.getRole()
        );
    }
    private Employee mapToEntity(EmployeeDTO dto) {
        Employee emp = new Employee();
        emp.setId(dto.getId());
        emp.setName(dto.getName());
        emp.setEmail(dto.getEmail());
        emp.setDepartment(dto.getDepartment());
        emp.setPassword(dto.getPassword()); 
        emp.setRole(dto.getRole());        
        return emp;
    }


    public Employee register(EmployeeDTO dto) {
   
        if (employeeRepository.findByEmail(dto.getEmail()).isPresent()) {
            throw new RuntimeException("Email already registered");
        }

        Employee emp = new Employee();
        emp.setName(dto.getName());
        emp.setEmail(dto.getEmail());
        emp.setPassword(dto.getPassword());
        emp.setDepartment(dto.getDepartment());
        emp.setRole(dto.getRole());

        return employeeRepository.save(emp);
    }
   

    public Optional<Employee> findByEmail(String email) {
        return employeeRepository.findByEmail(email);
    }
  
    public EmployeeDTO addEmployee(EmployeeDTO employeeDTO) {
        Employee saved = employeeRepository.save(mapToEntity(employeeDTO));
        return mapToDTO(saved);
    }

 
    public List<EmployeeDTO> getAllEmployees() {
        return employeeRepository.findAll()
                .stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }


    public EmployeeDTO getEmployeeById(Long id) {
        Employee emp = employeeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Employee not found with id: " + id));
        return mapToDTO(emp);
    }

    public Employee getEmployeeEntityById(Long id) {
        return employeeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Employee not found with id: " + id));
    }

 
    public EmployeeDTO updateEmployee(Long id, EmployeeDTO employeeDTO) {
        Employee existing = employeeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Employee not found with id: " + id));

        existing.setName(employeeDTO.getName());
        existing.setEmail(employeeDTO.getEmail());
        existing.setDepartment(employeeDTO.getDepartment());
        existing.setPassword(employeeDTO.getPassword());
        existing.setRole(employeeDTO.getRole());       

        Employee saved = employeeRepository.save(existing);
        return mapToDTO(saved);
    }

  
    public void deleteEmployee(Long id) {
        Employee emp = employeeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Employee not found with id: " + id));
        employeeRepository.delete(emp);
    }


    public EmployeeDTO login(String email, String password) {
        Employee employee = employeeRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Invalid email or password"));

        if (!employee.getPassword().equals(password)) {
            throw new RuntimeException("Invalid email or password");
        }

        return mapToDTO(employee);
    }


}

package in.gs.demo.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import in.gs.demo.dto.EmployeeDTO;
import in.gs.demo.service.EmployeeService;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/employees")
@CrossOrigin("*")
@RequiredArgsConstructor
public class EmployeeController {

    private final EmployeeService employeeService;

  
    @PostMapping("/register")
    public EmployeeDTO register(@RequestBody EmployeeDTO dto) {
        return employeeService.addEmployee(dto);
    }

  
    @PostMapping("/login")
    public EmployeeDTO login(@RequestBody Map<String, String> login) {
    	System.out.println(login);
        String email = login.get("email");
        String password = login.get("password");
        return employeeService.login(email, password);
    }

  
    @GetMapping
    public List<EmployeeDTO> getAllEmployees() {
        return employeeService.getAllEmployees();
    }

    
    @GetMapping("/{id}")
    public EmployeeDTO getEmployee(@PathVariable Long id) {
        return employeeService.getEmployeeById(id);
    }


    @PutMapping("/{id}")
    public EmployeeDTO updateEmployee(@PathVariable Long id, @RequestBody EmployeeDTO dto) {
        return employeeService.updateEmployee(id, dto);
    }

  
    @DeleteMapping("/{id}")
    public void deleteEmployee(@PathVariable Long id) {
        employeeService.deleteEmployee(id);
    }
}

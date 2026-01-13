package in.gs.demo.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import in.gs.demo.dto.LeaveBalanceDTO;
import in.gs.demo.entity.Employee;
import in.gs.demo.service.EmployeeService;
import in.gs.demo.service.LeaveBalanceService;

import java.util.List;

@RestController
@RequestMapping("/api/leave-balances")
@CrossOrigin("*")
public class LeaveBalanceController {

    private final LeaveBalanceService leaveBalanceService;
    private final EmployeeService employeeService;

    public LeaveBalanceController(LeaveBalanceService leaveBalanceService,
                                  EmployeeService employeeService) {
        this.leaveBalanceService = leaveBalanceService;
        this.employeeService = employeeService;
    }

 
    @PostMapping("/assign/{employeeId}")
    public ResponseEntity<LeaveBalanceDTO> assignLeave(
            @PathVariable Long employeeId,
            @RequestParam int cl,
            @RequestParam int sl,
            @RequestParam int pl) {

        return ResponseEntity.ok(
                leaveBalanceService.assignLeaveBalance(employeeId, cl, sl, pl)
        );
    }


   
    @GetMapping
    public List<LeaveBalanceDTO> getAllBalances() {
        return leaveBalanceService.getAllBalances();
    }

    @PutMapping("/{id}")
    public LeaveBalanceDTO updateBalance(
            @PathVariable Long id,
            @RequestParam int cl,
            @RequestParam int sl,
            @RequestParam int pl) {
        return leaveBalanceService.updateBalance(id, cl, sl, pl);
    }
}

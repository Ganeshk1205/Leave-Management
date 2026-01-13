package in.gs.demo.controller;

import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import in.gs.demo.dto.LeaveRequestDTO;
import in.gs.demo.service.EmployeeService;
import in.gs.demo.service.LeaveRequestService;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/leave-requests")
@CrossOrigin(origins = "http://localhost:5173") 
public class LeaveRequestController {

    private final LeaveRequestService leaveRequestService;
    private final EmployeeService employeeService;

    public LeaveRequestController(LeaveRequestService leaveRequestService,
                                  EmployeeService employeeService) {
        this.leaveRequestService = leaveRequestService;
        this.employeeService = employeeService;
    }

    // Fixed applyLeave endpoint
    @PostMapping("/apply")
    public ResponseEntity<LeaveRequestDTO> applyLeave(@RequestBody LeaveRequestDTO leaveRequestDTO) {

        return ResponseEntity.ok(
                leaveRequestService.applyLeave(
                        leaveRequestDTO.getEmployeeId(),
                        leaveRequestDTO.getLeaveType(),
                        leaveRequestDTO.getFromDate(),
                        leaveRequestDTO.getToDate(),
                        leaveRequestDTO.getReason()
                )
        );
    }


    @GetMapping
    public List<LeaveRequestDTO> getAllRequests() {
        return leaveRequestService.getAllRequests();
    }

    @PutMapping("/{id}/approve")
    public LeaveRequestDTO approveLeave(@PathVariable Long id) {
        return leaveRequestService.approveLeave(id);
    }

    @PutMapping("/{id}/reject")
    public LeaveRequestDTO rejectLeave(@PathVariable Long id) {
        return leaveRequestService.rejectLeave(id);
    }
}

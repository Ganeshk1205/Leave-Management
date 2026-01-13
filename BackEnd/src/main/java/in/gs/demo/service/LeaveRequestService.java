package in.gs.demo.service;

import org.springframework.stereotype.Service;

import in.gs.demo.dto.LeaveRequestDTO;
import in.gs.demo.entity.Employee;
import in.gs.demo.entity.LeaveBalance;
import in.gs.demo.entity.LeaveRequest;
import in.gs.demo.exception.InsufficientLeaveBalanceException;
import in.gs.demo.exception.ResourceNotFoundException;
import in.gs.demo.repository.EmployeeRepository;
import in.gs.demo.repository.LeaveRequestRepository;

import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class LeaveRequestService {

    private final LeaveRequestRepository leaveRequestRepository;
    private final LeaveBalanceService leaveBalanceService;
    private final EmployeeRepository employeeRepository;

    public LeaveRequestService(LeaveRequestRepository leaveRequestRepository,
                               LeaveBalanceService leaveBalanceService,
                               EmployeeRepository employeeRepository) {
        this.leaveRequestRepository = leaveRequestRepository;
        this.leaveBalanceService = leaveBalanceService;
        this.employeeRepository = employeeRepository;
    }

    private LeaveRequestDTO mapToDTO(LeaveRequest request) {
        return new LeaveRequestDTO(
                request.getId(),
                request.getEmployee().getId(),
                request.getLeaveType(),
                request.getFromDate(),
                request.getToDate(),
                request.getDays(),
                request.getReason(),
                request.getStatus()
        );
    }

    public LeaveRequestDTO applyLeave(Long employeeId, String leaveType,
                                      LocalDate fromDate, LocalDate toDate,
                                      String reason) {

        Employee employee = employeeRepository.findById(employeeId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Employee not found with id: " + employeeId));

        int days = (int) ChronoUnit.DAYS.between(fromDate, toDate) + 1;

        LeaveRequest request = new LeaveRequest();
        request.setEmployee(employee); // ✅ managed entity
        request.setLeaveType(leaveType);
        request.setFromDate(fromDate);
        request.setToDate(toDate);
        request.setDays(days);
        request.setReason(reason);
        request.setStatus("PENDING");

        LeaveRequest saved = leaveRequestRepository.save(request);
        return mapToDTO(saved);
    }

    public List<LeaveRequestDTO> getAllRequests() {
        return leaveRequestRepository.findAll()
                .stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    public LeaveRequestDTO approveLeave(Long requestId) {
        LeaveRequest request = leaveRequestRepository.findById(requestId)
                .orElseThrow(() -> new ResourceNotFoundException("Leave request not found"));

        LeaveBalance balance = leaveBalanceService.getLeaveBalanceEntityByEmployeeId(
                request.getEmployee().getId()
        );

        switch (request.getLeaveType()) {
            case "CL":
                if (balance.getCasualLeave() < request.getDays())
                    throw new InsufficientLeaveBalanceException("Insufficient casual leave balance");
                balance.setCasualLeave(balance.getCasualLeave() - request.getDays());
                break;
            case "SL":
                if (balance.getSickLeave() < request.getDays())
                    throw new InsufficientLeaveBalanceException("Insufficient sick leave balance");
                balance.setSickLeave(balance.getSickLeave() - request.getDays());
                break;
            case "PL":
                if (balance.getPaidLeave() < request.getDays())
                    throw new InsufficientLeaveBalanceException("Insufficient paid leave balance");
                balance.setPaidLeave(balance.getPaidLeave() - request.getDays());
                break;
            default:
                throw new RuntimeException("Invalid leave type");
        }

        leaveBalanceService.updateBalance(balance.getId(),
                balance.getCasualLeave(),
                balance.getSickLeave(),
                balance.getPaidLeave());

        request.setStatus("APPROVED");
        LeaveRequest saved = leaveRequestRepository.save(request);
        return mapToDTO(saved);
    }

    public LeaveRequestDTO rejectLeave(Long requestId) {
        LeaveRequest request = leaveRequestRepository.findById(requestId)
                .orElseThrow(() -> new ResourceNotFoundException("Leave request not found"));
        request.setStatus("REJECTED");
        LeaveRequest saved = leaveRequestRepository.save(request);
        return mapToDTO(saved);
    }

    public List<LeaveRequestDTO> getRequestsByEmployee(Long employeeId) {
        return leaveRequestRepository.findByEmployeeId(employeeId)
                .stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }
}

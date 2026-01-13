package in.gs.demo.service;


import org.springframework.stereotype.Service;

import in.gs.demo.dto.LeaveBalanceDTO;
import in.gs.demo.entity.Employee;
import in.gs.demo.entity.LeaveBalance;
import in.gs.demo.exception.ResourceNotFoundException;
import in.gs.demo.repository.EmployeeRepository;
import in.gs.demo.repository.LeaveBalanceRepository;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class LeaveBalanceService {

    private final LeaveBalanceRepository leaveBalanceRepository;
    private final EmployeeRepository employeeRepository;

    public LeaveBalanceService(
            LeaveBalanceRepository leaveBalanceRepository,
            EmployeeRepository employeeRepository) {
        this.leaveBalanceRepository = leaveBalanceRepository;
        this.employeeRepository = employeeRepository;
    }

  
    private LeaveBalanceDTO mapToDTO(LeaveBalance balance) {
        return new LeaveBalanceDTO(
                balance.getId(),
                balance.getEmployee().getId(),
                balance.getCasualLeave(),
                balance.getSickLeave(),
                balance.getPaidLeave()
        );
    }

  
    	public LeaveBalanceDTO assignLeaveBalance(Long employeeId, int cl, int sl, int pl) {

            Employee employee = employeeRepository.findById(employeeId)
                    .orElseThrow(() ->
                            new ResourceNotFoundException("Employee not found with id: " + employeeId));

            LeaveBalance balance = leaveBalanceRepository
                    .findByEmployeeId(employeeId)
                    .orElse(new LeaveBalance());

            balance.setEmployee(employee);
            balance.setCasualLeave(cl);
            balance.setSickLeave(sl);
            balance.setPaidLeave(pl);

            LeaveBalance saved = leaveBalanceRepository.save(balance);
            return mapToDTO(saved);
        }
 

    public List<LeaveBalanceDTO> getAllBalances() {
        return leaveBalanceRepository.findAll()
                .stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

 
    public LeaveBalance getBalanceById(Long id) {
        return leaveBalanceRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Leave balance not found with id: " + id));
    }

   
    public LeaveBalanceDTO updateBalance(Long id, int cl, int sl, int pl) {
        LeaveBalance balance = getBalanceById(id);
        balance.setCasualLeave(cl);
        balance.setSickLeave(sl);
        balance.setPaidLeave(pl);
        LeaveBalance saved = leaveBalanceRepository.save(balance);
        return mapToDTO(saved);
    }

    public LeaveBalance getLeaveBalanceEntityByEmployeeId(Long employeeId) {
        return leaveBalanceRepository.findByEmployeeId(employeeId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Leave balance not found for employee id: " + employeeId
                        ));
    }

}

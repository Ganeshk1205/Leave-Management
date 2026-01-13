package in.gs.demo.repository;


import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

import in.gs.demo.entity.LeaveRequest;
import in.gs.demo.entity.Employee;

public interface LeaveRequestRepository extends JpaRepository<LeaveRequest, Long> {


	List<LeaveRequest> findByEmployeeId(Long employeeId);

}



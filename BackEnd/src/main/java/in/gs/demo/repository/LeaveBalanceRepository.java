package in.gs.demo.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

import in.gs.demo.entity.LeaveBalance;
import in.gs.demo.entity.Employee;

public interface LeaveBalanceRepository extends JpaRepository<LeaveBalance, Long> {

	Optional<LeaveBalance> findByEmployeeId(Long employeeId);

}

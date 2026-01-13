package in.gs.demo.dto;


import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class LeaveBalanceDTO {

    private Long id;
    private Long employeeId;
    private int casualLeave;
    private int sickLeave;
    private int paidLeave;
}


package in.gs.demo.dto;


import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Data
public class EmployeeDTO {
	private Long id;         
    private String name;
    private String email;
    private String password;
    private String department;
    private String role;     
}




package Gestion.Stock.demo.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AchatRequestDTO {
    private Long clientId;
    private Long produitId;
    private Integer quantite;
}

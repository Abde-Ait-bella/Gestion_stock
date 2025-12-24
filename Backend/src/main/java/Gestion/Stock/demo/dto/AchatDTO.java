package Gestion.Stock.demo.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AchatDTO {
    private Long id;
    private Long clientId;
    private String clientNom;
    private Long produitId;
    private String produitNom;
    private Integer quantite;
    private Double prixTotal;
    private LocalDateTime dateAchat;
}

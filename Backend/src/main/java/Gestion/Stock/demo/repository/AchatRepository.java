package Gestion.Stock.demo.repository;

import Gestion.Stock.demo.model.Achat;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface AchatRepository extends JpaRepository<Achat, Long> {
    List<Achat> findByClientId(Long clientId);
    List<Achat> findByProduitId(Long produitId);
    List<Achat> findByDateAchatBetween(LocalDateTime debut, LocalDateTime fin);
}

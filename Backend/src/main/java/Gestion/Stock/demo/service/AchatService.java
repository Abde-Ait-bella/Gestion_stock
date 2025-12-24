package Gestion.Stock.demo.service;

import Gestion.Stock.demo.dto.AchatDTO;
import Gestion.Stock.demo.dto.AchatRequestDTO;
import Gestion.Stock.demo.model.Achat;
import Gestion.Stock.demo.model.Client;
import Gestion.Stock.demo.model.Produit;
import Gestion.Stock.demo.repository.AchatRepository;
import Gestion.Stock.demo.repository.ClientRepository;
import Gestion.Stock.demo.repository.ProduitRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class AchatService {
    
    private final AchatRepository achatRepository;
    private final ClientRepository clientRepository;
    private final ProduitRepository produitRepository;
    
    public List<AchatDTO> getAllAchats() {
        return achatRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    public AchatDTO getAchatById(Long id) {
        Achat achat = achatRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Achat non trouvé avec l'id: " + id));
        return convertToDTO(achat);
    }
    
    public List<AchatDTO> getAchatsByClient(Long clientId) {
        return achatRepository.findByClientId(clientId).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    public List<AchatDTO> getAchatsByProduit(Long produitId) {
        return achatRepository.findByProduitId(produitId).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    public AchatDTO createAchat(AchatRequestDTO achatRequest) {
        Client client = clientRepository.findById(achatRequest.getClientId())
                .orElseThrow(() -> new RuntimeException("Client non trouvé avec l'id: " + achatRequest.getClientId()));
        
        Produit produit = produitRepository.findById(achatRequest.getProduitId())
                .orElseThrow(() -> new RuntimeException("Produit non trouvé avec l'id: " + achatRequest.getProduitId()));
        
        // Vérifier le stock disponible
        if (produit.getQuantiteStock() < achatRequest.getQuantite()) {
            throw new RuntimeException("Stock insuffisant. Disponible: " + produit.getQuantiteStock());
        }
        
        // Mettre à jour le stock
        produit.setQuantiteStock(produit.getQuantiteStock() - achatRequest.getQuantite());
        produitRepository.save(produit);
        
        // Créer l'achat
        Achat achat = new Achat();
        achat.setClient(client);
        achat.setProduit(produit);
        achat.setQuantite(achatRequest.getQuantite());
        achat.setPrixTotal(produit.getPrix() * achatRequest.getQuantite());
        
        Achat savedAchat = achatRepository.save(achat);
        return convertToDTO(savedAchat);
    }
    
    public void deleteAchat(Long id) {
        Achat achat = achatRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Achat non trouvé avec l'id: " + id));
        
        // Restaurer le stock
        Produit produit = achat.getProduit();
        produit.setQuantiteStock(produit.getQuantiteStock() + achat.getQuantite());
        produitRepository.save(produit);
        
        achatRepository.deleteById(id);
    }
    
    private AchatDTO convertToDTO(Achat achat) {
        return new AchatDTO(
                achat.getId(),
                achat.getClient().getId(),
                achat.getClient().getNom() + " " + achat.getClient().getPrenom(),
                achat.getProduit().getId(),
                achat.getProduit().getNom(),
                achat.getQuantite(),
                achat.getPrixTotal(),
                achat.getDateAchat()
        );
    }
}

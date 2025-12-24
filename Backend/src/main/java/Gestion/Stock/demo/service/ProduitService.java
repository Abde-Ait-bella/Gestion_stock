package Gestion.Stock.demo.service;

import Gestion.Stock.demo.dto.ProduitDTO;
import Gestion.Stock.demo.model.Produit;
import Gestion.Stock.demo.repository.ProduitRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class ProduitService {
    
    private final ProduitRepository produitRepository;
    
    public List<ProduitDTO> getAllProduits() {
        return produitRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    public ProduitDTO getProduitById(Long id) {
        Produit produit = produitRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Produit non trouvé avec l'id: " + id));
        return convertToDTO(produit);
    }
    
    public List<ProduitDTO> getProduitsByCategorie(String categorie) {
        return produitRepository.findByCategorie(categorie).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    public List<ProduitDTO> searchProduits(String nom) {
        return produitRepository.findByNomContainingIgnoreCase(nom).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    public List<ProduitDTO> getProduitsLowStock(Integer seuil) {
        return produitRepository.findByQuantiteStockLessThan(seuil).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    public ProduitDTO createProduit(ProduitDTO produitDTO) {
        Produit produit = convertToEntity(produitDTO);
        Produit savedProduit = produitRepository.save(produit);
        return convertToDTO(savedProduit);
    }
    
    public ProduitDTO updateProduit(Long id, ProduitDTO produitDTO) {
        Produit existingProduit = produitRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Produit non trouvé avec l'id: " + id));
        
        existingProduit.setNom(produitDTO.getNom());
        existingProduit.setDescription(produitDTO.getDescription());
        existingProduit.setPrix(produitDTO.getPrix());
        existingProduit.setQuantiteStock(produitDTO.getQuantiteStock());
        existingProduit.setCategorie(produitDTO.getCategorie());
        
        Produit updatedProduit = produitRepository.save(existingProduit);
        return convertToDTO(updatedProduit);
    }
    
    public void deleteProduit(Long id) {
        if (!produitRepository.existsById(id)) {
            throw new RuntimeException("Produit non trouvé avec l'id: " + id);
        }
        produitRepository.deleteById(id);
    }
    
    public void updateStock(Long id, Integer quantite) {
        Produit produit = produitRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Produit non trouvé avec l'id: " + id));
        produit.setQuantiteStock(produit.getQuantiteStock() + quantite);
        produitRepository.save(produit);
    }
    
    private ProduitDTO convertToDTO(Produit produit) {
        return new ProduitDTO(
                produit.getId(),
                produit.getNom(),
                produit.getDescription(),
                produit.getPrix(),
                produit.getQuantiteStock(),
                produit.getCategorie()
        );
    }
    
    private Produit convertToEntity(ProduitDTO dto) {
        Produit produit = new Produit();
        produit.setNom(dto.getNom());
        produit.setDescription(dto.getDescription());
        produit.setPrix(dto.getPrix());
        produit.setQuantiteStock(dto.getQuantiteStock());
        produit.setCategorie(dto.getCategorie());
        return produit;
    }
}

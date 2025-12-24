package Gestion.Stock.demo.controller;

import Gestion.Stock.demo.dto.AchatDTO;
import Gestion.Stock.demo.dto.AchatRequestDTO;
import Gestion.Stock.demo.service.AchatService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/achats")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class AchatController {
    
    private final AchatService achatService;
    
    @GetMapping
    public ResponseEntity<List<AchatDTO>> getAllAchats() {
        return ResponseEntity.ok(achatService.getAllAchats());
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<AchatDTO> getAchatById(@PathVariable Long id) {
        return ResponseEntity.ok(achatService.getAchatById(id));
    }
    
    @GetMapping("/client/{clientId}")
    public ResponseEntity<List<AchatDTO>> getAchatsByClient(@PathVariable Long clientId) {
        return ResponseEntity.ok(achatService.getAchatsByClient(clientId));
    }
    
    @GetMapping("/produit/{produitId}")
    public ResponseEntity<List<AchatDTO>> getAchatsByProduit(@PathVariable Long produitId) {
        return ResponseEntity.ok(achatService.getAchatsByProduit(produitId));
    }
    
    @PostMapping
    public ResponseEntity<AchatDTO> createAchat(@RequestBody AchatRequestDTO achatRequest) {
        AchatDTO createdAchat = achatService.createAchat(achatRequest);
        return ResponseEntity.status(HttpStatus.CREATED).body(createdAchat);
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteAchat(@PathVariable Long id) {
        achatService.deleteAchat(id);
        return ResponseEntity.noContent().build();
    }
}

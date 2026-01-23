package com.example.pfe.eCommerce._5_controllers;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.pfe.eCommerce._1_models.ProduitModel;
import com.example.pfe.eCommerce._3_services.ProduitService;

@RestController
@RequestMapping("/api/produits/")
@CrossOrigin("*")
public class ProduitController {
	
	
	@Autowired
	public ProduitService pService;
	
	@GetMapping()
	public List<ProduitModel> getAllProduits(){
		return pService.getAllProduits();
	}
	
	
	@GetMapping("/{id}")
	public ProduitModel getProduitById(@PathVariable Long id) {
		return pService.getProduitById(id);
	}

	@GetMapping("/category/{categoryName}")
	public List<ProduitModel>  getProductByCategory(@PathVariable String categoryName) {
		return pService.getProductByCategory(categoryName);
	}
	@GetMapping("/fournisseur/{fournisseurName}")
	public List<ProduitModel>  getProductByFournisseur(@PathVariable String fournisseurName) {
		return pService.getProductByFournisseur(fournisseurName);
	}

	@DeleteMapping("/{id}")
	public void deleteProduitById(@PathVariable Long id) {
		pService.deleteProduitById(id);
	}
	
	@PostMapping
	public ProduitModel addProduit(@RequestBody ProduitModel p) {
	return pService.addProduit(p);
	}
	
	
	@PutMapping
	public ProduitModel editProduit(@RequestBody ProduitModel p) {
		return pService.editProduit(p);
		}
	
	
	
}

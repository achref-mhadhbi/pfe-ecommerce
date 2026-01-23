package com.example.pfe.eCommerce._3_services;

import java.util.List;

import com.example.pfe.eCommerce._1_models.ProduitModel;

public interface ProduitService {
	public List<ProduitModel> getAllProduits();
	public ProduitModel getProduitById(Long id);
	public void deleteProduitById(Long id);
	public ProduitModel addProduit(ProduitModel p);
	public ProduitModel editProduit(ProduitModel p);

	List<ProduitModel>  getProductByCategory(String categoryName);

	List<ProduitModel> getProductByFournisseur(String fournisseurName);
}

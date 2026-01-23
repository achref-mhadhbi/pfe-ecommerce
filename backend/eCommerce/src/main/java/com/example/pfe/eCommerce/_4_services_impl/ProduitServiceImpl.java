package com.example.pfe.eCommerce._4_services_impl;

import java.util.List;
import java.util.Optional;

import com.example.pfe.eCommerce._1_models.CategorieModel;
import com.example.pfe.eCommerce._1_models.FournisseurModel;
import com.example.pfe.eCommerce._2_repositories.CategorieRepository;
import com.example.pfe.eCommerce._2_repositories.FournisseurRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.pfe.eCommerce._1_models.ProduitModel;
import com.example.pfe.eCommerce._2_repositories.ProduitRepository;
import com.example.pfe.eCommerce._3_services.ProduitService;


@Service
public class ProduitServiceImpl implements ProduitService {


	private ProduitRepository pRepo;
	private CategorieRepository categorieRepository;
	private FournisseurRepository fournisseurRepository;

	@Autowired
	public ProduitServiceImpl(ProduitRepository pRepo, CategorieRepository categorieRepository, FournisseurRepository fournisseurRepository) {
		this.pRepo = pRepo;
		this.categorieRepository = categorieRepository;
		this.fournisseurRepository = fournisseurRepository;
	}
	@Override
	public List<ProduitModel> getAllProduits() {

		return pRepo.findAll();
	}

	@Override
	public ProduitModel getProduitById(Long id) {
		// TODO Auto-generated method stub
		Optional<ProduitModel> p = pRepo.findById(id);
		return p.isPresent() ? p.get() : null;
	}

	@Override
	public void deleteProduitById(Long id) {
		// TODO Auto-generated method stub
		pRepo.deleteById(id);
	}

	@Override
	public ProduitModel addProduit(ProduitModel p) {
		CategorieModel categorieModel  = categorieRepository.findByNom(p.getCategorie().getNom());
		FournisseurModel fournisseurModel = fournisseurRepository.getByNom(p.getFournisseur().getNom());
		p.setCategorie(categorieModel);
		p.setFournisseur(fournisseurModel);
		return pRepo.save(p);
	}

	@Override
	public ProduitModel editProduit(ProduitModel p) {
		// TODO Auto-generated method stub
		return pRepo.save(p);
	}

	@Override
	public List<ProduitModel> getProductByCategory(String categoryName) {
		return pRepo.findByCategorie_nom(categoryName);
	}

	@Override
	public List<ProduitModel> getProductByFournisseur(String fournisseurName) {
		return pRepo.findByFournisseur_nom(fournisseurName);
	}


} 

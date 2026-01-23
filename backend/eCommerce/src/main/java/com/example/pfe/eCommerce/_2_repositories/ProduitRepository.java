package com.example.pfe.eCommerce._2_repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.pfe.eCommerce._1_models.ProduitModel;

import java.util.List;

@Repository
public interface ProduitRepository extends JpaRepository<ProduitModel, Long> {
    ProduitModel findByNom(String nom);
    List<ProduitModel> findByCategorie_nom(String nom);
    List<ProduitModel> findByFournisseur_nom(String nom);


}

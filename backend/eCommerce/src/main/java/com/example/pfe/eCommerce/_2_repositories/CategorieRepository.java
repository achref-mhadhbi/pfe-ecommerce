package com.example.pfe.eCommerce._2_repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.pfe.eCommerce._1_models.CategorieModel;

@Repository
public interface CategorieRepository extends JpaRepository<CategorieModel, Long> {
    CategorieModel findByNom(String nom);
}

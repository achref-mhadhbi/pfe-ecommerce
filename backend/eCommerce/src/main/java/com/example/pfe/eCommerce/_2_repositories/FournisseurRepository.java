package com.example.pfe.eCommerce._2_repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.pfe.eCommerce._1_models.FournisseurModel;

@Repository
public interface FournisseurRepository extends JpaRepository<FournisseurModel, Long> {
    FournisseurModel getByNom(String nom);
}

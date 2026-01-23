package com.example.pfe.eCommerce._2_repositories;

import com.example.pfe.eCommerce._1_models.CategorieModel;
import com.example.pfe.eCommerce._1_models.LivreurModel;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;


@Repository
public interface LivreurRepository extends  JpaRepository<LivreurModel, Long>{

}

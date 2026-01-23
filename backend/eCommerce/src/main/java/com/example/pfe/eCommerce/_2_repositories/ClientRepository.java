package com.example.pfe.eCommerce._2_repositories;

import com.example.pfe.eCommerce._1_models.ClientModel;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface ClientRepository extends JpaRepository<ClientModel,Long> {
    Optional<ClientModel> findByMail(String mail);
}

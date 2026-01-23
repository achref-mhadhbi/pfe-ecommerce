package com.example.pfe.eCommerce._2_repositories;

import com.example.pfe.eCommerce._1_models.MessageModel;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;


@Repository
public interface MessageRepository extends JpaRepository<MessageModel,Long> {

}

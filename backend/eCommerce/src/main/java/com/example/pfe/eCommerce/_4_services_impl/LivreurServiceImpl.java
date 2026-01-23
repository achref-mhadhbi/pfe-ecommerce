package com.example.pfe.eCommerce._4_services_impl;


import com.example.pfe.eCommerce._1_models.FournisseurModel;
import com.example.pfe.eCommerce._1_models.LivreurModel;
import com.example.pfe.eCommerce._2_repositories.LivreurRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class LivreurServiceImpl {
    private final LivreurRepository livreurRepository;

    public LivreurServiceImpl(LivreurRepository livreurRepository) {
        this.livreurRepository = livreurRepository;
    }



    public List<LivreurModel> getAllLivreurs() {
        return livreurRepository.findAll();
    }
    public LivreurModel addLivreur(LivreurModel p) {
        return livreurRepository.save(p);
    }

    public void deleteLivreurById(Long id) {
        livreurRepository.deleteById(id);
    }
    public LivreurModel editLivreur(LivreurModel p) {
        return livreurRepository.save(p);
    }

    public LivreurModel getLivreurById(Long id) {
        // TODO Auto-generated method stub
        Optional<LivreurModel> p = livreurRepository.findById(id);
        return p.isPresent() ? p.get() : null;
    }
}


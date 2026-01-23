package com.example.pfe.eCommerce._4_services_impl;

import com.example.pfe.eCommerce._1_models.CategorieModel;
import com.example.pfe.eCommerce._1_models.FournisseurModel;
import com.example.pfe.eCommerce._2_repositories.CategorieRepository;
import com.example.pfe.eCommerce._2_repositories.FournisseurRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class FournisseurServiceImpl {
    private final FournisseurRepository fournisseurRepository;

    public FournisseurServiceImpl(FournisseurRepository fournisseurRepository) {
        this.fournisseurRepository = fournisseurRepository;
    }

    public List<FournisseurModel> getAllFournisseurs() {
        return fournisseurRepository.findAll();
    }

    public FournisseurModel addFournisseur(FournisseurModel p) {
        return fournisseurRepository.save(p);
    }

    public FournisseurModel editFournisseur(FournisseurModel p) {
        return fournisseurRepository.save(p);
    }

    public void deleteFournisseurById(Long id) {
        fournisseurRepository.deleteById(id);
    }
    public FournisseurModel getFournisseurById(Long id) {
        // TODO Auto-generated method stub
        Optional<FournisseurModel> p = fournisseurRepository.findById(id);
        return p.isPresent() ? p.get() : null;
    }
}

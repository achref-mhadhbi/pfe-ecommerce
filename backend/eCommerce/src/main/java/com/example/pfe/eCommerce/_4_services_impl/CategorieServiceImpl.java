package com.example.pfe.eCommerce._4_services_impl;

import com.example.pfe.eCommerce._1_models.CategorieModel;
import com.example.pfe.eCommerce._2_repositories.CategorieRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class CategorieServiceImpl {
    private final CategorieRepository categorieRepository;

    public CategorieServiceImpl(CategorieRepository categorieRepository) {
        this.categorieRepository = categorieRepository;
    }

    public List<CategorieModel> getAllCategories() {
        return categorieRepository.findAll();
    }

    public CategorieModel addCategorie(CategorieModel p) {
        return categorieRepository.save(p);
    }

    public CategorieModel editCategorie(CategorieModel p) {
        return categorieRepository.save(p);
    }

    public void deleteCategorieById(Long id) {
        categorieRepository.deleteById(id);
    }

    public CategorieModel getCategorieById(Long id) {
        // TODO Auto-generated method stub
        Optional<CategorieModel> p = categorieRepository.findById(id);
        return p.isPresent() ? p.get() : null;
    }
}

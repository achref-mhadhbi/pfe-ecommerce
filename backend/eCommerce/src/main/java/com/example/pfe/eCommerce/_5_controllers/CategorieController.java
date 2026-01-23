package com.example.pfe.eCommerce._5_controllers;

import com.example.pfe.eCommerce._1_models.CategorieModel;
import com.example.pfe.eCommerce._1_models.ProduitModel;
import com.example.pfe.eCommerce._4_services_impl.CategorieServiceImpl;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/categories/")
@CrossOrigin("*")
public class CategorieController {

    private final CategorieServiceImpl pService;

    public CategorieController(CategorieServiceImpl pService) {
        this.pService = pService;
    }

    @GetMapping()
    public List<CategorieModel> getAllCategories(){
        return pService.getAllCategories();
    }


  @GetMapping("/{id}")
    public CategorieModel getCategorieById(@PathVariable Long id) {
        return pService.getCategorieById(id);
    }


  @DeleteMapping("/{id}")
    public void deleteCategorieById(@PathVariable Long id) {
        pService.deleteCategorieById(id);
    }

    @PostMapping
    public CategorieModel addCategorie(@RequestBody CategorieModel p) {
        return pService.addCategorie    (p);
    }


    @PutMapping
    public CategorieModel editCategorie(@RequestBody CategorieModel p) {
        return pService.editCategorie(p);
    }


}

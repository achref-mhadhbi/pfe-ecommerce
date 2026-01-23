package com.example.pfe.eCommerce._5_controllers;

import com.example.pfe.eCommerce._1_models.CategorieModel;
import com.example.pfe.eCommerce._1_models.FournisseurModel;
import com.example.pfe.eCommerce._4_services_impl.FournisseurServiceImpl;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/fournisseurs/")
@CrossOrigin("*")
public class FournisseurController {
    private final FournisseurServiceImpl pService;

    public FournisseurController(FournisseurServiceImpl pService) {
        this.pService = pService;
    }

    @GetMapping()
    public List<FournisseurModel> getAllFournisseurs(){
        return pService.getAllFournisseurs();
    }


    @GetMapping("/{id}")
    public FournisseurModel getFournisseurById(@PathVariable Long id) {
        return pService.getFournisseurById(id);
    }


    @DeleteMapping("/{id}")
    public void deleteFournisseurById(@PathVariable Long id) {
        pService.deleteFournisseurById(id);
    }

    @PostMapping
    public FournisseurModel addFournisseur(@RequestBody FournisseurModel p) {
        return pService.addFournisseur (p);
    }


    @PutMapping
    public FournisseurModel editFournisseur(@RequestBody FournisseurModel p) {
        return pService.editFournisseur(p);
    }

}

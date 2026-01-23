package com.example.pfe.eCommerce._5_controllers;


import com.example.pfe.eCommerce._1_models.FournisseurModel;
import com.example.pfe.eCommerce._1_models.LivreurModel;
import com.example.pfe.eCommerce._4_services_impl.LivreurServiceImpl;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/livreurs/")
@CrossOrigin("*")
public class LivreurController {
    private final LivreurServiceImpl pService;

    public LivreurController(LivreurServiceImpl pService) {
        this.pService = pService;
    }

    @PostMapping
    public LivreurModel addLivreur(@RequestBody LivreurModel p) {
        return pService.addLivreur (p);
    }
    @GetMapping()
    public List<LivreurModel> getAllLivreurs(){
        return pService.getAllLivreurs();
    }
    @DeleteMapping("/{id}")
    public void deleteLivreurById(@PathVariable Long id) {
        pService.deleteLivreurById(id);
    }
    @GetMapping("/{id}")
    public LivreurModel getLivreurById(@PathVariable Long id) {
        return pService.getLivreurById(id);
    }
    @PutMapping
    public LivreurModel editLivreur(@RequestBody LivreurModel p) {
        return pService.editLivreur(p);
    }
}

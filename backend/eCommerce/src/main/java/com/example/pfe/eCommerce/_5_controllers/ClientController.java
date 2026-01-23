package com.example.pfe.eCommerce._5_controllers;


import com.example.pfe.eCommerce._1_models.ClientModel;
import com.example.pfe.eCommerce._1_models.LivreurModel;
import com.example.pfe.eCommerce._1_models.SignInModel;
import com.example.pfe.eCommerce._4_services_impl.ClientServiceImpl;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/clients/")
@CrossOrigin("*")
public class ClientController {

    private ClientServiceImpl service;
    @Autowired
    public ClientController(ClientServiceImpl service) {
        this.service = service;
    }

    @PostMapping("register")
    public ClientModel signUp (@RequestBody ClientModel client){
        return service.signUp(client);
    }

    @PostMapping("login")
    public ClientModel signIn (@RequestBody SignInModel model){
        return service.SignIn(model);
    }


    @GetMapping()
    public List<ClientModel> getAllClients(){
        return service.getAllClients();
    }


    @GetMapping("/{id}")
    public ClientModel getClientById(@PathVariable Long id) {
        return service.getClientById(id);
    }
    @DeleteMapping("/{id}")
    public void deleteClientById(@PathVariable Long id) {
        service.deleteClient(id);
    }
}

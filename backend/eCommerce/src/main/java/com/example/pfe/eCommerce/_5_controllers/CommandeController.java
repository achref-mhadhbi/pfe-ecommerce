package com.example.pfe.eCommerce._5_controllers;

import com.example.pfe.eCommerce._1_models.CommandeModel;
import com.example.pfe.eCommerce._1_models.CommandeModelResponse;
import com.example.pfe.eCommerce._4_services_impl.CommandeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/commands/")
@CrossOrigin("*")
public class CommandeController {

    private CommandeService commandeService;

    @Autowired
    public CommandeController(CommandeService commandeService) {
        this.commandeService = commandeService;
    }

    @PostMapping()
    public Integer addCommands(@RequestBody CommandeModel[] commandeModels){
        return commandeService.addCommands(commandeModels);

    }
    @GetMapping
    public List<CommandeModel> getCommands(){
        return  commandeService.getAllCommands();
    }
}

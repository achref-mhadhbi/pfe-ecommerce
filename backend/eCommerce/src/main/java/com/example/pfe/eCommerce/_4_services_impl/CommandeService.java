package com.example.pfe.eCommerce._4_services_impl;

import com.example.pfe.eCommerce._1_models.ClientModel;
import com.example.pfe.eCommerce._1_models.CommandeModel;
import com.example.pfe.eCommerce._1_models.CommandeModelResponse;
import com.example.pfe.eCommerce._1_models.ProduitModel;
import com.example.pfe.eCommerce._2_repositories.ClientRepository;
import com.example.pfe.eCommerce._2_repositories.CommandeRepository;
import com.example.pfe.eCommerce._2_repositories.ProduitRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
public class CommandeService {
    private CommandeRepository commandeRepository;
    private ProduitRepository produitRepository;
    private ClientRepository clientRepository;
    @Autowired
    public CommandeService(CommandeRepository commandeRepository, ProduitRepository produitRepository, ClientRepository clientRepository) {
        this.commandeRepository = commandeRepository;
        this.produitRepository = produitRepository;
        this.clientRepository = clientRepository;
    }




    public Integer addCommands(CommandeModel[] commandeModels) {
        try {
            for (CommandeModel command : commandeModels) {
                command.setApproved(false);
                commandeRepository.save(command);
            }
            return 0;
        }
        catch(Exception e){
            return 1;
        }
    }

    public List<CommandeModel> getAllCommands() {
        List<CommandeModel> modelList = commandeRepository.findAll();
        return modelList;
//
//        for (CommandeModel model: modelList){
//            CommandeModelResponse commandeModelResponse = new CommandeModelResponse();
//            commandeModelResponse.setClientModel(client.get());
//            ProduitModel produit = produitRepository.findByNom(model.getProductName());
//            commandeModelResponse.setProduitModel(produit);
//            commandeModelResponse.setQuantity(model.getQuantity());
//            commandeModelResponseList.add(commandeModelResponse);
//
//        }
//    return  commandeModelResponseList;
    }

    private Map<String, List<CommandeModel>> groupCommandByMail(List<CommandeModel> commands) {
        Map<String, List<CommandeModel>> map = new HashMap<>();
        for (CommandeModel c : commands) {
            map.computeIfAbsent(c.getClientMail(), k -> new ArrayList<>()).add(c);
        }
        return map;

    }
}

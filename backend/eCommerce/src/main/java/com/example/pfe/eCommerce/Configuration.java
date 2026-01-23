package com.example.pfe.eCommerce;

import com.example.pfe.eCommerce._1_models.*;
import com.example.pfe.eCommerce._2_repositories.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;

import java.util.ArrayList;
import java.util.List;

@org.springframework.context.annotation.Configuration
public class Configuration {
//    @Bean
//    CommandLineRunner commandLineRunner(CommandeRepository commandeRepository, ClientRepository clientRepository,
//            CategorieRepository categorieRepository, ProduitRepository produitRepository, FournisseurRepository fournisseurRepository, LivreurRepository livreurRepository){
//        return args -> {
//            CategorieModel categorieModel = new CategorieModel(
//                    "Capteurs",
//                    "Capteurs de pression "
//            );
//            categorieRepository.save(categorieModel);
//            FournisseurModel fournisseurModel = new FournisseurModel("FST",
//                    "Faculté des Sciences de Tunis","https://upload.wikimedia.org/wikipedia/fr/thumb/8/8d/FSTLOGO.svg/1200px-FSTLOGO.svg.png");
//            fournisseurRepository.save(fournisseurModel);
//            ProduitModel produitModel = new ProduitModel(1L,"manometre","0252525","Pressions voisines de la pression atmosphérique.","fzefzf","http://localhost:4200/assets/images/products/product1.jpg",categorieModel,fournisseurModel,5,100D,200d,0.07D);
//            produitRepository.save(produitModel);
////            LivreurModel livreurModel = new LivreurModel(
////                    "achref",
////                    "mhadhbi",
////                    55555555L,
////                    "aaaa@gmail"
////            );
////            livreurRepository.save(livreurModel);
//
//
//            ClientModel clientModel = new ClientModel();
//            clientModel.setId(1L);
//            clientModel.setAddresse("Fouchena");
//            clientModel.setMail("Achref.Its");
//            clientModel.setNom("Achref");
//            clientModel.setCodePostal("ABC");
//            clientModel.setTel("22558822");
//            clientModel.setPassword("azerty123");
//            clientRepository.save(clientModel);
//
//            CommandeModel commandeModel = new CommandeModel();
//            commandeModel.setClientModel(clientModel);
//            commandeModel.setProduitModel(produitModel);
//            commandeModel.setId(1L);
//            commandeModel.setApproved(true);
//
//            commandeRepository.save(commandeModel);




//            CommandeModel commandeModel = new CommandeModel("achref@gmail.com","Boulouna", 5);
//            CommandeModel commandeModel1 = new CommandeModel("achref@gmail.com","Vis", 55);
//            commandeRepository.saveAll(List.of(commandeModel,commandeModel1));

        };


//    }
//}

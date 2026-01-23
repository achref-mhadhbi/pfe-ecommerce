package com.example.pfe.eCommerce._4_services_impl;

import com.example.pfe.eCommerce._1_models.ClientModel;
import com.example.pfe.eCommerce._1_models.LivreurModel;
import com.example.pfe.eCommerce._1_models.SignInModel;
import com.example.pfe.eCommerce._2_repositories.ClientRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Objects;
import java.util.Optional;

@Service
public class ClientServiceImpl {

    private ClientRepository clientRepository;

    @Autowired
    public ClientServiceImpl(ClientRepository clientRepository) {
        this.clientRepository = clientRepository;
    }

    public ClientModel signUp(ClientModel client) {
        Optional<ClientModel> mail = clientRepository.findByMail(client.getMail());
        if (mail.isEmpty() && !Objects.equals(client.getMail().trim(), "")) {
            return clientRepository.save(client);
        }
        throw new IllegalStateException("Client with mail "+ client.getMail()+ " already exists");
    }

    public ClientModel SignIn(SignInModel model) {
        Optional<ClientModel> client = clientRepository.findByMail(model.getMail());
        if(client.isPresent()){
            if (client.get().getPassword().equals(model.getPassword())){
                return client.get();
            }
            else throw new IllegalStateException("Wrong Password");

        }
        else throw new IllegalStateException("User not found");
    }


    public List<ClientModel> getAllClients() {
        return clientRepository.findAll();
    }
    public ClientModel getClientById(Long id) {
        // TODO Auto-generated method stub
        Optional<ClientModel> p = clientRepository.findById(id);
        return p.isPresent() ? p.get() : null;
    }
    public void deleteClient(Long id) {
        clientRepository.deleteById(id);
    }

}

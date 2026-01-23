package com.example.pfe.eCommerce._4_services_impl;

import com.example.pfe.eCommerce._1_models.LivreurModel;
import com.example.pfe.eCommerce._1_models.MessageModel;
import com.example.pfe.eCommerce._2_repositories.LivreurRepository;
import com.example.pfe.eCommerce._2_repositories.MessageRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;


@Service
public class MessageServiceImpl {

    private final MessageRepository messageRepository;


    public MessageServiceImpl(MessageRepository messageRepository) {
        this.messageRepository = messageRepository;
    }

    public List<MessageModel> getAllMessages() {
        return messageRepository.findAll();
    }


    public MessageModel addMessage(MessageModel p) {
        return messageRepository.save(p);
    }

    public void deleteMessageById(Long id) {
        messageRepository.deleteById(id);
    }

    public MessageModel getMessageById(Long id) {
        // TODO Auto-generated method stub
        Optional<MessageModel> p = messageRepository.findById(id);
        return p.isPresent() ? p.get() : null;
    }



}

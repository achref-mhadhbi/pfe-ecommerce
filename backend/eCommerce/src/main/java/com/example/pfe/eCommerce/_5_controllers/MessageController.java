package com.example.pfe.eCommerce._5_controllers;


import com.example.pfe.eCommerce._1_models.LivreurModel;
import com.example.pfe.eCommerce._1_models.MessageModel;
import com.example.pfe.eCommerce._4_services_impl.LivreurServiceImpl;
import com.example.pfe.eCommerce._4_services_impl.MessageServiceImpl;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/messages/")
@CrossOrigin("*")
public class MessageController {

    private final MessageServiceImpl mService;

    public MessageController(MessageServiceImpl mService) {
        this.mService = mService;
    }


    @PostMapping
    public MessageModel addMessage(@RequestBody MessageModel m) {
        return mService.addMessage (m);
    }
    @GetMapping()
    public List<MessageModel> getAllMessages(){
        return mService.getAllMessages();
    }
    @DeleteMapping("/{id}")
    public void deleteMessageById(@PathVariable Long id) {
        mService.deleteMessageById(id);
    }
    @GetMapping("/{id}")
    public MessageModel getMessageById(@PathVariable Long id) {
        return mService.getMessageById(id);
    }
}

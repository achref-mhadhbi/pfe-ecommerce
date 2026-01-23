package com.example.pfe.eCommerce._1_models;


import jakarta.persistence.*;

@Entity
@Table(name="MESSAGES")
public class MessageModel {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name="MESSAGE_ID")
    private  Long id;

    private String NomPrenom;
    private  String mail;

    private String tel;

    private String messageContent;

    public MessageModel (){}
    public MessageModel(Long id, String nomPrenom, String mail, String tel, String messageContent) {
        this.id = id;
        NomPrenom = nomPrenom;
        this.mail = mail;
        this.tel = tel;
        this.messageContent = messageContent;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getNomPrenom() {
        return NomPrenom;
    }

    public void setNomPrenom(String nomPrenom) {
        NomPrenom = nomPrenom;
    }

    public String getMail() {
        return mail;
    }

    public void setMail(String mail) {
        this.mail = mail;
    }

    public String getTel() {
        return tel;
    }

    public void setTel(String tel) {
        this.tel = tel;
    }

    public String getMessageContent() {
        return messageContent;
    }

    public void setMessageContent(String messageContent) {
        this.messageContent = messageContent;
    }
}

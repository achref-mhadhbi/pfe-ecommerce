package com.example.pfe.eCommerce._1_models;

import jakarta.persistence.*;


@Entity
public class CommandeModel {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name="COMMANDE_ID")
    private Long commandeId;
    private String clientMail;

    private String productName;
    private Integer quantity;
    private Boolean isApproved;

    public CommandeModel() {
    }

    public CommandeModel(String clientMail, String productName, Integer quantity) {
        this.clientMail = clientMail;
        this.productName = productName;
        this.quantity = quantity;
        this.isApproved = false;
    }

    public CommandeModel(Long commandeId, String clientMail, String productName, Integer quantity) {
        this.commandeId = commandeId;
        this.clientMail = clientMail;
        this.productName = productName;
        this.quantity = quantity;
        this.isApproved =false;
    }

    public Long getCommandeId() {
        return commandeId;
    }

    public void setCommandeId(Long commandeId) {
        this.commandeId = commandeId;
    }

    public String getClientMail() {
        return clientMail;
    }

    public void setClientMail(String clientMail) {
        this.clientMail = clientMail;
    }

    public String getProductName() {
        return productName;
    }

    public void setProductName(String productName) {
        this.productName = productName;
    }

    public Integer getQuantity() {
        return quantity;
    }

    public void setQuantity(Integer quantity) {
        this.quantity = quantity;
    }

    public Boolean getApproved() {
        return isApproved;
    }

    public void setApproved(Boolean approved) {
        isApproved = approved;
    }
}

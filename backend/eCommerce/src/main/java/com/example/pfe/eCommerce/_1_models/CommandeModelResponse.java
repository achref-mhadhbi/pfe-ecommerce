package com.example.pfe.eCommerce._1_models;

public class CommandeModelResponse {
    private ClientModel clientModel;
    private ProduitModel produitModel;
    private Integer quantity;

    public ClientModel getClientModel() {
        return clientModel;
    }

    public void setClientModel(ClientModel clientModel) {
        this.clientModel = clientModel;
    }

    public ProduitModel getProduitModel() {
        return produitModel;
    }

    public void setProduitModel(ProduitModel produitModel) {
        this.produitModel = produitModel;
    }

    public Integer getQuantity() {
        return quantity;
    }

    public void setQuantity(Integer quantity) {
        this.quantity = quantity;
    }
}

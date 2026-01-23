package com.example.pfe.eCommerce._1_models;


import jakarta.persistence.*;

@Entity
@Table(name="LIVREURS")
public class LivreurModel {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name="PRODUIT_ID")
    private Long id;
    private String nom;
    private  String prenom;
    private Long numTel ;
    private String mail;
public LivreurModel(){}
    public LivreurModel( String nom, String prenom, Long numTel, String mail) {
        this.nom = nom;
        this.prenom = prenom;
        this.numTel = numTel;
        this.mail = mail;
    }


    public Long getId() {
        return id;
    }


    public String getNom() {
        return nom;
    }

    public void setNom(String nom) {
        this.nom = nom;
    }

    public String getPrenom() {
        return prenom;
    }

    public void setPrenom(String prenom) {
        this.prenom = prenom;
    }

    public Long getNumTel() {
        return numTel;
    }

    public void setNumTel(Long numTel) {
        this.numTel = numTel;
    }

    public String getMail() {
        return mail;
    }

    public void setMail(String mail) {
        this.mail = mail;
    }
}

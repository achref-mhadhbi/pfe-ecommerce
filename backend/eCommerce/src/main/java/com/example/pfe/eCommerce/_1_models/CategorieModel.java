package com.example.pfe.eCommerce._1_models;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name="CATEGORIES")
public class CategorieModel {

@Id
@GeneratedValue(strategy=GenerationType.AUTO)
@Column(name="CATEGORIE_ID")
private Long id;
private String nom;
private String description;


public CategorieModel() {
	
}


public CategorieModel(String nom, String description) {
	
	this.nom = nom;
	this.description = description;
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


public String getDescription() {
	return description;
}


public void setDescription(String description) {
	this.description = description;
}


@Override
public String toString() {
	return "CategorieModel [id=" + id + ", nom=" + nom + ", description=" + description + "]";
}
	
	
	






















}

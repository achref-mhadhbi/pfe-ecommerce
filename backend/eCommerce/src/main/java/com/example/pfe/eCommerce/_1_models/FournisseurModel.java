package com.example.pfe.eCommerce._1_models;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;


@Entity
@Table(name="FOURNISSEURS")
public class FournisseurModel {

	@Id
	@GeneratedValue(strategy = GenerationType.AUTO)
	@Column(name="FOURNISSEUR_ID")
	private Long id;
	private String nom;
	private String description;
	@Column(length=1000)
	private String logo;

	
	public FournisseurModel() {
		
	}


	public FournisseurModel(String nom, String description, String logo) {
		this.nom = nom;
		this.description = description;
		this.logo = logo;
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


	public String getLogo() {
		return logo;
	}


	public void setLogo(String logo) {
		this.logo = logo;
	}





	@Override
	public String toString() {
		return "FournisseurModel [id=" + id + ", nom=" + nom + ", description=" + description + ", logo=" + logo
				+  "]";
	}
	
	
	
	
}

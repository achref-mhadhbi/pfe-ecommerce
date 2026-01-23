package com.example.pfe.eCommerce._1_models;



import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;



@Entity
@Table(name="PRODUITS")


public class ProduitModel {
@Id
@GeneratedValue(strategy = GenerationType.AUTO)
@Column(name="PRODUIT_ID")
private Long id;
private String nom;
private String ref;
private String description;
private  String fiche;
@Column(length=1000)
private String image;
@ManyToOne
@JoinColumn(name = "CATEGORIE_ID")
private CategorieModel categorie;
@ManyToOne
@JoinColumn(name = "FOURNISSEUR_ID") 
private FournisseurModel fournisseur;
private int quantite;
private double prix_achat;
private double prix_vente_ht;
private double tva;

	public ProduitModel() {

	}
	public ProduitModel(String nom, String ref, String description, String fiche, String image, CategorieModel categorie, FournisseurModel fournisseur, int quantite, double prix_achat, double prix_vente_ht, double tva) {
		this.nom = nom;
		this.ref = ref;
		this.description = description;
		this.fiche = fiche;
		this.image = image;
		this.categorie = categorie;
		this.fournisseur = fournisseur;
		this.quantite = quantite;
		this.prix_achat = prix_achat;
		this.prix_vente_ht = prix_vente_ht;
		this.tva = tva;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public void setNom(String nom) {
		this.nom = nom;
	}

	public void setRef(String ref) {
		this.ref = ref;
	}

	public void setDescription(String description) {
		this.description = description;
	}

	public void setFiche(String fiche) {
		this.fiche = fiche;
	}

	public void setImage(String image) {
		this.image = image;
	}

	public void setCategorie(CategorieModel categorie) {
		this.categorie = categorie;
	}

	public void setFournisseur(FournisseurModel fournisseur) {
		this.fournisseur = fournisseur;
	}

	public void setQuantite(int quantite) {
		this.quantite = quantite;
	}

	public void setPrix_achat(double prix_achat) {
		this.prix_achat = prix_achat;
	}

	public void setPrix_vente_ht(double prix_vente_ht) {
		this.prix_vente_ht = prix_vente_ht;
	}

	public void setTva(double tva) {
		this.tva = tva;
	}

	public Long getId() {
		return id;
	}

	public String getNom() {
		return nom;
	}

	public String getRef() {
		return ref;
	}

	public String getDescription() {
		return description;
	}

	public String getFiche() {
		return fiche;
	}

	public String getImage() {
		return image;
	}

	public CategorieModel getCategorie() {
		return categorie;
	}

	public FournisseurModel getFournisseur() {
		return fournisseur;
	}

	public int getQuantite() {
		return quantite;
	}

	public double getPrix_achat() {
		return prix_achat;
	}

	public double getPrix_vente_ht() {
		return prix_vente_ht;
	}

	public double getTva() {
		return tva;
	}


}
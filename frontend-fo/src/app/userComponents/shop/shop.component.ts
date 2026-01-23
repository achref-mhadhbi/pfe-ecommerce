import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { CategorieService } from 'src/app/services/categorie.service';
import { ProduitService } from 'src/app/services/produit.service';
import { ProduitDetailComponent } from '../produit-detail/produit-detail.component';
import Swal from 'sweetalert2';
import { HeaderComponent } from '../header/header.component';
import { FournisseurService } from 'src/app/services/fournisseur.service';

@Component({
  selector: 'app-shop',
  templateUrl: './shop.component.html',
  styleUrls: ['./shop.component.css']
})
export class ShopComponent implements OnInit {
  categories: any;
  produits: any;
  fournisseurs: any
  produit: any;  // Définir le produit ici
  id: any;
num:any=0


@ViewChild(HeaderComponent) headerComponent!: HeaderComponent;

  constructor(
    private router: Router,
    private categorieService: CategorieService,
    private produitService: ProduitService,
    private dialogRef: MatDialog,
    private fournisseurService : FournisseurService
  ) {}

  ngOnInit(): void {
    // Effectuez vos opérations ngOnInit ici

    // Rechargez le composant actuel
    this.router.navigateByUrl('/refresh', { skipLocationChange: true }).then(() => {
      this.router.navigate([this.router.url]);
    });

    this.getAllCategories();
    this.getAllProduits();
    this.getAllFournisseurs()
  }

  getAllCategories() {
    this.categorieService.getAllCategories().subscribe((data) => {
      this.categories = data;
      console.log(data);
    });
  }
  getAllFournisseurs() {
    this.fournisseurService.getAllFournisseurs().subscribe((data) => {
      this.fournisseurs = data;
      console.log(data);
    });
  }

  getAllProduits() {
    this.produitService.getAllProduits().subscribe((data) => {
      this.produits = data;
      console.log(data);
    });
  }

  openDetailProduct(id: any) {
    this.produitService.getPrdouitById(id).subscribe((data) => {
      this.produit = data;
    });

    if (this.produit != null) {
      this.dialogRef.open(ProduitDetailComponent, {
        data: this.produit,
      });
    }
  }

  addProductToCart(id: any) {
    // Récupérez le produit par ID avant d'ajouter au panier
    this.produitService.getPrdouitById(id).subscribe((data) => {
      let T = JSON.parse(localStorage.getItem('produitsInCart') || '[]');
      T.push(data);  // Ajoutez le produit récupéré par ID
      localStorage.setItem('produitsInCart', JSON.stringify(T));
    });
    Swal.fire({
      title: 'Produit ajouté au panier',
      icon: 'success',
      timer: 2000, // Fermer après 2000 millisecondes (2 secondes)
      showConfirmButton: false, // Masquer le bouton "OK"
    });
  }
  addProductToFavoris(id: any) {
    // Récupérez le produit par ID avant d'ajouter au panier
    this.produitService.getPrdouitById(id).subscribe((data) => {
      let T = JSON.parse(localStorage.getItem('produitsInFavoris') || '[]');
      T.push(data);  // Ajoutez le produit récupéré par ID
      localStorage.setItem('produitsInFavoris', JSON.stringify(T));
      
    });

    Swal.fire({
      title: 'Produit ajouté aux favoris',
      icon: 'success',
      timer: 2000,
      showConfirmButton: false, // Masquer le bouton "OK"
    })   

    

  }
  productByCategory(category:any){
    console.log(category.nom);
    
    this.produitService.getProduitByCategory(category.nom).subscribe((data) => {
      this.produits = data
      
  }
    )}  

    productByFournisseur(fournisseur:any){
      console.log(fournisseur);
      
      this.produitService.getProduitByFournisseur(fournisseur.nom).subscribe((data) => {
        this.produits = data
        console.log(data);
        
        
    }
      )
    }
  
}

import { Component,Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { Produit } from 'src/app/services/produit';
import { ProduitService } from 'src/app/services/produit.service';

@Component({
  selector: 'app-produit-detail',
  templateUrl: './produit-detail.component.html',
  styleUrls: ['./produit-detail.component.css']
})
export class ProduitDetailComponent {
produit!:any

constructor(private activateRoute: ActivatedRoute,private router:Router,private dialogRef: MatDialogRef<ProduitDetailComponent>, @Inject(MAT_DIALOG_DATA) public data: Produit, private produitService:ProduitService
) {}



ngOnInit(): void {
  this.produit = this.data;
  console.log(this.produit);
  
}
addProductToCart(id: any) {
    // Récupérez le produit par ID avant d'ajouter au panier
    this.produitService.getPrdouitById(id).subscribe((data) => {
      let T = JSON.parse(localStorage.getItem('produitsInCart') || '[]');
      T.push(data);  // Ajoutez le produit récupéré par ID
      localStorage.setItem('produitsInCart', JSON.stringify(T));
    });
  }
  addProductToFavoris(id: any) {
    // Récupérez le produit par ID avant d'ajouter au panier
    this.produitService.getPrdouitById(id).subscribe((data) => {
      let T = JSON.parse(localStorage.getItem('produitsInFavoris') || '[]');
      T.push(data);  // Ajoutez le produit récupéré par ID
      localStorage.setItem('produitsInFavoris', JSON.stringify(T));
    });
  }


  fermerModal(): void {
    this.produit = null;
    this.dialogRef.close();
    const currentUrl = this.router.url;
    this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
      this.router.navigate([currentUrl]);
    });
  }
}

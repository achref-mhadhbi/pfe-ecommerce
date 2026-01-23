import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { FormGroup } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { ProduitService } from 'src/app/services/produit.service';
import { Produit } from 'src/app/services/produit';
import Swal from 'sweetalert2';
import { CategorieService } from 'src/app/services/categorie.service';
import { FournisseurService } from 'src/app/services/fournisseur.service';

@Component({
  selector: 'app-modifier-produit-form',
  templateUrl: './modifier-produit-form.component.html',
  styleUrls: ['./modifier-produit-form.component.css']
})
export class ModifierProduitFormComponent {
  categories : any
  fournisseurs:any
  produit: any;
  ajouterProduitForm!:FormGroup;
  constructor(private dialogRef: MatDialogRef<ModifierProduitFormComponent>,private activateRoute: ActivatedRoute,private router:Router,private produitService:ProduitService, @Inject(MAT_DIALOG_DATA) public data: Produit,private categorieService: CategorieService ,private fournisseurService:FournisseurService) {}
  
  ngOnInit(): void {
    this.produit = this.data;

    this.categorieService.getAllCategories().subscribe((response=>{
      this.categories = response;
      console.log(this.categories);
    }))
        this.fournisseurService.getAllFournisseurs().subscribe((response=>{
          this.fournisseurs = response;
          console.log(this.fournisseurs);
        }))
    
    }

  editerProduit(){
    this.produitService.editProduit(this.produit).subscribe(
      (response)=>{
        console.log('produit ajouté',response)
        // this.router.navigate(['tableProduits'])
      }
    )
    // this.produit = null;
    Swal.fire({
      title: 'Produit modifié avec succès!',
      icon: 'success',
      showConfirmButton: false, // Masquer le bouton "OK"
    });
    this.dialogRef.close();
    const currentUrl = this.router.url;
    this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
      this.router.navigate([currentUrl]);
    });
    
    }
}

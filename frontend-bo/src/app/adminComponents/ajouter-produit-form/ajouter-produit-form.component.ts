import { Component,OnInit,Input } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { CategorieService } from 'src/app/services/categorie.service';
import { Produit } from 'src/app/services/produit';
import { ProduitService } from 'src/app/services/produit.service';
import { FournisseurService } from 'src/app/services/fournisseur.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-ajouter-produit-form',
  templateUrl: './ajouter-produit-form.component.html',
  styleUrls: ['./ajouter-produit-form.component.css']
})
export class AjouterProduitFormComponent implements OnInit {

  nom: string=""
  reference: string=""
  description: string=""
  fiche:string=""
  image: string=""
  categorie: string=""
  fournisseur: string=""
  quantite: number=0
  prix_achat: number=0
  prix_vente: number=0
  tva:number=0
  categories : any
  fournisseurs:any

produit!:Produit;
id:any;
ajouterProduitForm!:FormGroup;
@Input() mode!: string;

constructor(private dialogRef: MatDialogRef<AjouterProduitFormComponent>,private activateRoute: ActivatedRoute,private router:Router,private produitService:ProduitService,private categorieService: CategorieService ,private fournisseurService:FournisseurService) {}
ngOnInit(): void {
this.categorieService.getAllCategories().subscribe((response=>{
  this.categories = response;
  console.log(this.categories);
}))
    this.fournisseurService.getAllFournisseurs().subscribe((response=>{
      this.fournisseurs = response;
      console.log(this.fournisseurs);
    }))

}


ajouterProduit(){
  let product = {
    id : this.id,
    nom : this.nom,
    ref : this.reference,
    description : this.description,
    fiche : this.fiche,
    image : this.image,
    categorie : {
      nom: this.categorie
    },
    fournisseur: {
      nom: this.fournisseur
    },
    quantite: this.quantite,
    prix_achat: this.prix_achat,
    prix_vente_ht : this.prix_vente,
    tva:this.tva

  }
  console.log(product);
  this.produitService.addProduit(product).subscribe(
    () => {
      // Afficher SweetAlert après le succès
      Swal.fire({
        title: 'Produit ajouté avec succès!',
        icon: 'success',
        showConfirmButton:false,
            }).then(() => {
        // Fermer la modale après l'alerte
        this.dialogRef.close();

        // Recharger la page (ou actualiser la liste des produits)
        window.location.reload();
      });
    }
  );
  
 
  
  
}










}

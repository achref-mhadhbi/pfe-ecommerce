import { Component } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { CategorieService } from 'src/app/services/categorie.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-ajouter-categorie-form',
  templateUrl: './ajouter-categorie-form.component.html',
  styleUrls: ['./ajouter-categorie-form.component.css']
})
export class AjouterCategorieFormComponent {
  nom=""
  description = ""
  ajouterCategorieForm!:FormGroup;
  constructor( private categorieService: CategorieService,private dialogRef: MatDialogRef<AjouterCategorieFormComponent>,){
    
  }

  onAdd(){
    let categorie = {
      nom : this.nom,
      description: this.description
    }
    this.categorieService.addCategorie(categorie).subscribe((response =>{
      console.log("Ajout de la catégorie réussi"+ response)
    }))

    Swal.fire({
      title: 'Catégorie ajoutée avec succès!',
      icon: 'success',
       // Fermer après 2000 millisecondes (2 secondes)
      showConfirmButton:false, // Masquer le bouton "OK"
    }).then(() => {
      // Fermer la modale après l'alerte
      this.dialogRef.close();

      // Recharger la page (ou actualiser la liste des produits)
      window.location.reload();
    });
    

  }
}

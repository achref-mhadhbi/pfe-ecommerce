import { Component } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { FournisseurService } from 'src/app/services/fournisseur.service';
import Swal from 'sweetalert2';
@Component({
  selector: 'app-ajouter-fournisseur-form',
  templateUrl: './ajouter-fournisseur-form.component.html',
  styleUrls: ['./ajouter-fournisseur-form.component.css']
})
export class AjouterFournisseurFormComponent {
  nom=""
  description = ""
  logo=""
  ajouterFournisseurForm!:FormGroup;
  constructor(private fournisseurService:FournisseurService,private dialogRef: MatDialogRef<AjouterFournisseurFormComponent>){}
 
  onAdd(){
    let fournisseur={
      nom : this.nom,
      description: this.description,
      logo:this.logo,

    }
    this.fournisseurService.addFournisseur(fournisseur).subscribe((response =>{
      console.log("Ajout de fournisseur réussi"+ response)
    }))
    Swal.fire({
      title: 'Fournisseur ajouté avec succès!',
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

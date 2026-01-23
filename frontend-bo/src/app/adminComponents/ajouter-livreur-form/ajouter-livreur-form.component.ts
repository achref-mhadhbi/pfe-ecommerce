import { Component } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { LivreurService } from 'src/app/services/livreur.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-ajouter-livreur-form',
  templateUrl: './ajouter-livreur-form.component.html',
  styleUrls: ['./ajouter-livreur-form.component.css']
})
export class AjouterLivreurFormComponent {
  nom="";
  prenom=""
  numTel=null
  mail=""
  ajouterLivreurForm!:FormGroup

  constructor(private livreurService:LivreurService,private dialogRef: MatDialogRef<AjouterLivreurFormComponent>,){}
  onAdd(){
    let livreur={
      nom:this.nom,
      prenom:this.prenom,
      numTel:this.numTel,
      mail:this.mail
    }
    this.livreurService.addLivreur(livreur).subscribe((data =>{
      console.log("Ajout de livreur réussi"+ data)
    }))
    Swal.fire({
      title: 'Livreur ajouté avec succès!',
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

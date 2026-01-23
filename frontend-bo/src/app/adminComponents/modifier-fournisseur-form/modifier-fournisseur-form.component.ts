import { Component,Inject } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ModifierProduitFormComponent } from '../modifier-produit-form/modifier-produit-form.component';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { FournisseurService } from 'src/app/services/fournisseur.service';
import { Fournisseur } from 'src/app/services/fournisseur';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-modifier-fournisseur-form',
  templateUrl: './modifier-fournisseur-form.component.html',
  styleUrls: ['./modifier-fournisseur-form.component.css']
})
export class ModifierFournisseurFormComponent {
fournisseur:any;
ajouterFournisseurForm!:FormGroup
constructor(private dialogRef: MatDialogRef<ModifierProduitFormComponent>,private activateRoute: ActivatedRoute,private router:Router,private fournisseurService:FournisseurService, @Inject(MAT_DIALOG_DATA) public data: Fournisseur) {}

ngOnInit(): void {
  this.fournisseur = this.data;
}

editerFournisseur(){
  this.fournisseurService.editFournisseur(this.fournisseur).subscribe(
    (response)=>{
      console.log('fournisseur modifié',response)
      // this.router.navigate(['tableFournisseur'])
    }
  )
  this.fournisseur = null;
  Swal.fire({
    title: 'Fournisseur modifié avec succès!',
    icon: 'success',
    timer: 2000, // Fermer après 2000 millisecondes (2 secondes)
    showConfirmButton: false, // Masquer le bouton "OK"
  });
  this.dialogRef.close();
  const currentUrl = this.router.url;
  this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
    this.router.navigate([currentUrl]);
  });
  
  
  }


}

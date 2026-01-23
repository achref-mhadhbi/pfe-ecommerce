import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { FormGroup } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { Categorie } from 'src/app/services/categorie';
import { CategorieService } from 'src/app/services/categorie.service';
import Swal from 'sweetalert2';
@Component({
  selector: 'app-modifier-categorie-form',
  templateUrl: './modifier-categorie-form.component.html',
  styleUrls: ['./modifier-categorie-form.component.css']
})
export class ModifierCategorieFormComponent {
categorie :any;
ajouterCategorieForm!:FormGroup
constructor(private dialogRef: MatDialogRef<ModifierCategorieFormComponent>,private activateRoute: ActivatedRoute,private router:Router,private categorieService:CategorieService, @Inject(MAT_DIALOG_DATA) public data: Categorie) {}
ngOnInit(): void {
  this.categorie = this.data;
}
editerCategorie(){
  this.categorieService.editCategorie(this.categorie).subscribe(
    (response)=>{
      console.log('categorie ajouté',response)
      // this.router.navigate(['tableCategories'])
    }
  )
  this.categorie = null;
  Swal.fire({
    title: 'Catégorie modifiée avec succès!',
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

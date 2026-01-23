import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { AjouterCategorieFormComponent } from '../ajouter-categorie-form/ajouter-categorie-form.component'; 
import { Router } from '@angular/router';
import { CategorieService } from 'src/app/services/categorie.service';

import { ModifierCategorieFormComponent } from '../modifier-categorie-form/modifier-categorie-form.component';
import Swal from 'sweetalert2';
@Component({
  selector: 'app-table-categories',
  templateUrl: './table-categories.component.html',
  styleUrls: ['./table-categories.component.css']
})
export class TableCategoriesComponent {
  categories!: any
  categorie!:object;
  constructor( private router: Router, private dialogRef:MatDialog, private categorieService: CategorieService ){}
  ngOnInit():void{
    this.categorieService.getAllCategories().subscribe((response)=>{
      this.categories = response;
      console.log(this.categories);
      
    })
  }

  openAddCategorieForm(){
    this.dialogRef.open(AjouterCategorieFormComponent,{
     width:'auto',height:'auto' 
     
    });
  }

  openEditCategorieForm(id:any) {
    this.categorieService.getCategroieById(id).subscribe( data => {
      this.categorie = data;
    })
    if(this.categorie!= null ){
      console.log(this.categorie);
      
      this.dialogRef.open(ModifierCategorieFormComponent, {
        data: this.categorie,
      });
      
    }
    
  
   
    // console.log("walid")
    // console.log(this.produit);
  }
  
  
  getAllCategories() {
    this.categorieService.getAllCategories().subscribe((data) => {
      this.categorie = data;
      console.log(data);
      
    });

    // this.produits=JSON.parse(localStorage.getItem("produits") || '[]')
  }


deleteCategorie(id: any) {
    this.categorieService.deleteCategorieById(id).subscribe( data => {
      console.log(data);
      this.getAllCategories();
      window.location.reload()
    })
  }


  confirmDelete(id: any): void {
    Swal.fire({
      title: 'Confirmer la suppression?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Supprimer',
      cancelButtonText: 'Annuler',
    }).then((result) => {
      if (result.isConfirmed) {
        this.deleteCategorie(id);
      }
    });
  }


}


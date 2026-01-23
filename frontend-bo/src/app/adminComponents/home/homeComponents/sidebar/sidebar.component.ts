import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { AjouterProduitFormComponent } from 'src/app/adminComponents/ajouter-produit-form/ajouter-produit-form.component';
import { AjouterCategorieFormComponent } from 'src/app/adminComponents/ajouter-categorie-form/ajouter-categorie-form.component';
import { AjouterFournisseurFormComponent } from 'src/app/adminComponents/ajouter-fournisseur-form/ajouter-fournisseur-form.component';
import { AjouterLivreurFormComponent } from 'src/app/adminComponents/ajouter-livreur-form/ajouter-livreur-form.component';
@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent {

  constructor( private router: Router, private dialogRef:MatDialog ){}


  openAddProductForm(){
    this.dialogRef.open(AjouterProduitFormComponent,{
     width:'auto',height:'auto' 
     
    });
  }

  openAddCategorieForm(){
    this.dialogRef.open(AjouterCategorieFormComponent,{
     width:'auto',height:'auto' 
     
    });
  }
  openAddFournisseurForm(){
    this.dialogRef.open(AjouterFournisseurFormComponent,{
     width:'auto',height:'auto' 
     
    });
  }
  openAddLivreurForm(){
    this.dialogRef.open(AjouterLivreurFormComponent,{
     width:'auto',height:'auto' 
     
    });
  }
}

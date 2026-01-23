import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { AjouterFournisseurFormComponent } from '../ajouter-fournisseur-form/ajouter-fournisseur-form.component';
import { Router } from '@angular/router';
import { DetailFournisseurModalComponent } from '../detail-fournisseur-modal/detail-fournisseur-modal.component';
import { FournisseurService } from 'src/app/services/fournisseur.service';
import { ModifierFournisseurFormComponent } from '../modifier-fournisseur-form/modifier-fournisseur-form.component';
import Swal from 'sweetalert2';
@Component({
  selector: 'app-table-fournisseurs',
  templateUrl: './table-fournisseurs.component.html',
  styleUrls: ['./table-fournisseurs.component.css']
})
export class TableFournisseursComponent {

  fournisseurs!:any
  fournisseur!:object
  constructor( private router: Router, private dialogRef:MatDialog ,private fournisseurService:FournisseurService){}
  ngOnInit():void{
    this.fournisseurService.getAllFournisseurs().subscribe((response)=>{
      this.fournisseurs = response;
      console.log(this.fournisseur);
      
    })
  }

  openAddFournisseurForm(){
    this.dialogRef.open(AjouterFournisseurFormComponent,{
     width:'auto',height:'auto' 
     
    });
  }


  


  getAllFournisseurs() {
    this.fournisseurService.getAllFournisseurs().subscribe((data) => {
      this.fournisseurs = data;
      console.log(data);
      
    });

  }

  deleteFournisseur(id: any) {
    this.fournisseurService.deleteFournisseurById(id).subscribe( data => {
      console.log(data);
      this.getAllFournisseurs();
    })
  }

  openEditFournisseurForm(id:any) {
    this.fournisseurService.getFournisseurById(id).subscribe( data => {
      this.fournisseur = data;
    })
    if(this.fournisseur!= null ){
      console.log(this.fournisseur);
      
      this.dialogRef.open(ModifierFournisseurFormComponent, {
        data: this.fournisseur,
      });
      
    }
    
  
   
   
  }


  openDetailFournisseurModal(id:any) {
    this.fournisseurService.getFournisseurById(id).subscribe( data => {
      this.fournisseur = data;
    })
    if(this.fournisseur!= null ){
      this.dialogRef.open(DetailFournisseurModalComponent, {
        data: this.fournisseur,
      });
  }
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
        this.deleteFournisseur(id);
      }
    });
  }


}

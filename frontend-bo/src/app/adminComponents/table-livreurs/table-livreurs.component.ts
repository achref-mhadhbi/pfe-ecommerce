import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { AjouterLivreurFormComponent } from '../ajouter-livreur-form/ajouter-livreur-form.component';
import { LivreurService } from 'src/app/services/livreur.service';
import { ModifierLivreurFormComponent } from '../modifier-livreur-form/modifier-livreur-form.component';
import Swal from 'sweetalert2';
@Component({
  selector: 'app-table-livreurs',
  templateUrl: './table-livreurs.component.html',
  styleUrls: ['./table-livreurs.component.css']
})
export class TableLivreursComponent {
  livreurs!:any
  livreur!:object
  constructor( private router: Router, private dialogRef:MatDialog,private livreurService: LivreurService ){}
  ngOnInit():void{
    this.getAllLivreurs()
  }

  openAddLivreurForm(){
    this.dialogRef.open(AjouterLivreurFormComponent,{
     width:'auto',height:'auto' 
     
    });
  }

  getAllLivreurs() {
    this.livreurService.getAllLivreurs().subscribe((data) => {
      this.livreurs = data;
      console.log(data);
      
    });

  }
  deleteLivreur(id: any) {
    this.livreurService.deleteLivreurById(id).subscribe( data => {
      console.log(data);
      this.getAllLivreurs();
    })
  }


  openEditFournisseurForm(id:any) {
    this.livreurService.getLivreurById(id).subscribe( data => {
      this.livreur = data;
    })
    if(this.livreur!= null ){
      console.log(this.livreur);
      
      this.dialogRef.open(ModifierLivreurFormComponent, {
        data: this.livreur,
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
        this.deleteLivreur(id);
      }
    });
  }
}

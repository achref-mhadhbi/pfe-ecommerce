import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { AvoirRecuCommandeComponent } from '../avoir-recu-commande/avoir-recu-commande.component'; 
import { Router } from '@angular/router';
@Component({
  selector: 'app-table-commandes-expediees',
  templateUrl: './table-commandes-expediees.component.html',
  styleUrls: ['./table-commandes-expediees.component.css']
})
export class TableCommandesExpedieesComponent {


  constructor( private router: Router, private dialogRef:MatDialog ){}


  openAvoirRecuCommandeModal(){
    this.dialogRef.open(AvoirRecuCommandeComponent,{
     width:'auto',height:'auto' 
     
    });
  }


}

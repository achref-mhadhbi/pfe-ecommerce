import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ApprouverCommandeModalComponent } from '../approuver-commande-modal/approuver-commande-modal.component';  
import { Router } from '@angular/router';
import { CommandeService } from 'src/app/services/commande.service';
@Component({
  selector: 'app-table-commandes-en-attente',
  templateUrl: './table-commandes-en-attente.component.html',
  styleUrls: ['./table-commandes-en-attente.component.css']
})
export class TableCommandesEnAttenteComponent {

commands:any
command:any

  constructor( private router: Router, private dialogRef:MatDialog  , private service:CommandeService){}
  ngOnInit(): void {
    this.getAllCommands()
  }

  openApprouverCommandeModal(){
    this.dialogRef.open(ApprouverCommandeModalComponent,{
     width:'auto',height:'auto' 
     
    });
  }
  deleteCommande(){
    
  }



getAllCommands(){
return this.service.getAllCommands().subscribe((data)=>{this.commands=data
  console.log(this.commands);
  
});
}



}

import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { ProduitDetailComponent } from 'src/app/userComponents/produit-detail/produit-detail.component';

@Component({
  selector: 'app-fournisseurs',
  templateUrl: './fournisseurs.component.html',
  styleUrls: ['./fournisseurs.component.css']
})
export class FournisseursComponent {


  constructor( private router: Router, private dialogRef:MatDialog ){}

  openDetailProduct(){
    this.dialogRef.open(ProduitDetailComponent,{
     width:'auto',height:'auto' 
     
    });
  }
}

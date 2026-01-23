import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';

import { Router } from '@angular/router';
import { ProduitDetailComponent } from 'src/app/userComponents/produit-detail/produit-detail.component';
@Component({
  selector: 'app-new-products',
  templateUrl: './new-products.component.html',
  styleUrls: ['./new-products.component.css']
})
export class NewProductsComponent {
  constructor( private router: Router, private dialogRef:MatDialog ){}


  openDetailProduct(){
    this.dialogRef.open(ProduitDetailComponent,{
     width:'auto',height:'auto' 
     
    });
  }
navToShop(){
  this.router.navigate(['/shop']);
}
 
}

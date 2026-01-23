import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';

import { Router } from '@angular/router';
import { ProduitDetailComponent } from 'src/app/userComponents/produit-detail/produit-detail.component';
@Component({
  selector: 'app-best-sales',
  templateUrl: './best-sales.component.html',
  styleUrls: ['./best-sales.component.css']
})
export class BestSalesComponent {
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

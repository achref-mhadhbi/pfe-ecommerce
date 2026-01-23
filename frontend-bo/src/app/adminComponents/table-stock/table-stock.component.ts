import { Component,OnInit } from '@angular/core';
import { ProduitService } from 'src/app/services/produit.service';
import { Produit } from 'src/app/services/produit';
@Component({
  selector: 'app-table-stock',
  templateUrl: './table-stock.component.html',
  styleUrls: ['./table-stock.component.css']
})
export class TableStockComponent {
  produits: any = [];
  sortBy:any='';
  searchTerm: string = '';
  filteredProduits: any = [];
  produit:any
constructor(private produitService:ProduitService){}

ngOnInit(): void {
  this.getAllProduits();
}

  getAllProduits() {
    this.produitService.getAllProduits().subscribe((data) => {
      this.produits = data;
    });

    // this.produits=JSON.parse(localStorage.getItem("produits") || '[]')
  }
  filterByQuantity(items: any, minQuantity: number): any {
    // return items.filter((item: { quantity: number; }) => item.quantity >= minQuantity);
  }
  sortTable(){
    // this.produits = this.filterByQuantity(this.produits, 0);
    // console.log(this.filterByQuantity(this.produits, 0));
    
    
  }
  
  

}

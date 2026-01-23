import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ProduitService {
  produitURL:string="http://localhost:8080/api/produits/";
  constructor(private httpClient :HttpClient) { }     
  getAllProduits(){
    return this.httpClient.get(this.produitURL)
  }
  getPrdouitById(id:number){
    return this.httpClient.get(`${this.produitURL}${id}`)
  }
  getProduitByCategory(id:string){
    return this.httpClient.get(`${this.produitURL}category/${id}`)
  }
  getProduitByFournisseur(id:string){
    return this.httpClient.get(`${this.produitURL}fournisseur/${id}`)
  }


}

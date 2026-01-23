import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { TableProduitsComponent } from '../adminComponents/table-produits/table-produits.component';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProduitService {
  produitURL:string="http://localhost:8080/api/produits/";

  constructor(private httpClient :HttpClient) { }     

addProduit(produitObj:any){
  return this.httpClient.post(this.produitURL,produitObj)
}

editProduit(obj:any){
  return this.httpClient.put(this.produitURL,obj)
}

deleteProduitById(id:number){
return this.httpClient.delete(`${this.produitURL}${id}`)
}

getAllProduits(){
  return this.httpClient.get(this.produitURL)
}
getPrdouitById(id:number){
  return this.httpClient.get(`${this.produitURL}${id}`)
}

}

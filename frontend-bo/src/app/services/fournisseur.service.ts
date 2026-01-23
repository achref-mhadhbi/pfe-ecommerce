import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class FournisseurService {
  fournisseurURL:string="http://localhost:8080/api/fournisseurs/";

  constructor(private httpClient :HttpClient) { }


  addFournisseur(obj:any){
    return this.httpClient.post(this.fournisseurURL,obj)
  }
  
  editFournisseur(obj:any){
    return this.httpClient.put(this.fournisseurURL,obj)
  }
  
  deleteFournisseurById(id:number){
  return this.httpClient.delete(`${this.fournisseurURL}${id}`)
  }
  
  getAllFournisseurs(){
    return this.httpClient.get(this.fournisseurURL)
  }
  getFournisseurById(id:number){
    return this.httpClient.get(`${this.fournisseurURL}${id}`)
  }
}

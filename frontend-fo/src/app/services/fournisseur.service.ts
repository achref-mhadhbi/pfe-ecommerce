import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class FournisseurService {
  fournisseurURL:string="http://localhost:8080/api/fournisseurs/";

  constructor(private httpClient :HttpClient) { }
  getAllFournisseurs(){
    return this.httpClient.get(this.fournisseurURL)
  }
  getFournisseurById(id:number){
    return this.httpClient.get(`${this.fournisseurURL}${id}`)
  }
}

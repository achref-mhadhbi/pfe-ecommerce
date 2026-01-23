import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CategorieService {

  categorieURL:string="http://localhost:8080/api/categories/";

  constructor(private httpClient :HttpClient) { }     

addCategorie(produitObj:any){
  return this.httpClient.post(this.categorieURL,produitObj)
}

editCategorie(obj:any){
  return this.httpClient.put(this.categorieURL,obj)
}

deleteCategorieById(id:number){
return this.httpClient.delete(`${this.categorieURL}${id}`)
}

getAllCategories(){
  return this.httpClient.get(this.categorieURL)
}
getCategroieById(id:number){
  return this.httpClient.get(`${this.categorieURL}${id}`)
}
}

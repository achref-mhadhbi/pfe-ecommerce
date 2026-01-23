import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CategorieService {
  categorieURL:string="http://localhost:8080/api/categories/";
  constructor(private httpClient :HttpClient) { }     

  getAllCategories(){
    return this.httpClient.get(this.categorieURL)
  }
  getCategroieById(id:number){
    return this.httpClient.get(`${this.categorieURL}${id}`)
  }

}

import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LivreurService {
livreurUrl:string="http://localhost:8080/api/livreurs/";
  constructor(private httpClient:HttpClient) { }
addLivreur(obj:any){
  return this.httpClient.post(this.livreurUrl,obj);
}

deleteLivreurById(id:number){
  return this.httpClient.delete(`${this.livreurUrl}${id}`)
  }

getAllLivreurs(){
  return this.httpClient.get(this.livreurUrl)
}
  editLivreur(obj:any){
    return this.httpClient.put(this.livreurUrl,obj)
 
  }

  getLivreurById(id:number){
    return this.httpClient.get(`${this.livreurUrl}${id}`)
  }
}

import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ClientService {
  clientURL:string="http://localhost:8080/api/clients/";

  constructor(private httpClient :HttpClient) { }
  

  register(obj:any){
    return this.httpClient.post(this.clientURL+ "register",obj)
  }
  login(obj:any):any{
    return this.httpClient.post(this.clientURL+ "login",obj)
  }
 
}

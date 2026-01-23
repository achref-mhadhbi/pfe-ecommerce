import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ClientService {
  clientURL:string="http://localhost:8080/api/clients/";
  constructor(private httpClient :HttpClient) { }

getAllClients(){
  return this.httpClient.get(this.clientURL)
}


getClientById(id:number){
 return this.httpClient.get(`${this.clientURL}${id}`)
}


deleteClientById(id:number){
  return this.httpClient.delete(`${this.clientURL}${id}`)
  }
}

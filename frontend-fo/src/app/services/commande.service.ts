import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CommandeService {
  clientURL:string="http://localhost:8080/api/commands/";

  constructor(private httpClient :HttpClient) { }

  addCommand(obj:any){
    return this.httpClient.post(this.clientURL,obj)

  }
}

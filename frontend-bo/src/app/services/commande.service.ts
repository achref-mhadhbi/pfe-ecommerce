import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CommandeService {
  commandetURL:string="http://localhost:8080/api/commands/";

  constructor(private httpClient :HttpClient) { }



  getAllCommands(){
    return this.httpClient.get(this.commandetURL)

  }
  deleteCommande(){
    return this.httpClient.delete(this.commandetURL)
  }
}

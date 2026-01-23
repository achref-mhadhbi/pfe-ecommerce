import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class MessageService {

  messageUrl:string="http://localhost:8080/api/messages/";
  constructor(private httpClient:HttpClient) { }
  deleteMessageById(id:number){
    return this.httpClient.delete(`${this.messageUrl}${id}`)
    }
  
  getAllMessages(){
    return this.httpClient.get(this.messageUrl)
  }
    
  
    getMessageById(id:number){
      return this.httpClient.get(`${this.messageUrl}${id}`)
    }
}

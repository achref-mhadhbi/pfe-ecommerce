import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class MessageService {

  messageUrl:string="http://localhost:8080/api/messages/";
  constructor(private httpClient:HttpClient) { }
addMessage(obj:any){
  return this.httpClient.post(this.messageUrl,obj);
}


}

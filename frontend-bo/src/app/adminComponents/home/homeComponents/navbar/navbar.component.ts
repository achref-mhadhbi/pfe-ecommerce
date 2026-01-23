import { Component } from '@angular/core';
import { MessageService } from 'src/app/services/message.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css'],
})
export class NavbarComponent {
  messages: any;
  constructor(private service: MessageService) {}
  ngOnInit(): void {
    this.getAllMessages()
  }

  getAllMessages() {
    this.service.getAllMessages().subscribe((data) => {
      this.messages = data;
    });
  }

  deleteMessageById(id:any){
    this.service.deleteMessageById(id).subscribe( data => {
      console.log(data);
      this.getAllMessages();
    })
  }
}

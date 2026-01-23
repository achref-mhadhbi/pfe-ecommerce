import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { MessageService } from 'src/app/services/message.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css'],
})
export class ContactComponent {
  messageForm!: FormGroup;
  nomPrenom: string = '';
  mail: string = '';
  tel: string = '';
  messageContent: string = '';

  constructor(private service: MessageService, private router: Router) {}

  sendMessage() {
    let message = {
      nomPrenom: this.nomPrenom,
      mail: this.mail,
      tel: this.tel,
      messageContent: this.messageContent,
    };

    this.service.addMessage(message).subscribe((data) => {
      console.log('Ajout de message réussi' + data);
    });
    Swal.fire({
      title: 'Message Envoyé! MERCI pour nous contacter',
      icon: 'success',
      // Fermer après 2000 millisecondes (2 secondes)
      showConfirmButton: false, // Masquer le bouton "OK"
    });
    this.reloadComponent();
  }
  reloadComponent() {
    // Get the current route
    const currentRoute = this.router.url;

    // Navigate to the same route
    this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
      this.router.navigate([currentRoute]);
    });
  }
}

import { Component } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-approuver-commande-modal',
  templateUrl: './approuver-commande-modal.component.html',
  styleUrls: ['./approuver-commande-modal.component.css']
})
export class ApprouverCommandeModalComponent {

constructor(private dialogRef: MatDialogRef<ApprouverCommandeModalComponent>){}
  approuverCommande(){
    Swal.fire({
      title: 'Commande approuvéé',
      icon: 'success',
      showConfirmButton: false, // Masquer le bouton "OK"
    });
    this.dialogRef.close();
  }
}

import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { AvoirRecuCommandeComponent } from '../avoir-recu-commande/avoir-recu-commande.component'; 
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-table-ventes-non-livrees',
  templateUrl: './table-ventes-non-livrees.component.html',
  styleUrls: ['./table-ventes-non-livrees.component.css']
})
export class TableVentesNonLivreesComponent {
  constructor( private router: Router, private dialogRef:MatDialog ){}


  openAvoirRecuCommandeModal(){
    this.dialogRef.open(AvoirRecuCommandeComponent,{
     width:'auto',height:'auto' 
     
    });
  }

  livreurApprouver() {
    // Utilisez SweetAlert2 pour afficher une alerte de confirmation
    Swal.fire({
      title: 'Confirmer la livraison?',
      text: 'Êtes-vous sûr de vouloir confirmer la livraison de cette commande?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'Oui, confirmer!',
      cancelButtonText: 'Annuler'
    }).then((result) => {
      if (result.isConfirmed) {
        // Si l'utilisateur clique sur "Oui, confirmer!", exécutez ici le code pour confirmer la livraison.
        // Par exemple, appelez une fonction pour marquer la commande comme livrée.
        this.marquerCommandeCommeLivre();  // appel lel focntion li mezlt mch makhdouma
      }
    });
  }
  marquerCommandeCommeLivre() { //mfonction hedhi mezlt mch makhdouma
    // Mettez votre logique ici pour marquer la commande comme livrée
    // Par exemple, appelez un service pour mettre à jour l'état de la commande
    console.log('Commande marquée comme livrée!');
  }
}

import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { DetailClientModalComponent } from '../detail-client-modal/detail-client-modal.component';
import { Router } from '@angular/router';
import { ClientService } from 'src/app/services/client.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-table-clients',
  templateUrl: './table-clients.component.html',
  styleUrls: ['./table-clients.component.css']
})
export class TableClientsComponent {
  clients:any
client:any

 
  constructor( private router: Router, private dialogRef:MatDialog ,private service:ClientService){}
  ngOnInit(): void {
    this.getAllClients()
  }



  // openDetailClientModal(id:any){
  //   console.log('xxxxx');
    
  //   this.service.getClientById(id).subscribe( data => {
  //     this.client = data;
  //   })
  //   if(this.client!= null ){
  //     this.dialogRef.open(DetailClientModalComponent, {
  //       data: this.client,
  //     });
  // }
  // }
  openDetailClientModal(){
    console.log('xxxxx');
    
    
      this.dialogRef.open(DetailClientModalComponent)
  }


  getAllClients(){
    return this.service.getAllClients().subscribe((data)=>{this.clients=data});
  }

  deleteClient(id: any) {
    this.service.deleteClientById(id).subscribe( data => {
      console.log(data);
      this.getAllClients();
    })
  }
  confirmDelete(id: any): void {
    Swal.fire({
      title: 'Confirmer la suppression?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Supprimer',
      cancelButtonText: 'Annuler',
    }).then((result) => {
      if (result.isConfirmed) {
        this.deleteClient(id);
      }
    });
  }

}

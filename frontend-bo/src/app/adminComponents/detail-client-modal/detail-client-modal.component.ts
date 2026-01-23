import { Component,Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Router } from '@angular/router';
import {client} from 'src/app/services/client'
@Component({
  selector: 'app-detail-client-modal',
  templateUrl: './detail-client-modal.component.html',
  styleUrls: ['./detail-client-modal.component.css']
})
export class DetailClientModalComponent {
client:any


  constructor(private dialogRef: MatDialogRef<DetailClientModalComponent>,@Inject(MAT_DIALOG_DATA) public data: client,private router:Router) {}

  ngOnInit(): void {
    this.client = this.data;
    console.log(this.client);
    
  }

  fermerModal(): void {
    
    this.client = null;
    this.dialogRef.close();
    const currentUrl = this.router.url;
    this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
      this.router.navigate([currentUrl]);
    });  }
}

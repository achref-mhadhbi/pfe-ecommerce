import { Component,Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { DetailProduitModalComponent } from '../detail-produit-modal/detail-produit-modal.component';
import { Fournisseur } from 'src/app/services/fournisseur';


@Component({
  selector: 'app-detail-fournisseur-modal',
  templateUrl: './detail-fournisseur-modal.component.html',
  styleUrls: ['./detail-fournisseur-modal.component.css']
})
export class DetailFournisseurModalComponent {
  fournisseur: any;
  constructor(private activateRoute: ActivatedRoute,private router:Router,private dialogRef: MatDialogRef<DetailProduitModalComponent>, @Inject(MAT_DIALOG_DATA) public data: Fournisseur
  ) {}


  ngOnInit(): void {
    this.fournisseur = this.data;
    console.log(this.fournisseur);
    
  }
  fermerModal(): void {
    this.fournisseur = null;
    this.dialogRef.close();
    const currentUrl = this.router.url;
    this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
      this.router.navigate([currentUrl]);
    });
  }
}

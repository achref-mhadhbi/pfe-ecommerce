import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatDialogRef } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { Produit } from 'src/app/services/produit';

@Component({
  selector: 'app-detail-produit-modal',
  templateUrl: './detail-produit-modal.component.html',
  styleUrls: ['./detail-produit-modal.component.css'],
})
export class DetailProduitModalComponent {
  produit: any;
  constructor(private activateRoute: ActivatedRoute,private router:Router,private dialogRef: MatDialogRef<DetailProduitModalComponent>, @Inject(MAT_DIALOG_DATA) public data: Produit
  ) {}
  ngOnInit(): void {
    this.produit = this.data;
    console.log(this.produit);
    
  }
  fermerModal(): void {
    this.produit = null;
    this.dialogRef.close();
    const currentUrl = this.router.url;
    this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
      this.router.navigate([currentUrl]);
    });
  }
}

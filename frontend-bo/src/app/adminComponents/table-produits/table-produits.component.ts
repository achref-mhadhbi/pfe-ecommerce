import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { AjouterProduitFormComponent } from '../ajouter-produit-form/ajouter-produit-form.component';
import { Router } from '@angular/router';
import { DetailProduitModalComponent } from '../detail-produit-modal/detail-produit-modal.component';
import { ProduitService } from 'src/app/services/produit.service';
import { ModifierProduitFormComponent } from '../modifier-produit-form/modifier-produit-form.component';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-table-produits',
  templateUrl: './table-produits.component.html',
  styleUrls: ['./table-produits.component.css'],
})
export class TableProduitsComponent implements OnInit {
  id: any;
  produits: any = [];
  produit!: object;

  constructor(
    private router: Router,
    private dialogRef: MatDialog,
    private produitService: ProduitService
  ) {}

  ngOnInit(): void {
    this.getAllProduits();
  }

  getAllProduits() {
    this.produitService.getAllProduits().subscribe((data) => {
      this.produits = data;
      console.log(data);
      
    });

    // this.produits=JSON.parse(localStorage.getItem("produits") || '[]')
  }

  deleteProduit(id: any) {
    this.produitService.deleteProduitById(id).subscribe( data => {
      console.log(data);
      this.getAllProduits();
    })
  }

  openAddProductForm() {
    this.dialogRef.open(AjouterProduitFormComponent, {
      width: 'auto',
      height: 'auto',
    });
  }

  openDetailProduitModal(id:any) {
    this.produitService.getPrdouitById(id).subscribe( data => {
      this.produit = data;
    })
    if(this.produit!= null ){
      this.dialogRef.open(DetailProduitModalComponent, {
        data: this.produit,
      });
  }
  }

  openEditProductForm(id:any) {
    this.produitService.getPrdouitById(id).subscribe( data => {
      this.produit = data;
    })
    if(this.produit!= null ){
      console.log(this.produit);
      
      this.dialogRef.open(ModifierProduitFormComponent, {
        data: this.produit,
      });
      
    }
    
  
   
    // console.log("walid")
    // console.log(this.produit);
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
        this.deleteProduit(id);
      }
    });
  }
}

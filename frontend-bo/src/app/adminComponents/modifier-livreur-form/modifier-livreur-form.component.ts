import { Component ,Inject} from '@angular/core';
import { FormGroup } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { LivreurService } from 'src/app/services/livreur.service';
import { livreur } from 'src/app/services/livreur';
import Swal from 'sweetalert2';
@Component({
  selector: 'app-modifier-livreur-form',
  templateUrl: './modifier-livreur-form.component.html',
  styleUrls: ['./modifier-livreur-form.component.css']
})
export class ModifierLivreurFormComponent {
livreur!:any
ajouterLivreurForm!:FormGroup

constructor(private dialogRef: MatDialogRef<ModifierLivreurFormComponent>,private activateRoute: ActivatedRoute,private router:Router,private livreurService:LivreurService, @Inject(MAT_DIALOG_DATA) public data: livreur) {}

ngOnInit(): void {
  this.livreur = this.data;
}


editerLivreur(){
  this.livreurService.editLivreur(this.livreur).subscribe(
    (response)=>{
      console.log('livreur modifié',response)
      // this.router.navigate(['tableFournisseur'])
    }
  )
  this.livreur = null;
  Swal.fire({
    title: 'Livreur modifié avec succès!',
    icon: 'success',
    timer: 2000, // Fermer après 2000 millisecondes (2 secondes)
    showConfirmButton: false, // Masquer le bouton "OK"
  });
  this.dialogRef.close();
  const currentUrl = this.router.url;
  this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
    this.router.navigate([currentUrl]);
  });
  
  
  }

}

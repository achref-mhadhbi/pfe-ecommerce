import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { ProfileFormComponent } from '../profile-form/profile-form.component';
import { ProfilePageComponent } from '../profile-page/profile-page.component';
import { FournisseurService } from 'src/app/services/fournisseur.service';
import { ProduitService } from 'src/app/services/produit.service';
@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {
  produits:any
  produitsInCart:any
  numProduitCart:any

  produitInFavoris:any
  numProduitFavoris:any
  fournisseurs!:any
  loggedUser: string|null =""
  num: number = 0;
constructor( private router: Router, private dialogRef:MatDialog,private fournisseurService:FournisseurService ,private produitService:ProduitService ){

}

ngOnInit(): void {
  this.loggedUser = localStorage.getItem("loggedUser")
  this.getAllFournisseurs();
  this.getFavorisProducts();
  this.getCartProducts()

}

getFavorisProducts(){
  
    
  this.produitInFavoris=JSON.parse(localStorage.getItem("produitsInFavoris") || '[]')
this.numProduitFavoris = this.produitInFavoris.length
console.log(this.numProduitFavoris);


}

getCartProducts(){
  this.produitsInCart=JSON.parse(localStorage.getItem("produitsInCart") || '[]')
this.numProduitCart=this.produitsInCart.length
}
openProfileForm(){
  this.dialogRef.open(ProfileFormComponent,{
   width:'700px',height:'auto'
   
  });
}
openProfilePage(){
  this.router.navigate(['clientPage'])
}

navToCart(){
  this.router.navigate(['cart'])
}

getAllFournisseurs() {
  this.fournisseurService.getAllFournisseurs().subscribe((data) => {
    this.fournisseurs = data;
    console.log(data);
    
  });
this.updateNum(1)
console.log('fromheader',this.num);

}
addProductToCart(id: any) {
  // Récupérez le produit par ID avant d'ajouter au panier
  this.produitService.getPrdouitById(id).subscribe((data) => {
    let T = JSON.parse(localStorage.getItem('produitsInCart') || '[]');
    T.push(data);  // Ajoutez le produit récupéré par ID
    localStorage.setItem('produitsInCart', JSON.stringify(T));
  });
}
deleteProduitFromFavoris(id:any){
  for(let i=0;i<this.produitInFavoris.length;i++){
      if(this.produitInFavoris[i].id===id){
        this.produitInFavoris.splice(i,1)
      }
    }
    localStorage.setItem("produitsInFavoris",JSON.stringify(this.produitInFavoris))
}
logout(){
  localStorage.removeItem("loggedUser")
  localStorage.setItem("isUserLogged", "false");

}
userLogged(){
  if(localStorage.getItem("isUserLogged") == "true"){
    return true
    
  }
  else{
    return false
    
  }
  
}
deleteProduitFromPanier(id:any){
  for(let i=0;i<this.produitsInCart.length;i++){
      if(this.produitsInCart[i].id===id){
        this.produitsInCart.splice(i,1)
      }
    }
    localStorage.setItem("produitsInCart",JSON.stringify(this.produitsInCart))
}

updateNum(value: number) {

 
  this.num += value;




}







}

import { Component,Input } from '@angular/core';
import { CommandeService } from 'src/app/services/commande.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-panier',
  templateUrl: './panier.component.html',
  styleUrls: ['./panier.component.css']
})
export class PanierComponent {
  quantities= [1,1,1,1,1,1,1,1,1,1]
  unitPrice = 20; // Set your unit price here
  totalPrice =0
  produitsInCart:any=[]
  isOnlinePayment = false; // New property to track payment method


ngOnInit(){
  this.totalPrice
  this.getCartProducts()

  

}

constructor(private service:CommandeService){}
  increment(id:number) {
    this.quantities[id]++;
    console.log(this.quantities);
    
  }

  decrement(id:number) {
    if (this.quantities[id] > 1) {
      this.quantities[id]--;
      // this.updateTotalPrice();

    }
  }

  updateTotalPrice() {
    // this.totalPrice = this.calculateTotalPrice();
  }

  calculateTotalPrice() {
    var result=0
    for(let index = 0; index < this.produitsInCart.length; index++){
      result = result +  this.produitsInCart[index].prix_vente_ht * (1+ this.produitsInCart[index].tva) * this.quantities[index]

    }
    return result +10
  }

  getCartProducts(){
    this.produitsInCart=JSON.parse(localStorage.getItem("produitsInCart") || '[]')
    
    
  
  }
 
  addCommande(){
    let commandes = []
    let user = localStorage.getItem("userEmail")
    console.log(this.produitsInCart);
    
    for(let i = 0; i < this.produitsInCart.length; i++){
      let commande = {
        "clientMail": user,
        "productName":this.produitsInCart[i].nom,
        "quantity": this.quantities[i]
      }
      console.log(i);
      
      commandes.push(commande)
      
      
    }
    console.log(commandes);
    
   

    this.service.addCommand(commandes).subscribe((response =>{
      console.log(response);
      
    }))
    Swal.fire({
      title: 'Commande envoyée',
      text: 'Votre commande a été envoyée avec succès!',
      icon: 'success',
      timer: 2000, // Auto-close after 2 seconds
    showConfirmButton: false,
    });
  }


  deleteProduitFromPanier(id:any){
    for(let i=0;i<this.produitsInCart.length;i++){
        if(this.produitsInCart[i].id===id){
          this.produitsInCart.splice(i,1)
        }
      }
      localStorage.setItem("produitsInCart",JSON.stringify(this.produitsInCart))
  }

  confirmOrder() {
    Swal.fire({
      title: 'Confirmer!',
      // text: `Il faut s'authetifier`,
            text: ' Veuillez confirmer la validation de votre commande.',
      // icon: 'warning',
      icon: 'info',
      showCancelButton: false,
    }).then((result) => {
      if (result.isConfirmed) {
        // Code à exécuter lors de la confirmation de la commande
        this.addCommande();
        
      } else if (result.dismiss === Swal.DismissReason.cancel) {
        // Code à exécuter lors de l'annulation de la commande
      }
    });
  }
  selectPaymentMethod(method: string) {
    this.isOnlinePayment = method === 'online';
  }
}

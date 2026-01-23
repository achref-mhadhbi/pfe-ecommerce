import { Component } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { ClientService } from 'src/app/services/client.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-profile-form',
  templateUrl: './profile-form.component.html',
  styleUrls: ['./profile-form.component.css']
})
export class ProfileFormComponent {
  nom =""
  prenom=""
  entreprise=""
  addresse=""
  codePostal=""
  tel=""
  mail=""
  password=""
  signUpPassword = ""
  confirmPassword=""
  signupForm! :FormGroup
  loginForm! :FormGroup

  loginMail = ""
  loginPassword = ""
  constructor(private router :Router,private service :ClientService){

  }
  public hide = true;
  showSignupForm = false;
  togglePassword() {
    this.hide = !this.hide;
  }

  toggleSignupForm() {
    this.showSignupForm = !this.showSignupForm;
  }
 

register(){
  let user= {
    nom:this.nom ,
    prenom: this.prenom,
    entreprise:this.entreprise,
    addresse:this.addresse,
    codePostal:this.codePostal,
    tel:this.tel,
    mail:this.mail,
    password:this.signUpPassword,

  }  
  return this.service.register(user).subscribe((response =>{    
  }));
  
}

login(){
  let user={
    mail:this.loginMail,
    password:this.loginPassword
  }
  this.service.login(user).subscribe((response:any)=>{
    localStorage.setItem("loggedUser",JSON.stringify(response.nom + " " + response.prenom)) 
    localStorage.setItem("isUserLogged", "true");
    localStorage.setItem("userEmail", response.mail )
    Swal.fire({
      title: 'Bienvenue',
      icon: 'warning',
      timer:1000
      
    })
    // window.location.reload()
  },
  (error: any) => {
    console.error('There was an error!', error);
    Swal.fire({
      title: 'Identifiants non valides. Veuillez réessayer',
      icon: 'warning',
      timer:1000
      
    })
  },
)
  
}
}

import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-admin-login',
  templateUrl: './admin-login.component.html',
  styleUrls: ['./admin-login.component.css']
})
export class AdminLoginComponent {
  adminForm!:FormGroup


  constructor(private router: Router,private formBuilder:FormBuilder) { }

  ngOnInit() {
    // Exemple de redirection vers la page de connexion au démarrage
    this.router.navigate(['/login']);
    this.adminForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]]
    });
  }

navigateToHome() {
  
    const email = this.adminForm.get('email')?.value;
    const password = this.adminForm.get('password')?.value;
  
    const adminEmail = 'achref@gmail.com';
    const adminPassword = '0000';
  
    if (email === adminEmail && password === adminPassword) {
      // Admin login successful
      Swal.fire('Connexion avec succès');
      this.router.navigate(['/home'])

    } else {
      // Regular user login logic
      Swal.fire('Connexion a échoué! \n Merci de vérifier vos données');
    
  }}
}

// login.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../auth-service';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './auth.html',
  styleUrls: ['./auth.css']
})
export class Auth {
  email = '';
  password = '';
  rememberMe = false;
  isLoading = false;
  errorMessage = '';

  constructor(
    private service: AuthService,
    private router: Router
  ) {}

  // Dans votre login.component.ts
onSubmit() {
  if (!this.email || !this.password) {
    this.errorMessage = 'Veuillez remplir tous les champs';
    return;
  }
  
  this.isLoading = true;
  this.errorMessage = '';
  
  const credentials = {
    email: this.email.trim(),
    password: this.password
  };
  
  console.log('Tentative de connexion avec:', credentials);
  
  // Correction : Passer l'objet credentials ou les deux paramètres selon votre service
  this.service.login(credentials).subscribe({
    next: (response) => {
      console.log('Connexion réussie', response);
      this.router.navigate(['/dashboard']);
      this.isLoading = false;
    },
    error: (error) => {
      console.error('Erreur détaillée:', error);
      console.error('Statut:', error.status);
      console.error('Message:', error.error);

      console.error('Erreur COMPLETE:', JSON.stringify(error.error, null, 2));
      
      if (error.status === 422) {
        if (error.error && error.error.errors) {
          const errors = error.error.errors;
          const messages = [];
          for (const key in errors) {
            messages.push(errors[key].join(', '));
          }
          this.errorMessage = messages.join(', ');
        } else if (error.error && error.error.message) {
          this.errorMessage = error.error.message;
        } else {
          this.errorMessage = 'Email ou mot de passe incorrect';
        }
      } else {
        this.errorMessage = 'Erreur de connexion au serveur';
      }
      this.isLoading = false;
    }
  });
}
}
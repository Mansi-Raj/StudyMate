import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html'
})
export class LoginComponent {
  isRegistering = false;
  
  email = '';
  name = '';
  password = '';
  retypePassword = '';
  mailSecurity = false;

  private http = inject(HttpClient);
  private router = inject(Router);
  private authService = inject(AuthService);

  register() {
    if (this.password !== this.retypePassword) return alert("Passwords do not match");
    if (!this.mailSecurity) return alert("Please check mail security box");

    this.http.post('http://localhost:8080/api/auth/register', { 
      email: this.email, name: this.name, password: this.password 
    }, { responseType: 'text' }).subscribe({
      next: () => {
        alert("Registration successful! You can now log in.");
        this.isRegistering = false; // Redirect to sign in layout
      },
      error: (err) => alert(err.error || "Registration failed")
    });
  }

  login() {
    // Assuming authService handles JWT storage
    this.authService.login({ username: this.email, password: this.password }).subscribe({
      next: () => {
        // Storing name/email locally so the Chat Room can display it
        localStorage.setItem('userEmail', this.email);
        localStorage.setItem('userName', this.email.split('@')[0]); // Fallback if name isn't fetched
        this.router.navigate(['/chat']);
      },
      error: () => alert('Invalid credentials')
    });
  }
}
import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './chat.component.html'
})
export class ChatComponent implements OnInit {
  isLoggedIn = false;
  userName = '';
  userEmail = '';
  showMenu = false;
  messages: any[] = []; // Your chat data array
  
  private router = inject(Router);
  private http = inject(HttpClient);

  ngOnInit() {
    this.checkLoginStatus();
  }

  checkLoginStatus() {
    this.userEmail = localStorage.getItem('userEmail') || '';
    this.userName = localStorage.getItem('userName') || '';
    this.isLoggedIn = !!this.userEmail;
    
    if (this.isLoggedIn) {
      // Load chat data
      this.messages = [{ role: 'ai', content: 'Welcome back to StudyMate!' }];
    }
  }

  toggleMenu() {
    if (!this.isLoggedIn) {
      // Directs to sign in window
      this.router.navigate(['/login']); 
    } else {
      this.showMenu = !this.showMenu;
    }
  }

  logout() {
    // Erases user data from window and memory
    localStorage.clear(); 
    this.messages = []; 
    this.isLoggedIn = false;
    this.showMenu = false;
    // Window remains open as requested
  }

  deleteMyAccount() {
    const confirmDelete = confirm("Are you sure you want to permanently delete your account?");
    if (confirmDelete) {
      this.http.post('http://localhost:8080/api/auth/delete', { email: this.userEmail }, { responseType: 'text' })
        .subscribe({
          next: () => {
            alert("Account deleted.");
            this.logout(); // Triggers the same erase-and-stay-open logic
          },
          error: () => alert("Failed to delete account.")
        });
    }
  }
}
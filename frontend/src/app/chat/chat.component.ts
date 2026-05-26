// frontend/src/app/chat/chat.component.ts
import { Component, inject, OnInit, ViewChild, ElementRef, AfterViewChecked } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { ChatService } from '../services/chat.service';

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [CommonModule, FormsModule], // Ensure FormsModule is imported for ngModel
  templateUrl: './chat.component.html'
})
export class ChatComponent implements OnInit, AfterViewChecked {
  isLoggedIn = false;
  userName = '';
  userEmail = '';
  showMenu = false;
  messages: any[] = [];
  newMessage = '';
  showScrollButton = false;

  @ViewChild('chatContainer') private chatContainer!: ElementRef;
  private router = inject(Router);
  private http = inject(HttpClient);
  private chatService = inject(ChatService);
  
  private isNearBottom = true;

  ngOnInit() {
    this.checkLoginStatus();
  }

  ngAfterViewChecked() {
    if (this.isNearBottom) {
      this.scrollToBottom();
    }
  }

  // Listens to scroll events to toggle the "Scroll to Bottom" button
  onScroll() {
    const el = this.chatContainer.nativeElement;
    // Check if user is scrolled up more than 100px from the bottom
    this.isNearBottom = Math.abs(el.scrollHeight - el.scrollTop - el.clientHeight) < 100;
    this.showScrollButton = !this.isNearBottom;
  }

  scrollToBottom(): void {
    try {
      this.chatContainer.nativeElement.scrollTop = this.chatContainer.nativeElement.scrollHeight;
      this.isNearBottom = true;
      this.showScrollButton = false;
    } catch(err) { }
  }

  checkLoginStatus() {
    this.userEmail = localStorage.getItem('userEmail') || '';
    this.userName = localStorage.getItem('userName') || '';
    this.isLoggedIn = !!this.userEmail;
    
    // Retrieve any messages typed while unauthenticated
    const guestMsgs = this.chatService.getGuestMessages();
    
    if (this.isLoggedIn) {
      if (guestMsgs.length > 0) {
        // Hydrate the guest chat into the active user session
        this.messages = [...guestMsgs, { role: 'ai', content: `Welcome back, ${this.userName}! Your previous guest chat has been saved to your account.` }];
        this.chatService.clearGuestMessages(); 
        // Note: You would also send these to your Spring Boot backend here to persist them in the DB.
      } else {
        // Standard greeting for logged in users
        this.messages = [{ role: 'ai', content: `Welcome back to StudyMate, ${this.userName}!` }];
      }
    } else {
      // Standard greeting for guests + load guest cache if they refreshed
      this.messages = guestMsgs.length > 0 ? guestMsgs : [{ role: 'ai', content: 'Welcome! You are chatting in Guest Mode. Log in to save your progress.' }];
    }
  }

  sendMessage() {
    if (!this.newMessage.trim()) return;

    // 1. Add user message
    const msg = { role: 'user', content: this.newMessage };
    this.messages.push(msg);
    const tempInput = this.newMessage;
    this.newMessage = '';
    this.isNearBottom = true; // Auto scroll down on new message

    // 2. Save to local storage if it's a guest
    if (!this.isLoggedIn) {
      this.chatService.saveGuestMessages(this.messages);
    }

    // 3. Send to Backend
    this.chatService.sendMessage(tempInput).subscribe({
      next: (aiResponse) => {
        this.messages.push({ role: 'ai', content: aiResponse.content });
        if (!this.isLoggedIn) {
          this.chatService.saveGuestMessages(this.messages);
        }
      },
      error: () => {
         // Fallback mock response if backend isn't connected yet
         setTimeout(() => {
           this.messages.push({ role: 'ai', content: 'This is a simulated AI response. Please connect your backend.' });
           if (!this.isLoggedIn) this.chatService.saveGuestMessages(this.messages);
         }, 500);
      }
    });
  }

  toggleMenu() {
    if (!this.isLoggedIn) {
      this.router.navigate(['/login']); 
    } else {
      this.showMenu = !this.showMenu;
    }
  }

  logout() {
    localStorage.removeItem('jwt_token');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userName');
    
    this.isLoggedIn = false;
    this.showMenu = false;
    this.messages = [{ role: 'ai', content: 'You have been logged out. You are now chatting as a guest.' }];
  }

  deleteMyAccount() {
    const confirmDelete = confirm("Are you sure you want to permanently delete your account?");
    if (confirmDelete) {
      this.http.post('http://localhost:8080/api/auth/delete', { email: this.userEmail }, { responseType: 'text' })
        .subscribe({
          next: () => {
            alert("Account deleted.");
            this.logout();
          },
          error: () => alert("Failed to delete account.")
        });
    }
  }
  
  // Add this helper method inside your ChatComponent class in chat.component.ts
  navigateToLogin() {
    this.router.navigate(['/login']);
  }
}
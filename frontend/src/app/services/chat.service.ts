import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ChatMessage } from '../models/chat.model';

@Injectable({
  providedIn: 'root'
})
export class ChatService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/api/chat'; // Your future Spring Boot URL

  constructor() { }

  sendMessage(content: string): Observable<ChatMessage> {
    return this.http.post<ChatMessage>(this.apiUrl, { prompt: content });
  }

  // --- New methods for Guest Chat syncing ---
  saveGuestMessages(messages: any[]) {
    localStorage.setItem('guest_messages', JSON.stringify(messages));
  }

  getGuestMessages(): any[] {
    const msgs = localStorage.getItem('guest_messages');
    return msgs ? JSON.parse(msgs) : [];
  }

  clearGuestMessages() {
    localStorage.removeItem('guest_messages');
  }
}
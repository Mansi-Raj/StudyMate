import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, tap } from 'rxjs';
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
}
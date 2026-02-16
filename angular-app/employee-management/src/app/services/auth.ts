import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface LoginResponse {
  message: string;
  username: string;
  token: string;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private isAuthenticatedSubject = new BehaviorSubject<boolean>(this.hasToken());
  isAuthenticated$ = this.isAuthenticatedSubject.asObservable();

  private validUsers: Record<string, string> = {
    admin: 'admin123',
    user: 'user123',
  };

  private hasToken(): boolean {
    return !!sessionStorage.getItem('token');
  }

  login(username: string, password: string): { success: boolean; message: string } {
    if (this.validUsers[username] && this.validUsers[username] === password) {
      sessionStorage.setItem('token', 'mock-jwt-token');
      sessionStorage.setItem('username', username);
      this.isAuthenticatedSubject.next(true);
      return { success: true, message: 'Login successful' };
    }
    return { success: false, message: 'Invalid username or password' };
  }

  logout(): void {
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('username');
    this.isAuthenticatedSubject.next(false);
  }

  getUsername(): string {
    return sessionStorage.getItem('username') || '';
  }

  isLoggedIn(): boolean {
    return this.hasToken();
  }
}

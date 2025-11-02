
import { Injectable, signal, WritableSignal } from '@angular/core';
import { User } from '../models/app.models';

@Injectable({ providedIn: 'root' })
export class AuthService {
  currentUser: WritableSignal<User | null> = signal<User | null>(null);

  private allowedDomains = [
    'gmail.com', 'yahoo.com', 'outlook.com', 'hotmail.com', 
    'live.com', 'icloud.com', 'aol.com', 'msn.com', 
    'proton.me', 'yandex.com'
  ];

  constructor() {
    // For development: auto-login
    // this.login('developer@gmail.com', 'password');
  }

  isDomainAllowed(email: string): boolean {
    const domain = email.split('@')[1];
    return this.allowedDomains.includes(domain);
  }

  login(email: string, password_unused: string): Promise<User> {
    return new Promise((resolve, reject) => {
      if (!this.isDomainAllowed(email)) {
        reject(new Error('Domain not allowed'));
        return;
      }
      setTimeout(() => {
        const user: User = { email };
        this.currentUser.set(user);
        resolve(user);
      }, 500);
    });
  }

  register(email: string, password_unused: string): Promise<User> {
    return this.login(email, password_unused); // Simplified logic
  }

  logout() {
    this.currentUser.set(null);
  }
}

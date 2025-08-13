import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface User {
    id: number;
    name: string;
    email: string;
}

@Injectable({
    providedIn: 'root'
})
export class UserService {
    private apiUrl="http://localhost:8087/api";
    private users: User[] = [
        { id: 1, name: 'Alice Smith', email: 'alice@example.com' },
        { id: 2, name: 'Bob Johnson', email: 'bob@example.com' }
    ];
constructor(private http:HttpClient){};
   getUsers(): Observable<any> {
          return this.http.get(`${this.apiUrl}/utilisateurs`);
      }

    getUserById(id: number): User | undefined {
        return this.users.find(user => user.id === id);
    }
 addUser(user: any): Observable<any> {
        return this.http.post(`${this.apiUrl}/utilisateurs`, user);
    }

    updateUser(id: number, updatedUser: Partial<User>): void {
        const user = this.getUserById(id);
        if (user) {
            Object.assign(user, updatedUser);
        }
    }

    deleteUser(id: number): void {
        this.users = this.users.filter(user => user.id !== id);
    }
}
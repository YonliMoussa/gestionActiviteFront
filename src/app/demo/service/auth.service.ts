import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

@Injectable({
    providedIn: 'root',
})
export class AuthService {
    private apiUrl = 'http://localhost:8087/api/auth'; // À adapter selon votre backend
    private apiUrl1 = 'http://localhost:8087/api'; // À adapter selon votre backend

    constructor(private http: HttpClient) {}

    login(credentials: { login: string; password: string }): Observable<any> {
        return this.http.post<{accessToken:string,tokentype:string}>(`${this.apiUrl}/login`, credentials).pipe(
            tap(response=>{
                //localStorage.setItem('token', response.token);
                console.log('depuis le service auth: ',response.accessToken)
                localStorage.setItem('token',response.accessToken);
            })
        );
    }

    logout() {
        localStorage.removeItem('token');
        
    }

    setToken(token: string) {
        localStorage.setItem('token', token);
    }

    getToken(): string | null {
        return localStorage.getItem('token');
    }

    isAuthenticated(): boolean {
        return !!this.getToken();
    }
  
  getUsers(): Observable<any> {
        return this.http.get(`${this.apiUrl1}/utilisateurs`);
    }
    addUser(user: any): Observable<any> {
        return this.http.post(`${this.apiUrl1}/utilisateurs`, user);
    }

    getPaos(): Observable<any> {
        return this.http.get(`${this.apiUrl1}/pao`);
    }
}
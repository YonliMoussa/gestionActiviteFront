import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { JwtHelperService } from '@auth0/angular-jwt';

@Injectable({
    providedIn: 'root',
})
export class AuthService {
    private apiUrl = 'http://localhost:8087/api/auth'; // À adapter selon votre backend
    private apiUrl1 = 'http://localhost:8087/api'; // À adapter selon votre backend
private jwtHelper=new JwtHelperService;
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
    const token = this.getToken();
    if (!token) return false;

    // Vérifie si le token est expiré
    const expired = this.jwtHelper.isTokenExpired(token);
    if (expired) {
      this.logout();
      return false;
    }
    return true;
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
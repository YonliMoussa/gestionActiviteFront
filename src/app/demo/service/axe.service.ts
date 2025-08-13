import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Axe } from '../api/axe';



@Injectable({
    providedIn: 'root'
})
export class AxeService {
   
     private apiUrl = 'http://localhost:8087/api/axes';

    constructor(private http: HttpClient) {}

    getAxes(): Observable<Axe[]> {
        console.log('Fetching Axes from', this.apiUrl);
        return this.http.get<Axe[]>(this.apiUrl);
    }

    getAxe(id: number): Observable<Axe> {
        return this.http.get<Axe>(`${this.apiUrl}/${id}`);
    }

    createAxe(axe: Axe): Observable<Axe> {
        return this.http.post<Axe>(this.apiUrl, axe);
    }

    updateAxe(id: number, axe: Axe): Observable<Axe> {
        return this.http.put<Axe>(`${this.apiUrl}/${id}`, axe);
    }

    deleteAxe(axe: Axe): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${axe.id}`);
    }
}
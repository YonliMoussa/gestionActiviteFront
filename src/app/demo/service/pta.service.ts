import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PTA, PtaPayload } from '../api/pta';




@Injectable({
    providedIn: 'root'
})
export class PTAService {
   
     private apiUrl = 'http://localhost:8087/api/pta';
     

    constructor(private http: HttpClient) {}

    getPtas(): Observable<PTA[]> {
        console.log('Fetching PAOs from', this.apiUrl);
        return this.http.get<PTA[]>(this.apiUrl);
    }

    getPta(id: number): Observable<PTA> {
        return this.http.get<PTA>(`${this.apiUrl}/${id}`);
    }

    createPta(pta: PtaPayload): Observable<any> {
        return this.http.post<PTA>(this.apiUrl, pta);
    }

    updatePta(id: number, pta: PTA): Observable<PTA> {
        return this.http.put<PTA>(`${this.apiUrl}/${id}`, pta);
    }

    deletePta(pta:PTA): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${pta.id}`);
    }
    
    
}
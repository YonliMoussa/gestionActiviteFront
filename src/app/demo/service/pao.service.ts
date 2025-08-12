import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Pao } from '../api/pao';



@Injectable({
    providedIn: 'root'
})
export class PaoService {
   
     private apiUrl = 'http://localhost:8087/api/pao';
     private apiUrl1='http://localhost:8087/api/import/pao';

    constructor(private http: HttpClient) {}

    getPaos(): Observable<Pao[]> {
        console.log('Fetching PAOs from', this.apiUrl);
        return this.http.get<Pao[]>(this.apiUrl);
    }

    getPao(id: number): Observable<Pao> {
        return this.http.get<Pao>(`${this.apiUrl}/${id}`);
    }

    createPao(pao: Pao): Observable<Pao> {
        return this.http.post<Pao>(this.apiUrl, pao);
    }

    updatePao(id: number, pao: Pao): Observable<Pao> {
        return this.http.put<Pao>(`${this.apiUrl}/${id}`, pao);
    }

    deletePao(pao:Pao): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${pao.id}`);
    }
    
    importPao(file:File,paoId:number):Observable<any>{
        const formdata=new FormData();
        formdata.append('file',file);
        return this.http.post(`${this.apiUrl1}/${paoId}`,formdata);

        
    }
}
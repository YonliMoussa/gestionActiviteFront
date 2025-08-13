import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { Product } from 'src/app/demo/api/user';

@Injectable({
    providedIn: 'root',
})
export class ProductService {
private apiUrl="http://localhost:8087/api";
    constructor(private http: HttpClient) { }

    getProductsSmall() {
        return this.http.get<any>('assets/demo/data/products-small.json')
            .toPromise()
            .then(res => res.data as Product[])
            .then(data => data);
    }

    getProducts() {
        return this.http.get<any>('assets/demo/data/products.json')
            .toPromise()
            .then(res => res.data as Product[])
            .then(data => data);
    }

    getProductsMixed() {
        return this.http.get<any>('assets/demo/data/products-mixed.json')
            .toPromise()
            .then(res => res.data as Product[])
            .then(data => data);
    }

    getProductsWithOrdersSmall() {
        return this.http.get<any>('assets/demo/data/products-orders-small.json')
            .toPromise()
            .then(res => res.data as Product[])
            .then(data => data);
    }

    getProductsWithOrdersLarge() {
        return this.http.get<any>('assets/demo/data/products-orders.json')
            .toPromise()
            .then(res => res.data as Product[])
            .then(data => data);
    }
    addUser(user: any): Observable<any> {
        console.log('service avant requête');
        return this.http.post(`${this.apiUrl}/utilisateurs`, user);
    }
    updateUser(user: any): Observable<any> {
        console.log('service avant requête');
        return this.http.put(`${this.apiUrl}/utilisateurs/${user.id}`, user);
    }
  
deleteUser(user:any): Observable<any> {
    console.log('service avant requête de suppression');
    return this.http.delete(`${this.apiUrl}/utilisateurs/${user.id}`);
}
}

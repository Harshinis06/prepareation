import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Customers } from '../models/customer.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CustomerService {

  API_URL = "http://localhost:3001/customers"
//  customerId:string=''
 // API_URL_ID=`${this.API_URL}/${this.customerId}`
  constructor(private http: HttpClient) { }

  getCustomers():Observable<Customers[]> {
    return this.http.get<Customers[]>(this.API_URL)
  }

  createCustomers(data:Customers):Observable<Customers>{
    return this.http.post<Customers>(this.API_URL,data)
  }

  removeCustomers(customerId:string):Observable<Customers>{
    const url=`${this.API_URL}/${customerId}`
    return this.http.delete<Customers>(url)
  }

  updateCustomers(customerId:string,data:Customers):Observable<Partial<Customers>>{
     const url=`${this.API_URL}/${customerId}`
     return this.http.patch<Partial<Customers>>(url,data);
  }
}
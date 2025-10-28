import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

const AUTH_API = 'https://localhost:7191/api/Account/';

// const httpOptions = {
//   headers: new HttpHeaders({ 'Content-Type': 'application/json' })
// };

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  constructor(private http: HttpClient) { }

  login(username: string, password: string, roles: string): Observable<any> {
    return this.http.post(
      AUTH_API + 'login',
      {
        username,
        password,

        roles

      },
      {
        // httpOptions se headers copy kar liye
        headers: new HttpHeaders({ 'Content-Type': 'application/json' }),

        // HIGHLIGHT: Yeh line zaruri hai.
        // Server raw string (JWT) de raha hai, isliye client ko text response expect karna chahiye.
        responseType: 'text' as 'json'
      }
    );
  }
getUserId(): string | null | undefined {
    // Logic to extract employee ID from JWT token or storage
    // Example: return localStorage.getItem('employee_id');
    return '9ac85d3e-8631-4881-2089-08de066ddeeb'; // Placeholder
  }
  // Agar aap register functionality bhi add karna chahte hain
  register(username: string, password: string, roles: string): Observable<any> {
    return this.http.post(
      AUTH_API + 'register',
      {
        username,
        password,
        roles

      },
      // httpOptions

    );
  }
}

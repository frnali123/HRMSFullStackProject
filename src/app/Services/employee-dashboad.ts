import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AuthService } from './auth-service';
import { EmployeeDashboardData } from '../model/Employee.model';


@Injectable({
  providedIn: 'root'
})
export class EmployeeDashboad {




   private apiUrl = 'https://localhost:7191/api/EmployeeDashboard/Employee';

  constructor(private http: HttpClient) {}

  getEmployees(): Observable<EmployeeDashboardData> {
    return this.http.get<EmployeeDashboardData>(this.apiUrl);
  }
}

// constructor(private http: HttpClient) {}
// getEmployess():Observable<any>{
  
//   return this.http.get<any>("https://localhost:7191/api/EmployeeDashboard/Employee");
// }

  

//   private apiUrl = 'https://localhost:7191/api/EmployeeDashboard/employee';

//   constructor(private http: HttpClient) {}

//   getEmployeeDashboard() {
//     return this.http.get<any>(this.apiUrl);
//   }
// }


// private  apiUrl = 'https://localhost:7191/api/EmployeeDashboard/employee/';
//  private authService = inject(AuthService);
//    employeeId = this.authService.getUserId();

//    public  getEmployeeDashboardData(): Observable<any> {
//     return this.http.get(this.apiUrl);
//   }
 

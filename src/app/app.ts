import { Component, inject, NgModule, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { EmployeeInboxes } from './Services/employee-inboxes';
import { Login } from "./Auth/login/login";
import { AdminDashboard } from "./admin-dashboard/admin-dashboard";
import { EmployeeDashboard } from './employee-dashboard/employee-dashboard';
import { HrDashboard } from './hr-dashboard/hr-dashboard';
import { Dashboard } from './dashboard/dashboard';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
    providers:[EmployeeInboxes,NgModule],
  templateUrl: './app.html',
  styleUrl: './app.css',

})
export class App {
  protected readonly title = signal('HRMS');

//   employeeInboxexService=inject(EmployeeInboxes);
// employeeinbox:any[]=[];
  
//   constructor() {
   
//     this.employeeInboxexService.get().subscribe(employeeinbox=>{
// this.employeeinbox=employeeinbox;
//     });
//   }
}

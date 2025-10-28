import { Component, inject, OnInit } from '@angular/core';
import { EmployeeDashboad } from '../Services/employee-dashboad';

import { EmployeeDashboardData } from '../model/Employee.model';

@Component({
  selector: 'app-employee-dashboard',
  imports: [],
  templateUrl: './employee-dashboard.html',
  styleUrl: './employee-dashboard.css'
})
export class EmployeeDashboard implements OnInit{

 employeeData!: EmployeeDashboardData;
  isLoading = true;
  errorMessage: string | null = null;

  constructor(private employeeService: EmployeeDashboad) {}

 ngOnInit(): void {
  const cachedData = localStorage.getItem('employeeData');

  if (cachedData) {
    this.employeeData = JSON.parse(cachedData);
    this.isLoading = false;
  } else {
    this.fetchEmployeeData();
  }
}

fetchEmployeeData() {
  this.employeeService.getEmployees().subscribe({
    next: (data) => {
      this.employeeData = data;
      localStorage.setItem('employeeData', JSON.stringify(data)); // ✅ Save for refresh
      this.isLoading = false;
    },
    error: (err) => {
      console.error(err);
      this.errorMessage = 'Failed to load employee dashboard.';
      this.isLoading = false;
    }
  });
}
}










//   isLoading: boolean = true;
//     dashboardData: any = null; // Set to null initially
//     currentDate = new Date();
//     errorMessage: string | null = null; // Use a clearer type

//   employeelist:EmployeeList[] = [];

//   myemployeeService = inject(EmployeeDashboad);

//   ngOnInit(): void {
//    this.getEmployeedata();
//   }
//   getEmployeedata() {
   
//     this.myemployeeService.getEmployees().subscribe((res: any) => {
    
//       this.employeelist = res;

    
//     })
//   }
// }

    
  



  

  //   constructor(private dashboardService: EmployeeDashboad) { }

  //   ngOnInit(): void {
  //     this.dashboardService.getEmployeeDashboard().subscribe({
  //       next: (data) => {
  //         this.dashboardData = data;
  //         this.isLoading = false; // <-- 4. FIX: Set loading to false on success
  //       },
  //       error: (err) => {
  //         console.error(err);
  //         this.errorMessage = 'Failed to load dashboard data.'; // 5. Set error message
  //         this.isLoading = false; // <-- 6. FIX: Set loading to false on error
  //       }
  //     });
  //   }
  // }

  // isLoading: boolean = true;
  //    dashboardData: any;
  //    currentDate=new Date();
  //    errorMessage:any;

  //   constructor(private dashboardService: EmployeeDashboad) {}

  // ngOnInit(): void {
  //     this.dashboardService.getEmployeeDashboard().subscribe({
  //       next: (data) => this.dashboardData = data,
  //       error: (err) => console.error(err),
  // this.isLoading = false; // <-- 4. FIX: Set loading to false on success
  //     });
  //   }

  

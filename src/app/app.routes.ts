import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// Guards ke functions ko import karein

import { authGuard } from './_guards/auth-guard';
import { roleGuard } from './_guards/role-guard';


// Components...
import { Login } from './Auth/login/login';
import { AdminDashboard } from './admin-dashboard/admin-dashboard';
import { HrDashboard } from './hr-dashboard/hr-dashboard';
import { EmployeeDashboard } from './employee-dashboard/employee-dashboard';


// ... baaki components

export const routes: Routes = [
  {
    path:'',
    redirectTo:'login',
    pathMatch:'full'
  },
  { path: 'login', component: Login },
  {
    path: 'admin-dashboard',
    component: AdminDashboard,
    canActivate: [authGuard, roleGuard], // Guards ko yahan use karein
    data: { roles: ['Admin'] } // Zaroori data pass karein
  },
  {
    path: 'hr-dashboard',
    component: HrDashboard,
    canActivate: [authGuard, roleGuard],
    data: { roles: ['HR', 'Admin'] }
  },
  {
    path: 'employee-dashboard',
    component: EmployeeDashboard, // Sahi component ka naam likhein
    canActivate: [authGuard, roleGuard],
    data: { roles: ['Employee', 'Admin', 'HR'] } // Employee ko access dena
  }
  // ... baaki routes
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { TokenStorageService } from '../Services/token-storage-service';


export const authGuard: CanActivateFn = (route, state) => {
  
  // Dependencies ko 'inject' function se get karein
  const tokenStorage = inject(TokenStorageService);
  const router = inject(Router);

  // Logic bilkul wahi rahega
  if (tokenStorage.getToken()) {
    // Agar token hai, toh user ko aage jaane dein
    return true;
  }

  // Agar token nahi hai, toh user ko login page par bhej dein
  router.navigate(['/login']);
  return false;
};
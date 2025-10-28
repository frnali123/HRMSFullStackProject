import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

import { jwtDecode } from 'jwt-decode';
import { TokenStorageService } from '../Services/token-storage-service';

export const roleGuard: CanActivateFn = (route, state) => {
  
  const tokenStorage = inject(TokenStorageService);
  const router = inject(Router);

  // Route se zaroori roles nikalein
  const requiredRoles = route.data['roles'] as string[];
  const token = tokenStorage.getToken();

  if (!token) {
    router.navigate(['/login']);
    return false;
  }

  try {
    const decodedToken: any = jwtDecode(token);

    // ASP.NET Core se aaye roles ko get karein
    const userRoles = decodedToken['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'];

    // Agar token mein role claim nahi hai
    if (!userRoles) {
        console.error('Roles claim not found in JWT token.');
        router.navigate(['/dashboard']); // Fallback page par bhej dein
        return false;
    }

    // Check karein ki user ke paas zaroori role hai ya nahi
    const hasRequiredRole = requiredRoles.some(role => userRoles.includes(role));

    if (hasRequiredRole) {
      return true;
    } else {
      // Agar role match nahi hota
      alert("You don't have permission to access this page.");
      router.navigate(['/dashboard']);
      return false;
    }
  } catch (error) {
    // Agar token invalid hai
    console.error('Invalid token:', error);
    router.navigate(['/login']);
    return false;
  }
};
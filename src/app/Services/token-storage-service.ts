import { Injectable } from '@angular/core';
import { jwtDecode } from 'jwt-decode';

// Keys for session storage
const TOKEN_KEY = 'auth-token';
const USER_KEY = 'auth-user';
const ROLES_KEY = 'auth-roles'; // Key used for storing roles array

@Injectable({
  providedIn: 'root'
})
export class TokenStorageService {
  constructor() { }

  signOut(): void {
    // Using window.sessionStorage.clear() is correct
    window.sessionStorage.clear();
  }

  public decodeAndSaveTokenData(token: string): void {
        try {
            // jwt-decode se token ko decode karein
            const decodedToken: any = jwtDecode(token);

            // Token mein roles claim ke liye sahi key use karen. 
            // Aapke pichle token mein yeh URL thi.
            const rolesClaim = decodedToken['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'];
            
            let rolesArray: string[] = [];
            
            if (rolesClaim) {
                // Agar role single string hai toh usko array bana dein, warna use karein
                rolesArray = Array.isArray(rolesClaim) ? rolesClaim : [rolesClaim];
            }

            // Extracted roles ko save karein
            this.saveRoles(rolesArray); 

        } catch (error) {
            // Decoding ya parsing error hone par error handle karein
            console.error("Error decoding token for roles. Check jwt-decode installation and token format.", error);
            this.saveRoles([]); // Empty array save karein taaki getRoles() fail na ho
        }
}
  public saveToken(token: string): void {
    window.sessionStorage.removeItem(TOKEN_KEY);
    window.sessionStorage.setItem(TOKEN_KEY, token);
  }

  public getToken(): string | null {
    return window.sessionStorage.getItem(TOKEN_KEY);
  }

  // --- User Methods ---

  public saveUser(user: string): void {
    window.sessionStorage.removeItem(USER_KEY);
    // User ko stringify karna theek hai
    window.sessionStorage.setItem(USER_KEY, JSON.stringify(user));
  }

  public getUser(): any {
    const user = window.sessionStorage.getItem(USER_KEY);

    // Null check aur parsing: agar 'user' null/undefined nahi hai, tabhi parse karein
    if (user) {
      // Yahan try-catch block daalne se bhi parsing errors handle ho jayenge
      try {
        return JSON.parse(user);
      } catch (e) {
        console.error("Error parsing user data:", e);
        return {}; // Return empty object on parse error
      }
    }
    return {}; // Agar user data nahi mila
  }

  // --- Roles Methods ---

  public saveRoles(roles: string[]): void {
    window.sessionStorage.removeItem(ROLES_KEY);
    // Roles array ko JSON stringify karke store karna
    window.sessionStorage.setItem(ROLES_KEY, JSON.stringify(roles));
  }

  // 👇 Yahan 'getRoles' function mein badlav kiya gaya hai 👇
  public getRoles(): string[] {
    const roles = window.sessionStorage.getItem(ROLES_KEY);

    // ZARURI CHECK: Agar roles string null/undefined/empty nahi hai, tabhi aage badhein
    if (roles) {
      try {
        // HIGHLIGHT: JSON.parse() ko try-catch block mein rakha, 
        // taki invalid JSON data ya 'undefined' string se error na aaye.
        return JSON.parse(roles);
      } catch (e) {
        console.error("Could not parse roles JSON. Returning empty array.", e);
        // Agar JSON parse nahi ho paya, toh empty array return karein.
        return [];
      }
    }
    // Agar localStorage mein item hi nahi mila, toh empty array return karein.
    return [];
  }
}
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../Services/auth-service';
import { TokenStorageService } from '../../Services/token-storage-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  loginForm!: FormGroup;
  selectedRole: string = 'Employee'; // Default selected role
  errorMessage: string = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private tokenStorage: TokenStorageService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      username: ['', [Validators.required]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      rememberMe: [false],
      loginWithOTP: [false]
    });

    // Agar user pehle se logged in hai toh dashboard par redirect karein
    if (this.tokenStorage.getToken()) {
      this.router.navigate(['/dashboard']); // Aapka dashboard route
    }
  }

  selectRole(role: string): void {
    this.selectedRole = role;
    this.errorMessage = ''; // Clear error message when role changes
  }

  onLogin(): void {
    this.errorMessage = '';
    if (this.loginForm.valid) {
      const { username, password } = this.loginForm.value;

      this.authService.login(username, password, this.selectedRole).subscribe({
        next: (tokenString: string) => { // Data ab token string hai

          // 1. HIGHLIGHT: Data (raw token string) ko seedhe saveToken mein bhejein.
          this.tokenStorage.saveToken(tokenString);

          // 2. HIGHLIGHT: Roles ko save karne ke liye token ko decode karein.
          //    Aapke pichle code me data.roles tha jo ab nahi hai.
          //    Iske liye TokenStorageService me naya method chahiye.
          //    Abhi ke liye, hum TokenStorageService se naya logic call karenge:
          this.tokenStorage.decodeAndSaveTokenData(tokenString);

          this.tokenStorage.saveUser(username); // Save user email/username

          // Role ke hisaab se redirect karein (getRoles() ab TokenStorageService se aayega)
          const userRoles = this.tokenStorage.getRoles();
          if (userRoles.includes('Admin')) {
            this.router.navigate(['/admin-dashboard']);
          } else if (userRoles.includes('HR')) {
            this.router.navigate(['/hr-dashboard']);
          } else if (userRoles.includes('Employee')) {
            this.router.navigate(['/employee-dashboard']);
          } else {
            this.router.navigate(['/dashboard']); // Fallback
          }
        },
        error: err => {
          // Ab yeh block sirf genuine 4xx ya 5xx errors ke liye chalega
          this.errorMessage = 'Login failed. Please check your credentials and try again.';
          console.error('Login error:', err);
        }
      });
    } else {
      this.errorMessage = 'Please fill in all required fields correctly.';
      this.loginForm.markAllAsTouched(); // Show validation errors
    }
  }
}
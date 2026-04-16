import { Component, ChangeDetectorRef } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { finalize } from 'rxjs/operators';

@Component({
  selector: 'app-auth',
  standalone: false,
  templateUrl: './auth.html',
  styleUrl: './auth.css',
})
export class Auth {
  loginForm: FormGroup;
  hasError: boolean = false;
  isLoading: boolean = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {
    this.loginForm = this.fb.group({
      codigo: ['', Validators.required],
      clave: ['', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    const { codigo, clave } = this.loginForm.value;
    this.hasError = false;
    this.isLoading = true;

    // Paso 1: Intentar login hardcoded
    const successHardcoded = this.authService.login(codigo, clave);

    if (successHardcoded) {
      this.isLoading = false;
      this.router.navigate(['/dashboard']);
      this.cdr.detectChanges();
      return;
    }

    // Paso 2: consultar API de alumnos
    this.authService.loginFromApi(codigo, clave)
      .pipe(finalize(() => {
        this.isLoading = false;
        this.cdr.detectChanges(); // Asegura que el spinner se apague inmediatamente
      }))
      .subscribe({
        next: (success) => {
          if (success) {
            if (this.authService.esPrimerIngreso()) {
              this.router.navigate(['/cambiar-password/setup']);
            } else {
              this.router.navigate(['/dashboard']);
            }
          } else {
            this.hasError = true;
          }
          this.cdr.detectChanges(); // Asegura que el error sea visible sin clics extra
        },
        error: () => {
          this.hasError = true;
          this.cdr.detectChanges();
        }
      });
  }
}

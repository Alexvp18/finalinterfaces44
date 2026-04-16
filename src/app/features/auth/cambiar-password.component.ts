import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { UsuarioService } from '../../core/services/usuario.service';

/** Validador personalizado: ambas contraseñas deben coincidir */
function passwordsMatch(control: AbstractControl) {
  const nueva = control.get('nueva')?.value;
  const confirmar = control.get('confirmar')?.value;
  return nueva && confirmar && nueva !== confirmar ? { noCoinciden: true } : null;
}

@Component({
  selector: 'app-cambiar-password',
  standalone: false,
  template: `
    <div class="min-vh-100 d-flex align-items-center justify-content-center"
         style="background: radial-gradient(ellipse at 25% 30%, rgba(88,129,87,0.4) 0%, transparent 55%),
                            radial-gradient(ellipse at 80% 70%, rgba(163,177,138,0.4) 0%, transparent 55%),
                            #c8d5c0;">
      <div class="w-100 px-3" style="max-width: 440px;">
        
        <div class="text-center mb-4">
          <div class="d-inline-flex align-items-center justify-content-center rounded-circle mb-3 shadow-sm"
               style="width:64px; height:64px; background: rgba(52,78,65,0.8); backdrop-filter: blur(10px);">
            <i class="bi bi-shield-lock-fill text-white fs-3"></i>
          </div>
          <h4 class="fw-bold text-darkest mb-1">Bienvenido, {{ userName }}</h4>
          <p class="text-muted">Por seguridad, debes crear tu contraseña personal antes de continuar.</p>
        </div>

        <div class="glass-card p-5">
          <h5 class="fw-bold text-dark-green mb-4 text-center">
            <i class="bi bi-key-fill me-2 text-warning"></i>Primer Inicio de Sesión
          </h5>
          
          <form [formGroup]="changeForm" (ngSubmit)="guardarContrasena()">
            
            <!-- Éxito -->
            <div *ngIf="exito" class="alert border-0 rounded-3 py-2 mb-3 text-center"
                 style="background: rgba(88,129,87,0.15); color: #3A5A40;">
              <i class="bi bi-check-circle me-1"></i>
              <small class="fw-semibold">¡Contraseña actualizada! Redirigiendo...</small>
            </div>

            <!-- Error -->
            <div *ngIf="error" class="alert border-0 rounded-3 py-2 mb-3 text-center"
                 style="background: rgba(220,53,69,0.12); color: #842029;">
              <i class="bi bi-exclamation-triangle me-1"></i>
              <small class="fw-semibold">{{ error }}</small>
            </div>

            <div class="mb-3">
              <label class="form-label fw-semibold small text-darkest">
                <i class="bi bi-lock me-1 text-olive"></i>Nueva Contraseña
              </label>
              <input type="password" formControlName="nueva"
                     class="form-control border-olive"
                     placeholder="Mínimo 6 caracteres"
                     [class.is-invalid]="changeForm.get('nueva')?.invalid && changeForm.get('nueva')?.touched">
              <div class="invalid-feedback small">Mínimo 6 caracteres requeridos.</div>
            </div>

            <div class="mb-4">
              <label class="form-label fw-semibold small text-darkest">
                <i class="bi bi-lock-fill me-1 text-olive"></i>Confirmar Contraseña
              </label>
              <input type="password" formControlName="confirmar"
                     class="form-control border-olive"
                     placeholder="Repite tu contraseña"
                     [class.is-invalid]="changeForm.hasError('noCoinciden') && changeForm.get('confirmar')?.touched">
              <div class="invalid-feedback small">Las contraseñas no coinciden.</div>
            </div>

            <!-- Barra de fortaleza visual -->
            <div class="mb-4">
              <div class="d-flex justify-content-between mb-1">
                <small class="text-muted">Fortaleza</small>
                <small class="fw-medium" [style.color]="fortalezaColor">{{ fortalezaTexto }}</small>
              </div>
              <div class="rounded-pill overflow-hidden" style="height: 6px; background: rgba(0,0,0,0.1);">
                <div class="h-100 rounded-pill transition-all"
                     [style.width]="fortalezaPct + '%'"
                     [style.background]="fortalezaColor"
                     style="transition: width 0.3s ease;"></div>
              </div>
            </div>

            <div class="d-grid">
              <button type="submit" class="btn btn-green text-white btn-lg fw-semibold rounded-pill shadow-sm"
                      [disabled]="changeForm.invalid || guardando">
                <span *ngIf="guardando" class="spinner-border spinner-border-sm me-2"></span>
                <i *ngIf="!guardando" class="bi bi-check2-circle me-2"></i>
                {{ guardando ? 'Guardando...' : 'Confirmar y Entrar' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  `
})
export class CambiarPasswordComponent implements OnInit {
  changeForm!: FormGroup;
  userName: string = '';
  userId: any = null;
  guardando = false;
  exito = false;
  error = '';

  get fortalezaPct(): number {
    const val: string = this.changeForm?.get('nueva')?.value || '';
    if (val.length === 0) return 0;
    if (val.length < 6) return 25;
    if (val.length < 8) return 50;
    if (/[A-Z]/.test(val) && /[0-9]/.test(val)) return 100;
    return 75;
  }

  get fortalezaTexto(): string {
    const p = this.fortalezaPct;
    if (p === 0) return '';
    if (p <= 25) return 'Muy débil';
    if (p <= 50) return 'Débil';
    if (p <= 75) return 'Buena';
    return 'Fuerte';
  }

  get fortalezaColor(): string {
    const p = this.fortalezaPct;
    if (p <= 25) return '#dc3545';
    if (p <= 50) return '#fd7e14';
    if (p <= 75) return '#ffc107';
    return '#588157';
  }

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private authService: AuthService,
    private usuarioService: UsuarioService
  ) {}

  ngOnInit(): void {
    const user = this.authService.getUser();
    if (!user) { this.router.navigate(['/login']); return; }
    // Si el usuario NO es de primer ingreso, redirigir directo al dashboard
    if (!this.authService.esPrimerIngreso()) { this.router.navigate(['/dashboard']); return; }
    this.userName = user.nombre.split(' ')[0];
    this.userId = user.id;

    this.changeForm = this.fb.group({
      nueva: ['', [Validators.required, Validators.minLength(6)]],
      confirmar: ['', Validators.required]
    }, { validators: passwordsMatch });
  }

  guardarContrasena(): void {
    if (this.changeForm.invalid) return;
    this.guardando = true;
    this.error = '';

    const nuevoHash = this.changeForm.value.nueva;

    this.usuarioService.actualizarUsuario(this.userId, {
      contrasena: nuevoHash,
      primerIngreso: false
    } as any).subscribe({
      next: () => {
        this.authService.clearPrimerIngreso();
        this.exito = true;
        this.guardando = false;
        setTimeout(() => this.router.navigate(['/dashboard']), 1200);
      },
      error: () => {
        this.error = 'No se pudo actualizar. Intenta de nuevo.';
        this.guardando = false;
      }
    });
  }
}

import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CursoService } from '../../core/services/curso.service';
import { AuthService } from '../../core/services/auth.service';
import { Curso } from '../../core/models/curso.model';

@Component({
  selector: 'app-inicio',
  standalone: false,
  template: `
    <div class="container-fluid px-0 py-2" [ngSwitch]="userRole">
      
      <!-- Carga Dinámica: Componente para Administrador -->
      <app-admin-dashboard 
         *ngSwitchCase="'admin'" 
         [totalCursos]="cursos.length">
      </app-admin-dashboard>

      <!-- Carga Dinámica: Componente para Profesor -->
      <app-profesor-dashboard 
         *ngSwitchCase="'profesor'"
         [userName]="userName"
         [cursos]="cursos">
      </app-profesor-dashboard>

      <!-- Carga Dinámica: Componente para Estudiante -->
      <app-estudiante-dashboard 
         *ngSwitchCase="'estudiante'"
         [userName]="userName"
         [cursos]="cursos">
      </app-estudiante-dashboard>

      <!-- Fallback de seguridad (Opcional) -->
      <div *ngSwitchDefault class="text-center text-muted p-5 mt-5">
        <div class="spinner-border text-olive" role="status"></div>
        <p class="mt-2">Cargando interfaces dinámicas...</p>
      </div>

    </div>
  `
})
export class InicioComponent implements OnInit {
  userRole: string = '';
  userId: number = 0;
  userName: string = '';
  cursos: Curso[] = [];

  constructor(
    private authService: AuthService,
    private cursoService: CursoService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const user = this.authService.getUser();
    if (user) {
      this.userRole = user.rol.toLowerCase();
      this.userId = user.id;
      this.userName = user.nombre.split(' ')[0];
    }

    this.cursoService.getCursos().subscribe({
      next: (res) => {
        if (this.userRole === 'profesor') {
          this.cursos = res.filter((c: any) => c.profesor_id === this.userId);
        } else if (this.userRole === 'estudiante') {
          const userFullData = this.authService.getUser();
          
          if (userFullData && userFullData.cursos_ids) {
            // Caso 1: Nuevo sistema de múltiples cursos
            const ids = userFullData.cursos_ids.map((id: any) => Number(id));
            this.cursos = res.filter((c: any) => ids.includes(Number(c.id)));
          } else if (userFullData && userFullData.curso_id) {
            // Caso 2: Compatibilidad con alumnos antiguos/demo
            this.cursos = res.filter((c: any) => Number(c.id) === Number(userFullData.curso_id));
          } else {
            this.cursos = [];
          }
        } else {
          // Admin ve todos
          this.cursos = res;
        }
        this.cdr.detectChanges();
      },
      error: (err) => console.error(err)
    });
  }
}

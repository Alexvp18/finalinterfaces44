import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-estudiante-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="mb-4">
      <h2 class="fw-bold text-darkest mb-1" style="font-family: 'Poppins', sans-serif;">Bienvenido, {{ userName }} 👋</h2>
      <p class="text-muted fw-medium">Tu centro de gestión académica y aprendizaje</p>
    </div>
    
    <div class="row g-4 mb-4">
      <div class="col-md-4">
        <div class="glass-card p-3 border-start border-4 border-success">
          <h6 class="fw-bold text-dark-green mb-1"><i class="bi bi-trophy me-2 text-warning"></i>Promedio Ponderado</h6>
          <h3 class="fw-bold text-darkest mb-0">{{ promedio }} <small class="text-muted fs-6" *ngIf="cursos.length > 0">/ 20</small></h3>
        </div>
      </div>
      <div class="col-md-4">
        <div class="glass-card p-3 border-start border-4 border-warning">
          <h6 class="fw-bold text-dark-green mb-1"><i class="bi bi-clock-history me-2 text-olive"></i>Tareas Pendientes</h6>
          <h3 class="fw-bold text-darkest mb-0">{{ tareas }} <small class="text-muted fs-6" *ngIf="cursos.length > 0">por entregar</small></h3>
        </div>
      </div>
      <div class="col-md-4">
        <div class="glass-card p-3 border-start border-4 border-olive">
          <h6 class="fw-bold text-dark-green mb-1"><i class="bi bi-star-fill me-2 text-green"></i>Créditos Acumulados</h6>
          <h3 class="fw-bold text-darkest mb-0">{{ creditos }} <small class="text-muted fs-6" *ngIf="cursos.length > 0">/ 200</small></h3>
        </div>
      </div>
    </div>

    <!-- Contenedor general de Cursos Matriculados -->
    <div class="glass-card p-4 p-md-5">
      <h5 class="fw-bold text-darkest mb-4"><i class="bi bi-journal-richtext me-2 text-green"></i>Cursos Matriculados • Primer Ciclo</h5>
      
      <ng-container *ngIf="cursos.length > 0; else sinCursos">
        <div class="glass-card mb-3 p-4" *ngFor="let curso of cursos; let i = index">
          <div class="d-flex justify-content-between align-items-start mb-2">
            <h6 class="fw-bold text-green fs-5 mb-0">CS-10{{i+1}} - {{ curso.nombre }}</h6>
            <span class="badge bg-olive text-darkest px-3 rounded-pill fw-medium">Asistencia: Pendiente</span>
          </div>
          <p class="text-muted small mb-3">{{ curso.descripcion }}</p>
          
          <div class="d-flex align-items-center text-secondary small flex-wrap gap-4 fw-medium">
            <span class="d-flex align-items-center"><i class="bi bi-person-badge fs-5 me-2 text-olive"></i> Juan Profesor</span>
            <span class="d-flex align-items-center"><i class="bi bi-calendar3 fs-5 me-2 text-olive"></i> Lun-Mié 08:00-10:00</span>
            <span class="d-flex align-items-center"><i class="bi bi-star-fill fs-5 me-2 text-warning"></i> 4 créditos</span>
            <div class="ms-auto d-flex gap-2">
              <!-- Botón Aula Virtual → Google Meet -->
              <a href="https://meet.google.com/" target="_blank" 
                 class="btn btn-sm btn-green rounded-pill px-3 py-1 text-white fw-medium">
                <i class="bi bi-camera-video me-1"></i> Aula Virtual
              </a>
              <button class="btn btn-sm btn-outline-dark rounded-pill px-3 py-1 fw-medium">
                <i class="bi bi-folder2-open me-1"></i> Ver Material
              </button>
            </div>
          </div>
        </div>
      </ng-container>

      <ng-template #sinCursos>
        <div class="text-center py-5">
          <i class="bi bi-journal-x fs-1 text-muted opacity-50 mb-3 d-block"></i>
          <h5 class="text-muted fw-bold">No tienes cursos asignados</h5>
          <p class="text-muted small">Debes completar tu proceso de matrícula para ver tus clases.</p>
        </div>
      </ng-template>
    </div>
  `
})
export class EstudianteDashboardComponent {
  @Input() userName: string = '';
  @Input() cursos: any[] = [];

  // Simulamos que si es estudiante nuevo, sus métricas están en cero
  get promedio(): string { return this.cursos.length > 0 ? '16.4' : '0.0'; }
  get tareas(): string { return this.cursos.length > 0 ? '2' : '0'; }
  get creditos(): string { return this.cursos.length > 0 ? '120' : '0'; }
}

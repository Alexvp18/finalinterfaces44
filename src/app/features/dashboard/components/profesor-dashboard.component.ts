import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-profesor-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="mb-4">
      <h2 class="fw-bold text-darkest mb-1" style="font-family: 'Times New Roman', Times, serif;">Panel del Docente, {{ userName }}</h2>
      <p class="text-muted fw-medium">Gestiona tus horarios y recursos de dictado</p>
    </div>
    
    <div class="row g-4 mb-4">
      <div class="col-md-6">
        <div class="card border border-olive border-opacity-25 shadow-sm rounded-3 p-4 bg-olive bg-opacity-10">
          <div class="d-flex align-items-center">
            <i class="bi bi-person-video3 fs-1 text-dark-green me-3"></i>
            <div>
              <h4 class="fw-bold text-darkest mb-0">{{ cursos.length }}</h4>
              <span class="text-muted small fw-medium">Cursos Asignados en este Ciclo</span>
            </div>
          </div>
        </div>
      </div>
      <div class="col-md-6">
        <div class="card border border-olive border-opacity-25 shadow-sm rounded-3 p-4 bg-beige bg-opacity-50">
          <div class="d-flex align-items-center">
            <i class="bi bi-inboxes fs-1 text-dark-green me-3"></i>
            <div>
              <h4 class="fw-bold text-darkest mb-0">12</h4>
              <span class="text-muted small fw-medium">Entregas de alumnos pendientes por calificar</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Contenedor general de Horarios de Dictado -->
    <div class="card border border-olive border-opacity-25 shadow-sm rounded-3">
      <div class="card-body p-4 p-md-5">
        <h5 class="fw-bold text-darkest mb-4">Cursos Activos (Tus asignaciones)</h5>
        
        <ng-container *ngIf="cursos.length > 0; else sinCursos">
          <div class="card border border-olive border-opacity-25 shadow-sm rounded-3 mb-3 hover-shadow transition-all" *ngFor="let curso of cursos; let i = index">
            <div class="card-body p-4">
              <div class="d-flex justify-content-between align-items-start mb-2">
                <h6 class="fw-bold text-green fs-5 mb-0">DOC-10{{i+1}} - {{ curso.nombre }}</h6>
                <span class="badge bg-beige text-darkest border border-olive px-3 rounded-pill fw-medium">Matrícula: 28/30</span>
              </div>
              <p class="text-muted small mb-3">{{ curso.descripcion }}</p>
              
              <div class="d-flex align-items-center text-secondary small flex-wrap gap-4 fw-medium">
                <span class="d-flex align-items-center"><i class="bi bi-building fs-5 me-2" style="color: #A3B18A"></i> Aula Virtual B</span>
                <span class="d-flex align-items-center"><i class="bi bi-calendar3 fs-5 me-2" style="color: #A3B18A"></i> Mar-Jue 19:00-21:00</span>
              </div>
            </div>
          </div>
        </ng-container>

        <ng-template #sinCursos>
          <div class="text-center py-5">
            <i class="bi bi-easel fs-1 text-muted opacity-50 mb-3 d-block"></i>
            <h5 class="text-muted fw-bold">Sin asignaciones</h5>
            <p class="text-muted small">Aún no se te han programado cursos para este semestre docente.</p>
          </div>
        </ng-template>

      </div>
    </div>
  `
})
export class ProfesorDashboardComponent {
  @Input() userName: string = '';
  @Input() cursos: any[] = [];
}

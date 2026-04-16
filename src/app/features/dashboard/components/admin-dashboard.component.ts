import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <style>
      .hover-scale { transition: transform 0.3s ease, box-shadow 0.3s ease; }
      .hover-scale:hover { transform: translateY(-5px); box-shadow: 0 10px 20px rgba(0,0,0,0.1) !important; cursor: pointer; }
      .chart-node { transition: all 0.2s ease; cursor: crosshair; }
      .chart-node:hover { r: 8; fill: #A3B18A; stroke: #3A5A40; stroke-width: 2; }
      .pie-chart { transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); }
      .pie-chart:hover { transform: scale(1.05) rotate(5deg); cursor: pointer; border: 4px solid #fff; }
    </style>
    <div class="row g-4 mb-4">
      <div class="col-md-3">
        <div class="glass-card h-100 p-3">
          <div class="d-flex justify-content-between align-items-start mb-3">
            <div class="bg-olive bg-opacity-25 text-dark-green rounded-3 d-flex justify-content-center align-items-center" style="width: 45px; height: 45px;">
               <i class="bi bi-journal-text fs-4"></i>
            </div>
            <span class="text-muted small fw-medium">Total Sistema</span>
          </div>
          <h2 class="fw-bold text-darkest mb-1">{{ totalCursos }}</h2>
          <small class="text-muted">Cursos gestionados</small>
        </div>
      </div>
      <div class="col-md-3">
        <div class="glass-card h-100 p-3">
          <div class="d-flex justify-content-between align-items-start mb-3">
            <div class="bg-olive bg-opacity-25 text-dark-green rounded-3 d-flex justify-content-center align-items-center" style="width: 45px; height: 45px;">
               <i class="bi bi-people fs-4"></i>
            </div>
            <span class="text-muted small fw-medium">Registros</span>
          </div>
          <h2 class="fw-bold text-darkest mb-1">3</h2>
          <small class="text-muted">Estudiantes Matriculados</small>
        </div>
      </div>
      <div class="col-md-3">
        <div class="glass-card h-100 p-3">
          <div class="d-flex justify-content-between align-items-start mb-3">
            <div class="bg-olive bg-opacity-25 text-dark-green rounded-3 d-flex justify-content-center align-items-center" style="width: 45px; height: 45px;">
               <i class="bi bi-cpu fs-4"></i>
            </div>
            <span class="text-muted small fw-medium">Carga Servidor</span>
          </div>
          <h2 class="fw-bold text-darkest mb-1">24%</h2>
          <small class="text-muted">Tráfico de Plataforma</small>
        </div>
      </div>
      <div class="col-md-3">
        <div class="glass-card h-100 p-3">
          <div class="d-flex justify-content-between align-items-start mb-3">
            <div class="bg-olive bg-opacity-25 text-green rounded-3 d-flex justify-content-center align-items-center" style="width: 45px; height: 45px;">
               <i class="bi bi-bug fs-4"></i>
            </div>
            <span class="text-muted small fw-medium">Soporte</span>
          </div>
          <h2 class="fw-bold text-darkest mb-1">0</h2>
          <small class="text-muted">Tickets Pendientes</small>
        </div>
      </div>
    </div>
    <div class="row g-4">
      <div class="col-md-7">
        <div class="glass-card h-100 p-4 hover-scale">
          <h5 class="fw-bold text-darkest mb-4">Inscripciones Netas (Tráfico Global)</h5>
          <div class="position-relative w-100 border-start border-bottom border-olive border-opacity-25 ps-2 pb-2" style="height: 220px;">
             <div class="position-absolute w-100 border-top border-olive border-opacity-10" style="top: 0%"></div>
             <div class="position-absolute w-100 border-top border-olive border-opacity-10" style="top: 25%"></div>
             <div class="position-absolute w-100 border-top border-olive border-opacity-10" style="top: 50%"></div>
             <div class="position-absolute w-100 border-top border-olive border-opacity-10" style="top: 75%"></div>
             <div class="position-absolute text-muted small fw-medium" style="left: -25px; top: -10px;">60</div>
             <div class="position-absolute text-muted small fw-medium" style="left: -25px; top: 22%;">45</div>
             <div class="position-absolute text-muted small fw-medium" style="left: -25px; top: 48%;">30</div>
             <div class="position-absolute text-muted small fw-medium" style="left: -25px; top: 73%;">15</div>
             <svg class="position-absolute w-100 h-100" style="left:0; top:0; overflow: visible;" viewBox="0 0 500 200" preserveAspectRatio="none">
                <polyline fill="none" stroke="#588157" stroke-width="3" style="filter: drop-shadow(0px 4px 6px rgba(88,129,87,0.3));" points="0,100 80,60 160,80 240,20 320,110 400,140 500,40"/>
                <circle class="chart-node" cx="0" cy="100" r="5" fill="#3A5A40"><title>Sep 2024: 30</title></circle>
                <circle class="chart-node" cx="80" cy="60" r="5" fill="#3A5A40"><title>Oct 2024: 42</title></circle>
                <circle class="chart-node" cx="160" cy="80" r="5" fill="#3A5A40"><title>Nov 2024: 36</title></circle>
                <circle class="chart-node" cx="240" cy="20" r="5" fill="#3A5A40"><title>Dic 2024: 55</title></circle>
                <circle class="chart-node" cx="320" cy="110" r="5" fill="#3A5A40"><title>Ene 2025: 27</title></circle>
                <circle class="chart-node" cx="400" cy="140" r="5" fill="#3A5A40"><title>Feb 2025: 18</title></circle>
                <circle class="chart-node" cx="500" cy="40" r="5" fill="#3A5A40"><title>Mar 2025: 48</title></circle>
             </svg>
          </div>
          <div class="d-flex justify-content-between mt-2 text-muted small px-3">
            <span>Sep '24</span><span>Nov '24</span><span>Ene '25</span><span>Mar '25</span>
          </div>
        </div>
      </div>
      <div class="col-md-5">
        <div class="glass-card h-100 p-4 hover-scale">
          <h5 class="fw-bold text-darkest mb-4 text-center">Cursos por Área Tecnológica</h5>
          <div class="d-flex flex-column justify-content-center align-items-center h-100 pb-3">
            <div class="rounded-circle shadow pie-chart mb-4" title="Distribución de Carreras" style="width: 200px; height: 200px; background: conic-gradient(#588157 0% 50%, #A3B18A 50% 80%, #344E41 80% 100%);"></div>
            <div class="d-flex justify-content-center flex-wrap gap-3 small w-100 px-3 mt-2">
              <span class="d-flex align-items-center text-muted fw-medium"><div class="rounded-circle me-2" style="width:12px; height:12px; background: #588157"></div> Desarrollo (50%)</span>
              <span class="d-flex align-items-center text-muted fw-medium"><div class="rounded-circle me-2" style="width:12px; height:12px; background: #A3B18A"></div> Sistemas (30%)</span>
              <span class="d-flex align-items-center text-muted fw-medium"><div class="rounded-circle me-2" style="width:12px; height:12px; background: #344E41"></div> Infraestructura (20%)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class AdminDashboardComponent {
  @Input() totalCursos: number = 0;
}

import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { DashboardRoutingModule } from './dashboard-routing-module';
import { Dashboard } from './dashboard';
import { InicioComponent } from './inicio.component';

import { AdminDashboardComponent } from './components/admin-dashboard.component';
import { ProfesorDashboardComponent } from './components/profesor-dashboard.component';
import { EstudianteDashboardComponent } from './components/estudiante-dashboard.component';

@NgModule({
  declarations: [Dashboard, InicioComponent],
  imports: [
    CommonModule, 
    RouterModule, 
    DashboardRoutingModule,
    AdminDashboardComponent,
    ProfesorDashboardComponent,
    EstudianteDashboardComponent
  ],
})
export class DashboardModule {}

import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';

const routes: Routes = [
  // Redirección por defecto
  {
    path: '',
    redirectTo: '/login',
    pathMatch: 'full'
  },
  // Módulo de Autenticación (Login)
  {
    path: 'login',
    loadChildren: () => import('./features/auth/auth-module').then((m) => m.AuthModule),
  },
  // Módulo de Dashboard (Maestro)
  {
    path: 'dashboard',
    canActivate: [AuthGuard],
    loadChildren: () => import('./features/dashboard/dashboard-module').then((m) => m.DashboardModule),
  },
  // Ruta: Cambiar contraseña (primer ingreso de alumnos)
  {
    path: 'cambiar-password',
    canActivate: [AuthGuard],
    loadChildren: () => import('./features/auth/auth-module').then((m) => m.AuthModule),
  },
  // Ruta comodín (Wildcard) para URLs inexistentes
  {
    path: '**',
    redirectTo: '/login'
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}

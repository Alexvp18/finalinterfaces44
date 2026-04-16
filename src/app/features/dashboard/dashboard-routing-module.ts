import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Dashboard } from './dashboard';
import { InicioComponent } from './inicio.component';
import { RoleGuard } from '../../core/guards/role.guard';

const routes: Routes = [
  { 
    path: '', 
    component: Dashboard,
    children: [
      { path: '', component: InicioComponent },
      { 
        path: 'cursos', 
        loadChildren: () => import('../cursos/cursos-module').then((m) => m.CursosModule) 
      },
      { 
        path: 'usuarios', 
        canActivate: [RoleGuard],
        data: { roles: ['admin'] },
        loadChildren: () => import('../usuarios/usuarios-module').then((m) => m.UsuariosModule) 
      }
    ]
  }
];
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class DashboardRoutingModule {}

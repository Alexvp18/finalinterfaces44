import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Auth } from './auth';
import { CambiarPasswordComponent } from './cambiar-password.component';

const routes: Routes = [
  { path: '', component: Auth },
  { path: 'setup', component: CambiarPasswordComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AuthRoutingModule {}

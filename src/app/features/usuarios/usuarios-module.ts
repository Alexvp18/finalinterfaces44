import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';

import { UsuariosRoutingModule } from './usuarios-routing-module';
import { Usuarios } from './usuarios';

@NgModule({
  declarations: [Usuarios],
  imports: [CommonModule, ReactiveFormsModule, UsuariosRoutingModule],
})
export class UsuariosModule {}

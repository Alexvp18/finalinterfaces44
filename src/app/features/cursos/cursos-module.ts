import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';

import { CursosRoutingModule } from './cursos-routing-module';
import { Cursos } from './cursos';

// Pipes y Directivas Standalone
import { EstadoCursoPipe } from '../../shared/pipes/estado-curso.pipe';
import { ResaltarDirective } from '../../shared/directives/resaltar.directive';

@NgModule({
  declarations: [Cursos],
  imports: [
    CommonModule, 
    CursosRoutingModule, 
    ReactiveFormsModule,
    EstadoCursoPipe,
    ResaltarDirective
  ],
})
export class CursosModule {}

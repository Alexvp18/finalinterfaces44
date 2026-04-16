import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'estadoCurso',
  standalone: true
})
export class EstadoCursoPipe implements PipeTransform {
  transform(value: string | boolean): string {
    if (value === true || value === 'Activo') {
      return '🟢 Activo';
    }
    return '🔴 Finalizado';
  }
}

import { EstadoCurso } from './enums.model';

export interface Curso {
  id: number;
  nombre: string;
  descripcion: string;
  estado: EstadoCurso;
  profesor_id: number;
}

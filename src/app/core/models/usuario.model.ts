import { RolUsuario } from './enums.model';

export interface Usuario {
  id: number;
  nombre: string;
  correo: string;
  contrasena?: string; 
  rol: RolUsuario;
  // Campos dinámicos para alumnos en db.json
  usuario?: string;
  cursos_ids?: number[]; // Lista de IDs de cursos matriculados
  ciclo?: string;
  primerIngreso?: boolean;
}

import { Usuario } from './usuario.model';

export interface AuthResponse {
  token: string;
  // Omit es una utilidad poderosa de TypeScript. 
  // Crea un tipo a partir de Usuario, exluyendo explícitamente "contrasena".
  usuario: Omit<Usuario, 'contrasena'>; 
}

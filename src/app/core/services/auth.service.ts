import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { RolUsuario } from '../models/enums.model';
import { AuthResponse } from '../models/auth-response.model';

@Injectable({ providedIn: 'root' })
export class AuthService {

  private readonly TOKEN_KEY  = 'jwt_token';
  private readonly USER_KEY   = 'user_data';
  private readonly PRIMER_KEY = 'primer_ingreso';
  private readonly API_URL    = 'http://localhost:3000/usuarios';

  constructor(private http: HttpClient) {}

  // ── Login hardcoded para staff fijo ───────────────────────────
  private loginHardcoded(codigo: string, clave: string): AuthResponse | null {
    if (codigo === 'admin'      && clave === '123456')
      return { token: 'token-admin-123',  usuario: { id: 1, nombre: 'Administrador del Sistema', correo: 'admin@eduplatform.com',  rol: RolUsuario.ADMIN } };
    if (codigo === 'profesor'   && clave === '123')
      return { token: 'token-prof-123',   usuario: { id: 2, nombre: 'Juan Profesor',             correo: 'juan@eduplatform.com',    rol: RolUsuario.PROFESOR } };
    if (codigo === 'profesor2'  && clave === '123')
      return { token: 'token-prof2-123',  usuario: { id: 4, nombre: 'María García',              correo: 'maria@eduplatform.com',   rol: RolUsuario.PROFESOR } };
    if (codigo === 'profesor3'  && clave === '123')
      return { token: 'token-prof3-123',  usuario: { id: 5, nombre: 'Luis Mendoza',              correo: 'luis@eduplatform.com',    rol: RolUsuario.PROFESOR } };
    if (codigo === 'estudiante' && clave === '123')
      // Carlos Estudiante (Demo) con el nuevo formato
      return { token: 'token-est-123',    usuario: { id: 3, nombre: 'Carlos Estudiante',         correo: 'carlos@eduplatform.com',  rol: RolUsuario.ESTUDIANTE, cursos_ids: [1, 2] } };
    return null;
  }

  // ── Login síncrono (staff) ─────────────────────────────────────
  login(codigo: string, clave: string): boolean {
    const res = this.loginHardcoded(codigo, clave);
    if (res) {
      this.saveSession(res);
      localStorage.removeItem(this.PRIMER_KEY);
      return true;
    }
    return false;
  }

  // ── Login asíncrono (alumnos dinámicos desde API) ──────────────
  loginFromApi(usuario: string, contrasena: string): Observable<boolean> {
    // Obtenemos todos los usuarios para validar localmente (más robusto)
    return this.http.get<any[]>(this.API_URL).pipe(
      map((users) => {
        const u = users.find(x => x.usuario === usuario && x.contrasena === contrasena);
        if (u) {
          const authUser: any = {
            id: u.id,
            nombre: u.nombre,
            correo: u.correo,
            rol: u.rol as RolUsuario,
            cursos_ids: u.cursos_ids, // Usamos el nuevo arreglo
            ciclo: u.ciclo
          };
          
          // Compatibilidad: si solo tiene curso_id, lo convertimos a array
          if (u.curso_id && !u.cursos_ids) {
            authUser.cursos_ids = [Number(u.curso_id)];
          }

          this.saveSession({
            token: `token-dynamic-${u.id}`,
            usuario: authUser
          });

          if (u.primerIngreso === true) {
            localStorage.setItem(this.PRIMER_KEY, 'true');
          } else {
            localStorage.removeItem(this.PRIMER_KEY);
          }
          return true;
        }
        return false;
      }),
      catchError(() => of(false))
    );
  }

  // ── Primer ingreso ─────────────────────────────────────────────
  esPrimerIngreso(): boolean {
    return localStorage.getItem(this.PRIMER_KEY) === 'true';
  }

  clearPrimerIngreso(): void {
    localStorage.removeItem(this.PRIMER_KEY);
  }

  // ── Sesión ─────────────────────────────────────────────────────
  getUser(): any {
    const u = localStorage.getItem(this.USER_KEY);
    return u ? JSON.parse(u) : null;
  }

  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
    localStorage.removeItem(this.PRIMER_KEY);
  }

  private saveSession(response: AuthResponse): void {
    localStorage.setItem(this.TOKEN_KEY, response.token);
    localStorage.setItem(this.USER_KEY, JSON.stringify(response.usuario));
  }
}

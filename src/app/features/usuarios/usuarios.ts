import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Usuario } from '../../core/models/usuario.model';
import { RolUsuario } from '../../core/models/enums.model';
import { UsuarioService } from '../../core/services/usuario.service';
import { CursoService } from '../../core/services/curso.service';

@Component({
  selector: 'app-usuarios',
  standalone: false,
  templateUrl: './usuarios.html',
  styleUrl: './usuarios.css',
})
export class Usuarios implements OnInit {
  usuarios: Usuario[] = [];
  cursos: any[] = [];
  inscripcionForm!: FormGroup;
  mostrarFormInscripcion: boolean = false;

  // Credenciales generadas para mostrar en el modal
  credencialesGeneradas: { nombre: string; usuario: string; clave: string } | null = null;

  // Edición de cursos de un alumno
  alumnoEditandoId: any = null;
  cursosEditForm!: FormGroup;

  constructor(
    private usuarioService: UsuarioService,
    private cursoService: CursoService,
    private cdr: ChangeDetectorRef,
    private fb: FormBuilder
  ) {
    this.inscripcionForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      correo: ['', [Validators.required, Validators.email]],
      ciclo: ['Primer Ciclo', Validators.required],
      cursos_ids: [[], [Validators.required, Validators.minLength(1)]] // Múltiples cursos
    });

    this.cursosEditForm = this.fb.group({
      cursos_ids: [[], [Validators.required, Validators.minLength(1)]]
    });
  }

  ngOnInit(): void {
    this.usuarioService.getUsuarios().subscribe({
      next: (res) => { this.usuarios = res; this.cdr.detectChanges(); },
      error: (err) => console.error('Error cargando usuarios', err)
    });

    this.cursoService.getCursos().subscribe({
      next: (res) => { this.cursos = res; this.cdr.detectChanges(); },
      error: (err) => console.error('Error cargando cursos', err)
    });
  }

  /** Genera un nombre de usuario a partir del nombre completo */
  private generarUsuario(nombre: string): string {
    const partes = nombre.trim().toLowerCase().split(' ');
    const base = partes[0].replace(/[^a-z]/g, '');
    const inicial = partes[1] ? partes[1].charAt(0).toUpperCase() : '';
    return base + inicial + Math.floor(Math.random() * 90 + 10);
  }

  /** Genera contraseña aleatoria de 8 chars */
  private generarContrasena(): string {
    const chars = 'ABCDEFGHJKMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789';
    return Array.from({ length: 8 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
  }

  inscribirAlumno(): void {
    if (this.inscripcionForm.valid) {
      const { nombre, correo, ciclo, cursos_ids } = this.inscripcionForm.value;

      const usuarioGenerado = this.generarUsuario(nombre);
      const claveGenerada = this.generarContrasena();

      // Convertimos los IDs a números por seguridad
      const idsConvertidos = (cursos_ids as any[]).map(id => Number(id));

      const nuevoEstudiante: any = {
        nombre,
        correo,
        rol: RolUsuario.ESTUDIANTE,
        usuario: usuarioGenerado,
        contrasena: claveGenerada,
        ciclo,
        cursos_ids: idsConvertidos,
        primerIngreso: true
      };

      this.usuarioService.crearUsuario(nuevoEstudiante).subscribe({
        next: (creado: any) => {
          this.usuarios.push(creado);
          this.credencialesGeneradas = { nombre, usuario: usuarioGenerado, clave: claveGenerada };
          this.inscripcionForm.reset({ ciclo: 'Primer Ciclo', cursos_ids: [] });
          this.mostrarFormInscripcion = false;
          this.cdr.detectChanges();
        },
        error: (err: any) => console.error('Error inscribiendo alumno', err)
      });
    }
  }

  /** Inicia edición de cursos del alumno */
  iniciarEdicionCurso(alumno: any): void {
    this.alumnoEditandoId = alumno.id;
    // Pre-seleccionamos los cursos actuales
    const actuales = alumno.cursos_ids || (alumno.curso_id ? [alumno.curso_id] : []);
    this.cursosEditForm.patchValue({ cursos_ids: actuales });
  }

  /** Guarda los nuevos cursos para el alumno */
  guardarCursosAlumno(): void {
    if (this.cursosEditForm.valid && this.alumnoEditandoId !== null) {
      const idsNuevos = (this.cursosEditForm.value.cursos_ids as any[]).map(id => Number(id));
      
      this.usuarioService.actualizarUsuario(this.alumnoEditandoId, { cursos_ids: idsNuevos } as any).subscribe({
        next: () => {
          const idx = this.usuarios.findIndex((u: any) => u.id === this.alumnoEditandoId);
          if (idx !== -1) {
             (this.usuarios[idx] as any).cursos_ids = idsNuevos;
             delete (this.usuarios[idx] as any).curso_id; // Limpieza de campo antiguo
          }
          this.alumnoEditandoId = null;
          this.cdr.detectChanges();
        },
        error: (err: any) => console.error('Error actualizando cursos del alumno', err)
      });
    }
  }

  getNombresCursos(cursosIds: any[] | undefined, cursoIdUnico?: any): string {
    const ids = cursosIds || (cursoIdUnico ? [cursoIdUnico] : []);
    if (!ids || ids.length === 0) return 'Sin cursos';
    
    return ids.map(id => {
      const c = this.cursos.find(x => Number(x.id) === Number(id));
      return c ? c.nombre : null;
    }).filter(n => n !== null).join(', ');
  }

  getEstudiantes(): any[] {
    return this.usuarios.filter((u: any) => u.rol === RolUsuario.ESTUDIANTE);
  }

  getProfesores(): Usuario[] {
    return this.usuarios.filter(u => u.rol === RolUsuario.PROFESOR);
  }
}

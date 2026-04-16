import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Curso } from '../../core/models/curso.model';
import { CursoService } from '../../core/services/curso.service';
import { AuthService } from '../../core/services/auth.service';
import { UsuarioService } from '../../core/services/usuario.service';

@Component({
  selector: 'app-cursos',
  standalone: false,
  templateUrl: './cursos.html',
  styleUrl: './cursos.css',
})
export class Cursos implements OnInit {
  cursos: Curso[] = [];
  cursoForm!: FormGroup;
  cursoEditandoId: number | null = null;
  
  userRole: string = '';
  userId: number = 0;
  profesores: any[] = []; // Lista de profesores para el selector

  constructor(
    private cursoService: CursoService,
    private cdr: ChangeDetectorRef,
    private fb: FormBuilder,
    private authService: AuthService,
    private usuarioService: UsuarioService
  ) {
    this.cursoForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(4)]],
      descripcion: ['', [Validators.required, Validators.minLength(10)]],
      estado: ['Activo', Validators.required],
      profesor_id: [null, Validators.required]  // Campo para asignar profesor
    });
  }

  ngOnInit(): void {
    const user = this.authService.getUser();
    if (user) {
      this.userRole = user.rol.toLowerCase();
      this.userId = user.id;
    }

    // Cargar cursos
    this.cursoService.getCursos().subscribe({
      next: (res) => {
        if (this.userRole === 'profesor') {
          this.cursos = res.filter(c => c.profesor_id === this.userId);
        } else {
          this.cursos = res;
        }
        this.cdr.detectChanges();
      },
      error: (err) => console.error('Error cargando cursos', err)
    });

    // Cargar lista de profesores (solo para el admin que crea cursos)
    if (this.userRole === 'admin' || !this.userRole) {
      this.usuarioService.getUsuarios().subscribe({
        next: (usuarios) => {
          // Filtrar solo usuarios con rol Profesor
          this.profesores = usuarios.filter((u: any) => u.rol === 'Profesor');
          this.cdr.detectChanges();
        },
        error: (err) => console.error('Error cargando profesores', err)
      });
    }
  }

  agregarCurso(): void {
    if (this.cursoForm.valid) {
      if (this.cursoEditandoId !== null) {
        // Lógica de EDICIÓN (PUT)
        const cursoActualizado: Partial<Curso> = {
          nombre: this.cursoForm.value.nombre,
          descripcion: this.cursoForm.value.descripcion,
          estado: this.cursoForm.value.estado,
          profesor_id: Number(this.cursoForm.value.profesor_id)
        };
        this.cursoService.actualizarCurso(this.cursoEditandoId, cursoActualizado).subscribe({
          next: (res) => {
            const index = this.cursos.findIndex(c => c.id === this.cursoEditandoId);
            if (index !== -1) {
              this.cursos[index] = { ...this.cursos[index], ...res };
            }
            this.finalizarProcesoFormulario();
          },
          error: (err) => console.error('Error actualizando curso', err)
        });
      } else {
        // Lógica de CREACIÓN (POST) - ya incluye profesor_id desde el formulario
        const nuevoCurso: Omit<Curso, 'id'> = {
          nombre: this.cursoForm.value.nombre,
          descripcion: this.cursoForm.value.descripcion,
          estado: this.cursoForm.value.estado,
          profesor_id: Number(this.cursoForm.value.profesor_id)
        };

        this.cursoService.crearCurso(nuevoCurso).subscribe({
          next: (cursoCreado) => {
            this.cursos.push(cursoCreado); 
            this.finalizarProcesoFormulario();
          },
          error: (err) => console.error('Error creando curso', err)
        });
      }
    }
  }

  cargarCursoParaEdicion(curso: Curso): void {
    this.cursoEditandoId = curso.id;
    this.cursoForm.patchValue({
      nombre: curso.nombre,
      descripcion: curso.descripcion,
      estado: curso.estado,
      profesor_id: curso.profesor_id
    });
  }

  eliminarCurso(id: number): void {
    if (confirm('¿Estás seguro de que deseas eliminar este curso?')) {
      this.cursoService.eliminarCurso(id).subscribe({
        next: () => {
          this.cursos = this.cursos.filter(c => c.id !== id);
          this.cdr.detectChanges();
        },
        error: (err) => console.error('Error eliminando curso', err)
      });
    }
  }

  // Devuelve el nombre del profesor asignado a un curso
  getNombreProfesor(profesorId: number): string {
    const prof = this.profesores.find(p => Number(p.id) === Number(profesorId));
    return prof ? prof.nombre : 'Sin asignar';
  }

  private finalizarProcesoFormulario(): void {
    this.cursoEditandoId = null;
    this.cursoForm.reset({ estado: 'Activo', profesor_id: null });
    this.cdr.detectChanges();
  }
}

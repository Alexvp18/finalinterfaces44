# 🎓 EduPlatform: Sistema de Gestión Académica Premium

EduPlatform es una plataforma educativa de vanguardia desarrollada con **Angular**, diseñada para ofrecer una experiencia de usuario fluida, segura y visualmente impactante. Implementa un diseño **Liquid Glass (Glassmorphism)** con una arquitectura robusta orientada a la gestión de roles (Administrador, Profesor y Estudiante).

## 🚀 Características Principales

### 💎 Diseño de Vanguardia (UI/UX)
- **Interfaz Liquid Glass**: Uso extensivo de filtros de desenfoque (`backdrop-filter`), gradientes orgánicos y micro-animaciones para una estética premium.
- **Diseño Responsivo**: Adaptado para una navegación cómoda en cualquier dispositivo.
- **Micro-interacciones**: Transiciones suaves y feedback visual inmediato (indicadores de carga, alertas de error dinámicas).

### 🛡️ Seguridad y Autenticación PRO
- **Login Híbrido**: Autenticación doble que maneja staff estático (hardcoded) y alumnos dinámicos (vía API).
- **Flujo de Primer Ingreso**: Los alumnos nuevos son obligados a cambiar su contraseña generada aleatoriamente al iniciar sesión por primera vez.
- **Protección de Rutas**: Implementación de `AuthGuard` para evitar accesos no autorizados.
- **Intercepción de Peticiones**: Servicio de interceptores para manejo automático de tokens y errores de autorización.

### 📋 Gestión Académica (Admin)
- **Inscripción Inteligente**: Generación automática de nombres de usuario y claves seguras al registrar alumnos.
- **Soporte Multimatrícula**: Capacidad de inscribir a un alumno en múltiples cursos simultáneamente.
- **Panel de Control**: Gestión en tiempo real de cursos, alumnos y personal docente.

### 📊 Dashboards Especializados
- **Admin**: Control total de la población académica y cursos.
- **Profesor**: Gestión de alumnos matriculados por curso.
- **Estudiante**: Visualización de cursos, materiales y progreso (optimizado para mostrar estados "limpios" en nuevos inicios de ciclo).

## 🛠️ Tecnologías Utilizadas

- **Frontend**: Angular (v19+), TypeScript.
- **Estilos**: Vanilla CSS con variables personalizadas (Design System) y Bootstrap 5 para el layout.
- **Backend Simulado**: JSON Server para persistencia de datos en tiempo real.
- **Iconografía**: Bootstrap Icons.

## 🏁 Instrucciones de Instalación y Uso

### 1. Clonar el repositorio y dependencias
```bash
npm install
```

### 2. Iniciar la Base de Datos (JSON Server)
**Importante**: El servidor de datos debe estar corriendo para habilitar el login de alumnos y la multimatrícula.
```bash
npm run api
```

### 3. Iniciar la Aplicación
```bash
npm run start
```
La plataforma estará disponible en `http://localhost:4200`.

## 🔑 Credenciales de Prueba

| Rol | Usuario | Contraseña |
| :--- | :--- | :--- |
| **Administrador** | `admin` | `123456` |
| **Profesor** | `profesor` | `123` |
| **Estudiante Demo** | `estudiante` | `123` |

---
*Desarrollado como proyecto de alta gama para la asignatura de Desarrollo de Interfaces.*

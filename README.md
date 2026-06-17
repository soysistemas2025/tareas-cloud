# Tareas Colaborativas en Tiempo Real

## Descripción

Tareas Colaborativas en Tiempo Real es una aplicación web desarrollada como práctica de Cloud Computing. Su objetivo es permitir la gestión de tareas mediante una interfaz sencilla conectada a una base de datos en la nube utilizando Supabase.

La aplicación permite crear tareas, asignarlas a un responsable, marcarlas como completadas, reabrirlas en caso de ser necesario y eliminarlas. Toda la información se almacena en la nube, permitiendo una gestión centralizada de los datos.

---

## Objetivos del Proyecto

* Implementar una aplicación web conectada a una base de datos en la nube.
* Utilizar servicios Backend as a Service (BaaS) mediante Supabase.
* Aplicar conceptos de Cloud Computing.
* Gestionar versiones del proyecto utilizando Git y GitHub.
* Publicar la aplicación en Internet mediante Vercel.
* Desarrollar una interfaz web funcional y responsiva.

---

## Tecnologías Utilizadas

### Frontend

* HTML5
* CSS3
* JavaScript

### Backend y Base de Datos

* Supabase

### Control de Versiones

* Git
* GitHub

### Despliegue

* Vercel

### Entorno de Desarrollo

* Visual Studio Code
* Node.js

---

## Funcionalidades

* Crear nuevas tareas.
* Asignar responsables a las tareas.
* Visualizar tareas registradas.
* Marcar tareas como completadas.
* Reabrir tareas completadas.
* Eliminar tareas existentes.
* Almacenamiento de información en la nube mediante Supabase.

---

## Estructura del Proyecto

```text
tareas-cloud/
│
├── index.html
├── style.css
├── app.js
└── README.md
```

---

## Instrucciones de Instalación

### 1. Clonar el repositorio

```bash
git clone https://github.com/soysistemas2025/tareas-cloud.git
```

### 2. Ingresar al directorio del proyecto

```bash
cd tareas-cloud
```

### 3. Abrir el proyecto en Visual Studio Code

```bash
code .
```

### 4. Configurar Supabase

Crear un proyecto en Supabase y obtener:

* Project URL
* Anon Public Key

Posteriormente configurar dichos valores en el archivo `app.js`.

### 5. Ejecutar el proyecto

Abrir el archivo `index.html` utilizando Live Server o cualquier servidor local compatible.

---

## Base de Datos

La aplicación utiliza una tabla denominada:

```sql
tareas
```

La tabla almacena la información relacionada con:

* Título de la tarea.
* Responsable.
* Estado de la tarea.
* Fecha de creación.

---

## Capturas de Pantalla

### Pantalla Principal

[Insertar captura aquí]

### Registro de Tareas

[Insertar captura aquí]

### Tarea Completada

[Insertar captura aquí]

### Gestión de Tareas

[Insertar captura aquí]

---

## Autor

Proyecto desarrollado como práctica académica de Cloud Computing utilizando Supabase, GitHub y Vercel.

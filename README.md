# UniEventos - Plataforma de Gestión de Eventos Académicos (React)

Aplicación web desarrollada en **React** para gestionar eventos académicos universitarios (conferencias, talleres y seminarios dirigidos a estudiantes y docentes) y administrar la inscripción de participantes, correspondiente al **Producto Académico N° 04 - Evaluación Final**.

## Funcionalidades Implementadas

### Gestión de Eventos
- Registrar nuevos eventos académicos (`/eventos/nuevo`).
- Visualizar eventos en tarjetas responsivas y detalle completo (`/eventos`, `/eventos/:id`).
- Buscar eventos por título, ponente o lugar, y filtrar por tipo y público objetivo.
- Actualizar eventos existentes (`/eventos/editar/:id`).
- Eliminar eventos con confirmación previa.

### Gestión de Participantes e Inscripciones
- Registrar estudiantes y docentes (`/participantes`).
- Inscribir participantes en eventos con validación de duplicados y control de cupos (`/inscripciones` y `/eventos/:id`).
- Consultar inscritos filtrando por evento y cancelar inscripciones.

## Tecnologías Utilizadas
- **React 18** + **Vite**
- **React Router DOM 6** (navegación SPA)
- **Axios** (consumo de API REST)
- **Bootstrap 5** (interfaz moderna y responsive)
- **JSON Server** (API REST local con `db.json` en el puerto `3001`)
- **Jest** y **React Testing Library** (pruebas unitarias, de componentes y de integración)

## Cómo ejecutar el proyecto en Visual Studio Code

1. **Descomprimir el archivo `.zip`** y abrir la carpeta `eventos-academicos-react` en **Visual Studio Code**.
2. Abrir la terminal integrada (`Ctrl + ñ` o `Terminal > New Terminal`) e instalar las dependencias:
   ```bash
   npm install
   ```
3. **Ejecutar la API REST y la aplicación React juntas:**
   ```bash
   npm run dev:full
   ```
   *(También puedes correrlas en dos terminales separadas: `npm run server` para la API en `http://localhost:3001` y `npm run dev` para React en `http://localhost:5173`).*

4. **Ejecutar las pruebas automatizadas (Jest + React Testing Library):**
   ```bash
   npm test
   ```

## Subir a GitHub (Entregable 1)
```bash
git init
git add .
git commit -m "feat: estructura inicial y CRUD de eventos academicos en React"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/TU_REPOSITORIO.git
git push -u origin main
```

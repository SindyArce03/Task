# Task
Aplicación web para administrar una lista de tareas

## Tecnologías usadas
-Frontend: Angular, diseño responsivo.
-Backend: Node.js, Express.js.
-Base de datos: MySQL.
-ORM: Sequelize.
-Autenticación: JWT (JSON Web Tokens) y bcryptjs.

## Estructura del código
El proyecto está organizado en dos directorios principales:

## Backend
-'src/config': Configuración de la base de datos.
-'src/controllers': Lógica de negocio (Auth, Tareas, Listas).
-'src/models': Modelos de datos (sequelize).
-'src/routes': Definición de rutas de la API.
-'src/index.js': Punto de entrada del servidor.

## Frontend
-'src/app/components': Componentes visuales (Login, dashboard, Modal).
-'src/app/services':Comunicación con la API (HTTP Client).

## Configuración de la base de datos
1. Tener MySQL instalado y en ejecucion. También puede usar XAMPP para iniciar el servidor MySQL requerido para la conexión a la base de datos.
2. El archivo 'schema.sql' contiene la estructura de la base de datos utilizada por el proyecto.
3. Configura tus credenciales en los archivos 'backend/.env.example' y 'src/config/db.js':
   PORT=3000
   JWT_SECRET=your_jwt_secret_key
   DB_NAME=db_task
   DB_USER=
   DB_PASS=
   DB_HOST=localhost

## Instalación y ejecución
Pasos para ejecutar el proyecto localmente. (Necesita dos terminales bash).

## Backend (Servidor)
bash
cd backend
npm install #Instalar dependencias
npm run dev #Iniciar en modo desarrollo
Ctrl + c #Detener la ejecución

El servidor estará en ejecución en: 'http://localhost:3000'

## Frontend
bash
cd frontend
npm install #Instalar dependencias
npm start #Iniciar servidor de angular
Ctrl + c #Detener la ejecución

La aplicación abrirá en: 'http://localhost:4200'
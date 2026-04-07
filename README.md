# Servidor Node.js con Express

## Descripción

Este proyecto implementa un servidor básico utilizando Node.js y Express. El objetivo es servir contenido web, crear rutas públicas y registrar accesos a ciertas rutas mediante el sistema de archivos.

El servidor permite:

* Servir contenido HTML y JSON mediante rutas.
* Servir archivos estáticos desde la carpeta `/public`.
* Registrar accesos a rutas en un archivo `log.txt`.

---

# Estructura del proyecto

```
gestion_usuarios_y_datos
│
├── controllers
│   └── serverController.js
│
├── routes
│   └── serverRoutes.js
│
├── middlewares
│   └── logger.js
│
├── public
│   └── index.html
│
├── logs
│   └── log.txt
│
├── index.js
├── package.json
├── README.md
└── .gitignore
```

La estructura del proyecto separa responsabilidades para facilitar el mantenimiento y la escalabilidad del backend.

---

# Requisitos del sistema

* Node.js instalado
* npm (incluido con Node.js)

Dependencias principales

express → framework para crear servidores y APIs.

dotenv → permite utilizar variables de entorno.

Dependencias de desarrollo

nodemon → reinicia automáticamente el servidor al detectar cambios en el código.

---

# Instalación

1. Clonar el repositorio

```
git clone <URL_DEL_REPOSITORIO>
```

2. Entrar en la carpeta del proyecto

```
cd nombre-del-proyecto
```

3. Instalar dependencias

```
npm install
```


---

# Ejecución del proyecto

Scripts disponibles:

npm run dev

Ejecuta el servidor en modo desarrollo utilizando nodemon, reiniciando automáticamente cuando se realizan cambios en el código.

npm start

Ejecuta el servidor en modo estándar utilizando Node.js.

El servidor se ejecutará en:

http://localhost:3000

---

# Rutas disponibles

### Ruta principal

```
GET /
```

Devuelve una respuesta en HTML.

---

### Estado del servidor

```
GET /status
```

Devuelve una respuesta en formato JSON:

```
{
  "status": "ok",
  "mensaje": "Servidor funcionando correctamente"
}
```

---

# Archivos estáticos

La carpeta `/public` se utiliza para servir archivos estáticos mediante `express.static()`.

Ejemplo de acceso:

```
http://localhost:3000/index.html
```

---

# Registro de accesos

Cada vez que se accede a una ruta, se registra en el archivo:

```
logs/log.txt
```

Formato del registro:

```
fecha - hora - ruta accedida
```

Ejemplo:

```
13/03/2026 - 22:15:01 - Ruta accedida: /
```
Esto se implementa utilizando el módulo fs de Node.js con la función appendFile().
---

# Decisiones de diseño

Se utilizó una estructura modular separando:

* **routes:** definición de rutas
* **controllers:** lógica de las rutas
* **middlewares:** funcionalidades reutilizables (registro de visitas)
* **public:** archivos estáticos
* **logs:** almacenamiento de registros

Esta organización permite escalar el proyecto fácilmente para futuras funcionalidades como integración con bases de datos o autenticación.

---
## Decisiones de diseño

**Archivo principal**
Se eligió **index.js** como archivo principal por ser una convención común en proyectos con Node.js. Este archivo funciona como punto de entrada de la aplicación, donde se configura el servidor, los middlewares y las rutas.

**Scripts de ejecución**
Se configuraron los scripts `npm start` y `npm run dev` en *package.json*.
`npm start` ejecuta la aplicación con Node.js en modo estándar, mientras que `npm run dev` utiliza **nodemon** para reiniciar automáticamente el servidor durante el desarrollo.


**Uso de la carpeta /public**
Se utilizó la carpeta **/public** para servir archivos estáticos mediante `express.static()`. Esto permite entregar recursos como HTML directamente al navegador y mantener separada la lógica del servidor del contenido del cliente.

Segunda parte del trabajo, modulo 7 

# Tecnologías utilizadas

- Node.js
- Express
- PostgreSQL
- Sequelize
- dotenv
- nodemon

Cliente de conexión

Se utilizó el paquete pg porque es el cliente oficial para conectar Node.js con PostgreSQL. Permite manejar pools de conexión y ejecutar consultas SQL de forma eficiente.

Protección de datos sensibles

Las credenciales de la base de datos se almacenan en un archivo .env, evitando que datos sensibles se incluyan en el código fuente o repositorio público.

Base de datos

Este proyecto se conecta a una base de datos relacional utilizando PostgreSQL y el ORM Sequelize.

La conexión se configura en la carpeta:

config/

Las credenciales de conexión se almacenan en un archivo .env para proteger información sensible.

Ejemplo:

DB_NAME=nombre_base_datos
DB_USER=usuario
DB_PASS=contraseña
DB_HOST=localhost
DB_DIALECT=postgres
PORT=3000
Este archivo no se incluye en el repositorio por motivos de seguridad.

Al iniciar el servidor, Sequelize sincroniza los modelos con la base de datos para crear las tablas necesarias.

# Creación de la base de datos

Antes de ejecutar el proyecto es necesario crear una base de datos en PostgreSQL.

Ejemplo usando psql:

CREATE DATABASE gestion_usuarios;

Modelos

Se definieron los siguientes modelos utilizando Sequelize:

Usuario

Representa a los usuarios del sistema.

Campos principales:

id
nombre
email
password
Pedido

Representa los pedidos realizados por los usuarios.

Campos principales:


id
producto
precio
usuarioId (clave foránea)

Se implementó una relación uno a muchos entre usuarios y pedidos.

Un usuario puede tener muchos pedidos.

Usuario.hasMany(Pedido, {
  foreignKey: "usuarioId"
});

Cada pedido pertenece a un usuario.

Pedido.belongsTo(Usuario, {
  foreignKey: "usuarioId"
});

Esto permite consultar usuarios junto con sus pedidos utilizando include.

# Pruebas de la API

Las rutas del servidor pueden probarse utilizando herramientas como:

Postman
Thunder Client (VS Code)
Insomnia

Ejemplo de creación de usuario con pedido:

POST /usuarios-transaccion

{
  "nombre": "Carlos",
  "email": "carlos@example.com",
  "password": "123456",
  "producto": "Laptop",
  "precio": 1500
}

Operaciones CRUD

El backend implementa operaciones completas de creación, lectura, actualización y eliminación de usuarios.

Obtener usuarios
GET /usuarios

Devuelve la lista de usuarios registrados.

Crear usuario con pedido (transacción)
POST /usuarios-transaccion

Crea un usuario y un pedido asociado utilizando una transacción para asegurar la consistencia de los datos.

Actualizar usuario
PUT /usuarios/:id

Permite modificar la información de un usuario existente.

Eliminar usuario
DELETE /usuarios/:id

Elimina un usuario del sistema después de validar su existencia.

Transacciones

Para proteger operaciones críticas se implementó el uso de transacciones con Sequelize.

La operación crearUsuarioConPedido realiza dos acciones consecutivas:

Crear un usuario
Crear un pedido asociado

Si alguna operación falla, se ejecuta un rollback para evitar datos inconsistentes.

Ejemplo conceptual:

BEGIN TRANSACTION
crear usuario
crear pedido
COMMIT

Si ocurre un error:

ROLLBACK

Esto garantiza la integridad de la base de datos.

Consulta con relaciones

Se implementó una ruta que permite obtener usuarios junto con sus pedidos.

GET /usuarios-pedidos

Esta consulta utiliza la opción include de Sequelize para traer los datos relacionados en una sola consulta.

Ejemplo de respuesta:

{
  "id": 1,
  "nombre": "Juan",
  "pedidos": [
    {
      "id": 1,
      "producto": "Laptop",
      "precio": 1500
    }
  ]
}
Ventajas del uso de ORM

Se utilizó Sequelize como ORM para simplificar la interacción con la base de datos.

Entre sus ventajas:

Permite trabajar con modelos en JavaScript en lugar de SQL manual
Facilita la definición de relaciones entre tablas
Mejora la legibilidad y mantenimiento del código
Reduce errores en las consultas

---

# API REST (Módulo 8)

La aplicación expone una API RESTful que permite interactuar con los recursos mediante HTTP.

## Autenticación (JWT)

### Login

POST /api/login

Permite autenticarse y obtener un token JWT.

Ejemplo:

{
  "email": "juan@gmail.com",
  "password": "1234"
}

Respuesta:

{
  "token": "eyJhbGciOiJIUzI1NiIs..."
}

El token debe enviarse en los headers:

Authorization: TOKEN

---

## Usuarios

### Obtener usuarios (PROTEGIDA)

GET /api/usuarios

### Crear usuario

POST /api/usuarios

### Actualizar usuario

PUT /api/usuarios/:id

### Eliminar usuario

DELETE /api/usuarios/:id

---

## Archivos

### Subir archivo

POST /api/upload

Tipo: form-data  
Campo: archivo

---

### Listar archivos

GET /api/archivos

---

### Eliminar archivo

DELETE /api/archivos/:nombre

---

## Seguridad

Se implementó autenticación mediante JWT para proteger rutas sensibles como la obtención y eliminación de usuarios.

---

## Subida de archivos

Se utilizó multer para gestionar la subida de archivos, almacenándolos en la carpeta /uploads.

Los archivos pueden visualizarse accediendo a:

http://localhost:3000/uploads/nombre-del-archivo

---

# Justificación técnica

Se decidió implementar una API RESTful para permitir la comunicación entre el backend y posibles clientes externos como aplicaciones web o móviles.

Se utilizó JWT para la autenticación, ya que permite manejar sesiones sin estado (stateless), mejorando la escalabilidad del sistema.

La estructura del proyecto se organizó en controllers, routes y middlewares para separar responsabilidades y facilitar el mantenimiento.

Para la gestión de archivos se utilizó multer, permitiendo la carga y almacenamiento eficiente en el servidor.

Se aplicaron métodos HTTP estándar (GET, POST, PUT, DELETE) siguiendo buenas prácticas REST.

# Autenticación y autorización

La API utiliza autenticación basada en JWT (JSON Web Token).

Para acceder a rutas protegidas, el cliente debe:

Iniciar sesión en:
POST /api/login
Obtener un token JWT.
Enviar el token en cada petición protegida mediante el header:
Authorization: Bearer TOKEN

 # Roles de usuario

El sistema implementa control de acceso basado en roles:

admin → puede eliminar usuarios y archivos
usuario → solo puede subir archivos y ver los propios

Esto se implementa mediante un middleware de autorización.

 # Credenciales de prueba

Al iniciar el servidor, se crean credenciales de administrador:

Email: admin@admin.com
Password: admin123

Estas credenciales también se muestran en la consola para facilitar pruebas.

  # Gestión de archivos

La aplicación permite:

Subir archivo
POST /api/upload/archivo
Subir foto de perfil
POST /api/upload/perfil
Listar archivos
GET /api/archivos
Eliminar archivo
DELETE /api/archivos/:id


 # Persistencia de archivos

Los archivos subidos:

Se almacenan físicamente en /uploads
Se registran en la base de datos mediante el modelo Archivo

Esto permite:

Asociar archivos a usuarios
Filtrar archivos por usuario
Aplicar control de acceso

 # Seguridad implementada
Autenticación con JWT
Validación de token en rutas protegidas
Control de acceso por roles
Validación de existencia de recursos antes de operar
Manejo de errores HTTP (400, 401, 403, 404)

 # Cómo probar la API

Además de herramientas como Postman o Thunder Client, esta API puede ser consumida directamente desde un cliente web desarrollado en HTML, CSS y JavaScript.

El proyecto incluye una interfaz básica ubicada en la carpeta /public, la cual permite interactuar con la API mediante el navegador.

Funcionalidades disponibles desde el frontend
 Inicio de sesión con autenticación JWT
 Visualización de usuarios
 Creación de usuarios
 Eliminación de usuarios (solo admin)
 Subida de archivos
 Visualización de archivos subidos
 Eliminación de archivos (según permisos)
 Subida de foto de perfil

Flujo recomendado:
Login → obtener token
Usar token en headers
Probar endpoints protegidos

 Reflexión final

Durante el desarrollo del proyecto se integraron conocimientos de múltiples módulos, logrando construir una aplicación backend completa.

Se evolucionó desde un servidor básico con rutas simples hasta una API RESTful robusta, incorporando:

Conexión a base de datos con Sequelize
Implementación de operaciones CRUD
Manejo de archivos en el servidor
Autenticación y autorización con JWT
Control de acceso basado en roles

Además, se mejoró la arquitectura del proyecto mediante la separación en controllers, routes y middlewares, facilitando su escalabilidad y mantenimiento.

Este proyecto demuestra la capacidad de desarrollar un backend funcional, seguro y preparado para ser consumido por aplicaciones externas.



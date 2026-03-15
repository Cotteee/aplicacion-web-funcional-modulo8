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

**Scripts de ejecución**
Se configuraron los scripts npm start y npm run dev en package.json.
npm start ejecuta la aplicación con Node.js en modo estándar, mientras que npm run dev utiliza nodemon para reiniciar automáticamente el servidor durante el desarrollo.

**Uso de la carpeta /public**
Se utilizó la carpeta **/public** para servir archivos estáticos mediante `express.static()`. Esto permite entregar recursos como HTML directamente al navegador y mantener separada la lógica del servidor del contenido del cliente.



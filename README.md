# 🚀 backend-template — Servidor Express

Este proyecto es un servidor básico con **Express.js** preparado para servir contenido web estático y exponer rutas API.  
Ideal como punto de partida para aplicaciones backend con Node.js.

---

## 🧩 Librerías principales

* **cors** (v2.8.6): Middleware para permitir solicitudes HTTP desde diferentes dominios.

* **dotenv** (v17.4.2): Carga variables de entorno desde un archivo .env.

* **express** (v5.3.0): Marco web minimalista para la construcción de aplicaciones web y API.

* **helmet** (v8.3.0): Middleware que ayuda a proteger las aplicaciones Express configurando varios encabezados HTTP.

* **pg** (v8.23.1): Controlador de PostgreSQL para Node.js.

* **pg-hstore** (v2.3.4): Serializador/deserializador para datos JSON y hstore en PostgreSQL.

* **sequelize** (v6.37.8): ORM para interactuar con bases de datos relacionales.



> Opcionalmente, puedes agregar **Sequelize**, **pg**, o cualquier ORM si decides conectar una base de datos más adelante.

---

## ⚙️ Instalación

1. Clona el repositorio:

```bash
git clone https://github.com/tu-usuario/backend-template.git
cd backend-template

### Modo de Desarrollo

Para ejecutar el servidor en modo de desarrollo, utiliza:

```
npm run dev
```
Esto iniciará el servidor con Nodemon, que reiniciará automáticamente la aplicación cuando detecte cambios en el código.

## Modo de Producción

Para ejecutar el servidor en modo de producción, utiliza:
previemente instalado : npm install nodemon --save-dev

```
npm start
```

Este comando ejecutará la aplicación en un entorno de producción.

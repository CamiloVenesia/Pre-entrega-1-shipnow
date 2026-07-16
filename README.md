# ShipNow API - Refactorización a Arquitectura por Capas

API para la plataforma logística ShipNow, refactorizada implementando una Arquitectura de 3 Capas (Controllers, Services, Repositories) y un sistema robusto de configuración de entornos.

## 🚀 Instalación y Ejecución

1. Clonar el repositorio e instalar las dependencias:
```bash
npm install
```

2. **Configuración de Entorno (Importante):**
El proyecto cuenta con un sistema de validación estricto ("Fail-Fast"). Para que el servidor arranque, debes crear un archivo `.env` en la raíz del proyecto basándote en el archivo de ejemplo:
```bash
# Copia el archivo de ejemplo o renómbralo
cp .env.example .env
```
Asegúrate de completar las variables críticas en tu `.env` (PORT, MONGODB_URI, NODE_ENV).

3. Levantar el servidor:
```bash
npm start 
# o para desarrollo: npm run dev
```

## 🏗️ Decisiones de Arquitectura

Para profesionalizar la API y eliminar el "código espagueti", se implementó una separación estricta de responsabilidades:

* **Controller:** Actúa únicamente como puerta de entrada HTTP. Recibe la petición, extrae los datos, invoca al Service y orquesta la respuesta. No conoce reglas de negocio ni interactúa con la base de datos.
* **Service:** Contiene la **lógica de negocio pura** (ej. cálculo de precios, validación de roles, verificación de stock). No conoce objetos de Express (`req`/`res`) ni métodos de Mongoose, lo que hace que esta capa sea 100% testeable de forma aislada.
* **Repository:** Es la única capa autorizada para interactuar con MongoDB/Mongoose. 

### ¿Por qué separar la lógica entre Service y Repository?
La decisión de no usar el Repository como un simple "pasamanos" y aislar la lógica en el Service responde a los principios de **Responsabilidad Única (SRP)** y **Desacoplamiento**. 
Si el día de mañana ShipNow decide migrar su base de datos de MongoDB a PostgreSQL, solo será necesario reescribir los *Repositories*. La lógica de negocio (Services) y las rutas de la API (Controllers) permanecerán intactas. Además, esto nos permite realizar "Mocking" (simulaciones) del repositorio para ejecutar pruebas unitarias ultrarrápidas sobre los servicios sin necesidad de levantar una base de datos real.

---

## 📍 Endpoints Disponibles

| Metodo | Ruta                    | Descripcion              |
|--------|-------------------------|--------------------------|
| GET    | `/api/users`              | Listar usuarios          |
| GET    | `/api/users/:uid`         | Obtener usuario por ID   |
| POST   | `/api/users`              | Crear usuario            |
| DELETE | `/api/users/:uid`         | Eliminar usuario         |
| GET    | `/api/products`           | Listar productos         |
| GET    | `/api/products/:pid`      | Obtener producto por ID  |
| POST   | `/api/products`           | Crear producto           |
| PUT    | `/api/products/:pid`      | Actualizar producto      |
| DELETE | `/api/products/:pid`      | Eliminar producto        |
| GET    | `/api/orders`             | Listar pedidos           |
| GET    | `/api/orders/:oid`        | Obtener pedido por ID    |
| POST   | `/api/orders`             | Crear pedido             |
| PATCH  | `/api/orders/:oid/status` | Actualizar estado pedido |
| DELETE | `/api/orders/:oid`        | Eliminar pedido          |
| GET    | `/api/deliveries`         | Listar entregas          |
| GET    | `/api/deliveries/:did`    | Obtener entrega por ID   |
| POST   | `/api/deliveries`         | Crear entrega            |
| PATCH  | `/api/deliveries/:did/status`| Actualizar estado entrega|
| DELETE | `/api/deliveries/:did`    | Eliminar entrega         |
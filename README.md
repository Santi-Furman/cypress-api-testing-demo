# 🚀 REST API Automated Testing with Cypress

Este repositorio contiene una suite de pruebas automatizadas para validar los servicios Backend (API REST) utilizando **Cypress** y **JavaScript**. 

El proyecto cubre las operaciones fundamentales de un ciclo **CRUD** (Create, Read, Update, Delete) sobre un servicio REST simulado ([JSONPlaceholder](https://jsonplaceholder.typicode.com/)).

---

## 🛠️ Tecnologías Utilizadas

* **Framework de Pruebas:** Cypress (v13+)
* **Lenguaje:** JavaScript (ES6+)
* **Motor de Aserciones:** Chai (Integrado en Cypress)
* **Protocolo de Comunicación:** HTTP / REST
* **Formato de Datos:** JSON

---

## 🎯 Cobertura de Pruebas (CRUD)

El suite de pruebas valida tanto las respuestas del servidor como la integridad de la estructura de datos:

| Método | Endpoint | Descripción | Validaciones Clave |
| :--- | :--- | :--- | :--- |
| **GET** | `/users/1` | Consulta de usuario existente | Status `200 OK`, validación del objeto `company` y propiedades. |
| **POST** | `/users` | Creación de un nuevo usuario | Status `201 Created`, asignación automática de ID y persistencia en respuesta. |
| **PUT** | `/users/1` | Actualización de datos de un usuario | Status `200 OK`, confirmación de la modificación del atributo `name`. |
| **DELETE** | `/users/1` | Eliminación de registro | Status `200 OK` (o `204 No Content`). |

---

## 🧪 Estructura del Código

Las pruebas utilizan el comando nativo `cy.request()` para ejecutar peticiones HTTP directas al backend sin necesidad de renderizar una interfaz de usuario, garantizando ejecuciones ultra rápidas y estables.

```javascript
// Ejemplo de prueba POST
it('POST - Debe crear un nuevo usuario exitosamente', () => {
  const newUser = {
    name: 'Santiago Furman',
    username: 'santifurman',
    email: 'santiago@example.com'
  }

  cy.request('POST', '[https://jsonplaceholder.typicode.com/users](https://jsonplaceholder.typicode.com/users)', newUser).then((response) => {
    expect(response.status).to.eq(201)
    expect(response.body).to.have.property('name', 'Santiago Furman')
    expect(response.body).to.have.property('id')
  })
})

```

## 🚀 Cómo ejecutar este proyecto localmente

### Pre-requisitos
Tener instalado **Node.js** (v18 o superior) en tu sistema.

### Instalación
1. Clona este repositorio:
   
   git clone [https://github.com/TU_USUARIO/cypress-api-testing-crud.git](https://github.com/TU_USUARIO/cypress-api-testing-crud.git)

2. Entra en la carpeta del proyecto:

    cd cypress-api-testing-crud

3. Instala las dependencias:

    npm install

## Ejecución de los Tests

Modo Gráfico (Cypress Runner):

npx cypress open

Modo Headless (Ejecución silenciosa por consola):

npx cypress run
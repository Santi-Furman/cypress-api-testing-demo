describe('Pruebas de API REST - CRUD de Usuarios (JSONPlaceholder)', () => {

  const baseUrl = 'https://jsonplaceholder.typicode.com'

  it('1. GET - Debe obtener un usuario existente', () => {
    cy.request('GET', `${baseUrl}/users/1`).then((response) => {
      expect(response.status).to.eq(200)
      expect(response.body).to.have.property('id', 1)
      expect(response.body.company).to.have.property('name')
    })
  })

  it('2. POST - Debe crear un nuevo usuario exitosamente', () => {
    // Definimos el objeto que enviamos al servidor
    const newUser = {
      name: 'Santiago Furman',
      username: 'santifurman',
      email: 'santiago@example.com'
    }

    cy.request('POST', `${baseUrl}/users`, newUser).then((response) => {
      // Un POST exitoso en REST suele responder con 201 Created
      expect(response.status).to.eq(201)
      // La API nos devuelve el objeto creado con un ID asignado
      expect(response.body).to.have.property('name', 'Santiago Furman')
      expect(response.body).to.have.property('id')
    })
  })

  it('3. PUT - Debe actualizar los datos', () => {

    const updatedUser = {
      name: 'Santiago Modificado' 
    }
    cy.request('PUT', `${baseUrl}/users/1`, updatedUser).then((response) => {
      expect(response.status).to.eq(200)
      expect(response.body).to.have.property('name', 'Santiago Modificado')

    })
  })

  it('4. DELETE - Debe eliminar un usuario existente', () => {

    cy.request('DELETE', `${baseUrl}/users/1`).then((response) => {
      expect(response.status).to.eq(200)
    })
      
  })
})
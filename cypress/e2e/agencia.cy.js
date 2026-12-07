describe('Agencia de viajes FastCheck', () => {
    const tarjetas = '[data-cy="destino-card"]'
    const verOpciones = '[data-cy="ver-opciones"]'
    const tituloDetalle = '[data-cy="detalle-nombre"]'
    const vuelos = '[data-cy="vuelo-card"]'
    const hoteles = '[data-cy="hotel-card"]'
    const filas = '[data-cy="item-viaje"]'
    const total = '[data-cy="total-viaje"]'

    // Abre el detalle de una ciudad navegando desde el catálogo
    function abrirDestino(ciudad) {
        cy.visit('/#/destinos')
        cy.contains(tarjetas, ciudad).find(verOpciones).click()
        cy.get(tituloDetalle).should('be.visible').and('contain', ciudad)
    }

    // Prueba 1
    it('muestra los cuatro destinos en el catálogo', () => {
        cy.visit('/#/')
        cy.contains('a', 'Explorar destinos').click()

        cy.get(tarjetas).should('have.length', 4)
        cy.contains(tarjetas, 'Osaka').should('contain', 'Japón')
    })

    // Prueba 2
    it('abre un destino y muestra sus vuelos y hoteles', () => {
        abrirDestino('Madrid')

        cy.location('hash').should('eq', '#/destinos/madrid')
        cy.get(vuelos).should('have.length', 2)
        cy.get(hoteles).should('have.length', 2)
    })

    // Prueba 3
    it('agrega un vuelo y un hotel, revisa el total y vacía el viaje', () => {
        abrirDestino('Osaka')

        cy.contains(vuelos, 'Pacífico Air').within(() => {
            cy.contains('button', 'Agregar a mi viaje').click()
            cy.contains('11 asientos disponibles').should('be.visible')
        })
        cy.contains(hoteles, 'Hotel Namba Central').contains('button', 'Agregar a mi viaje').click()
        cy.get('[data-cy="nav-mi-viaje"]').click()

        cy.get(filas).should('have.length', 2)
        cy.get(total).should('contain', '$1.925.000')

        cy.contains('button', 'Vaciar viaje').click()
        cy.contains('Aún no has agregado vuelos ni hoteles').should('be.visible')
    })

    // Prueba 4
    it('cambia la cantidad y quita una línea del viaje', () => {
        abrirDestino('Osaka')
        cy.contains(vuelos, 'Pacífico Air').contains('button', 'Agregar a mi viaje').click()
        cy.get('[data-cy="nav-mi-viaje"]').click()

        cy.get('[aria-label="Sumar una unidad"]').click()
        cy.get('[data-cy="item-cantidad"]').should('have.text', '2')
        cy.get(total).should('contain', '$2.900.000')

        cy.get('[aria-label="Restar una unidad"]').click()
        cy.get('[data-cy="item-cantidad"]').should('have.text', '1')

        cy.contains('button', 'Quitar').click()
        cy.get(filas).should('not.exist')
    })

    // Prueba 5
    it('valida el formulario de contacto antes de enviarlo', () => {
        cy.visit('/#/')
        cy.get('[data-cy="nav-contacto"]').click()

        cy.contains('button', 'Enviar mensaje').click()
        cy.get('[role="alert"]').should('contain', 'No se pudo enviar')

        cy.fixture('example').then((datos) => {
            cy.get('#nombre').type(datos.nombre)
            cy.get('#correo').type(datos.correo)
            cy.get('#mensaje').type(datos.mensaje)
        })
        cy.contains('button', 'Enviar mensaje').click()
        cy.contains('Mensaje enviado').should('be.visible')
    })
})

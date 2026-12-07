import { expect, test } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import App from './App'
import ViajeProvider from './context/ViajeProvider'

const espera = { timeout: 3000 }

function dibujar(ruta) {
    return render(
        <MemoryRouter initialEntries={[ruta]}>
            <ViajeProvider>
                <App />
            </ViajeProvider>
        </MemoryRouter>
    )
}

// Busca la tarjeta que contiene el encabezado indicado
async function tarjeta(titulo) {
    const encabezado = await screen.findByRole('heading', { name: titulo }, espera)
    return within(encabezado.closest('article'))
}

test('desde el inicio se llega al catálogo de destinos', async () => {
    const user = userEvent.setup()
    dibujar('/')

    await user.click(screen.getByRole('link', { name: 'Explorar destinos' }))

    expect(await screen.findByRole('heading', { name: 'Osaka' }, espera)).toBeInTheDocument()
})

test('una ruta inexistente muestra la página no encontrada', () => {
    dibujar('/no-existe')

    expect(screen.getByRole('heading', { name: 'Página no encontrada' })).toBeInTheDocument()
})

test('agrega vuelo y hotel, cambia cantidades, quita y vacía el viaje', async () => {
    const user = userEvent.setup()
    dibujar('/destinos/osaka')

    const vuelo = await tarjeta('Pacífico Air')
    await user.click(vuelo.getByRole('button', { name: 'Agregar a mi viaje' }))
    expect(vuelo.getByText('11 asientos disponibles')).toBeInTheDocument()

    const hotel = await tarjeta('Residencia Umeda')
    await user.click(hotel.getByRole('button', { name: 'Agregar a mi viaje' }))
    await user.click(hotel.getByRole('button', { name: 'Agregar a mi viaje' }))
    expect(hotel.getByText('Sin disponibilidad')).toBeInTheDocument()

    await user.click(hotel.getByRole('button', { name: 'Quitar uno' }))
    expect(hotel.getByText('En tu viaje: 1')).toBeInTheDocument()

    await user.click(screen.getByRole('link', { name: 'Mi viaje (2)' }))
    const filaVuelo = within(screen.getAllByRole('listitem').find((f) => f.textContent.includes('Pacífico Air')))

    await user.click(filaVuelo.getByRole('button', { name: 'Sumar una unidad' }))
    expect(filaVuelo.getByText('2')).toBeInTheDocument()
    await user.click(filaVuelo.getByRole('button', { name: 'Restar una unidad' }))
    await user.click(filaVuelo.getByRole('button', { name: 'Quitar' }))
    expect(screen.getAllByRole('listitem')).toHaveLength(1)

    await user.click(screen.getByRole('button', { name: 'Vaciar viaje' }))
    expect(screen.getByText(/Aún no has agregado/)).toBeInTheDocument()
})

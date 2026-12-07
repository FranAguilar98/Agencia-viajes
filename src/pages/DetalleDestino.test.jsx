import { expect, test } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import ViajeProvider from '../context/ViajeProvider'
import DetalleDestino from './DetalleDestino'

const espera = { timeout: 3000 }

function dibujar(ruta) {
    return render(
        <MemoryRouter initialEntries={[ruta]}>
            <ViajeProvider>
                <Routes>
                    <Route path="/destinos/:id" element={<DetalleDestino />} />
                </Routes>
            </ViajeProvider>
        </MemoryRouter>
    )
}

test('muestra los vuelos y hoteles entregados por GraphQL', async () => {
    dibujar('/destinos/madrid')

    expect(await screen.findByRole('heading', { name: 'Madrid, España' }, espera)).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Hotel Gran Vía Real' })).toBeInTheDocument()
})

test('muestra un aviso cuando el destino no existe', async () => {
    dibujar('/destinos/narnia')

    expect(await screen.findByText('Destino no encontrado.', {}, espera)).toBeInTheDocument()
})

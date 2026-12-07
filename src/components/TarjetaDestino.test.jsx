import { expect, test } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import TarjetaDestino from './TarjetaDestino'

test('la tarjeta muestra el destino y enlaza a su detalle', () => {
    const destino = {
        id: 'osaka',
        ciudad: 'Osaka',
        pais: 'Japón',
        img: 'osaka.jpg',
        resumen: 'Cocina callejera y castillos.',
        colores: ['#1b5660', '#d4f58b']
    }

    render(
        <MemoryRouter>
            <TarjetaDestino destino={destino} />
        </MemoryRouter>
    )

    expect(screen.getByRole('heading', { name: 'Osaka' })).toBeInTheDocument()
    expect(screen.getByText('Japón')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Ver vuelos y hoteles' }))
        .toHaveAttribute('href', '/destinos/osaka')
})

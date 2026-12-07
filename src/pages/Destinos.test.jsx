import { expect, test } from 'vitest'
import { render, screen } from '@testing-library/react'
import { http, HttpResponse } from 'msw'
import { MemoryRouter } from 'react-router-dom'
import { server } from '../test/server'
import Destinos from './Destinos'

function dibujar() {
    return render(
        <MemoryRouter>
            <Destinos />
        </MemoryRouter>
    )
}

test('carga los cuatro destinos desde la API REST', async () => {
    dibujar()

    expect(screen.getByText('Cargando destinos...')).toBeInTheDocument()
    expect(await screen.findByRole('heading', { name: 'Osaka' }, { timeout: 3000 })).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: 'Ver vuelos y hoteles' })).toHaveLength(4)
})

test('muestra un aviso si la API responde con error', async () => {
    server.use(http.get('/api/destinos', () => new HttpResponse(null, { status: 500 })))
    dibujar()

    expect(await screen.findByRole('alert')).toHaveTextContent('No se pudo cargar la lista de destinos.')
})

import { expect, test } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ViajeProvider from '../context/ViajeProvider'
import TarjetaVuelo from './TarjetaVuelo'

const vuelo = {
    id: 'v-osa-1',
    aerolinea: 'Pacífico Air',
    origen: 'Santiago (SCL)',
    salida: '2027-03-10',
    llegada: '2027-03-11',
    precio: 1450000,
    asientosDisponibles: 1
}
const destino = { ciudad: 'Osaka' }

test('al agregar el último asiento, la tarjeta queda sin disponibilidad y se puede quitar', async () => {
    const user = userEvent.setup()

    render(
        <ViajeProvider>
            <TarjetaVuelo vuelo={vuelo} destino={destino} />
        </ViajeProvider>
    )

    expect(screen.getByText('$1.450.000')).toBeInTheDocument()
    expect(screen.getByText('1 asientos disponibles')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Agregar a mi viaje' }))

    expect(screen.getByText('Sin disponibilidad')).toBeInTheDocument()
    expect(screen.getByText('En tu viaje: 1')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Agregar a mi viaje' })).toBeDisabled()

    await user.click(screen.getByRole('button', { name: 'Quitar uno' }))

    expect(screen.getByRole('button', { name: 'Agregar a mi viaje' })).toBeEnabled()
})

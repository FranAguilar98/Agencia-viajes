import { expect, test } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ViajeProvider from '../context/ViajeProvider'
import TarjetaHotel from './TarjetaHotel'

const hotel = {
    id: 'h-osa-2',
    nombre: 'Residencia Umeda',
    estrellas: 3,
    precioNoche: 62000,
    noches: 5,
    desde: '2027-03-11',
    hasta: '2027-03-16',
    habitacionesDisponibles: 2
}
const destino = { ciudad: 'Osaka' }

test('al agregar habitaciones, baja la disponibilidad y calcula el total de la estadía', async () => {
    const user = userEvent.setup()

    render(
        <ViajeProvider>
            <TarjetaHotel hotel={hotel} destino={destino} />
        </ViajeProvider>
    )

    expect(screen.getByText('Total: $310.000')).toBeInTheDocument()
    expect(screen.getByText('2 habitaciones disponibles')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Agregar a mi viaje' }))

    expect(screen.getByText('1 habitaciones disponibles')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Agregar a mi viaje' }))

    expect(screen.getByText('Sin disponibilidad')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Agregar a mi viaje' })).toBeDisabled()
})

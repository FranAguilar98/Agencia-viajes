import { expect, test, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ItemViaje from './ItemViaje'

const item = {
    clave: 'vuelo-v-osa-1',
    tipo: 'Vuelo',
    destino: 'Osaka',
    nombre: 'Pacífico Air: Santiago (SCL) a Osaka',
    detalle: 'Sale 10-03-2027, llega 11-03-2027',
    precio: 1450000,
    disponibles: 2,
    cantidad: 2
}

test('la fila muestra el subtotal y avisa qué botón se pulsó', async () => {
    const user = userEvent.setup()
    const alSumar = vi.fn()
    const alRestar = vi.fn()
    const alQuitar = vi.fn()

    render(<ItemViaje item={item} alSumar={alSumar} alRestar={alRestar} alQuitar={alQuitar} />)

    expect(screen.getByText('$2.900.000')).toBeInTheDocument()
    // Con 2 de 2 cupos, no se puede sumar más
    expect(screen.getByRole('button', { name: 'Sumar una unidad' })).toBeDisabled()

    await user.click(screen.getByRole('button', { name: 'Restar una unidad' }))
    await user.click(screen.getByRole('button', { name: 'Quitar' }))

    expect(alRestar).toHaveBeenCalledWith('vuelo-v-osa-1')
    expect(alQuitar).toHaveBeenCalledWith('vuelo-v-osa-1')
    expect(alSumar).not.toHaveBeenCalled()
})

test('con cupos libres, el botón de sumar entrega la línea', async () => {
    const user = userEvent.setup()
    const alSumar = vi.fn()

    render(<ItemViaje item={{ ...item, cantidad: 1 }} alSumar={alSumar} alRestar={vi.fn()} alQuitar={vi.fn()} />)

    await user.click(screen.getByRole('button', { name: 'Sumar una unidad' }))

    expect(alSumar).toHaveBeenCalledTimes(1)
})

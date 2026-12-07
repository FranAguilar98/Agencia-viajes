import { expect, test } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Contacto from './Contacto'

test('no envía el formulario y muestra los errores si faltan caracteres', async () => {
    const user = userEvent.setup()
    render(<Contacto />)

    await user.type(screen.getByLabelText('Nombre'), 'Al')
    await user.type(screen.getByLabelText('Correo'), 'mal')
    await user.type(screen.getByLabelText('Mensaje'), 'Hola')
    await user.click(screen.getByRole('button', { name: 'Enviar mensaje' }))

    expect(screen.getByRole('alert')).toHaveTextContent('No se pudo enviar')
    expect(screen.getByText(/al menos 3 caracteres/)).toBeInTheDocument()
})

test('con datos válidos avisa el éxito y limpia el formulario', async () => {
    const user = userEvent.setup()
    render(<Contacto />)

    await user.type(screen.getByLabelText('Nombre'), 'Ana Pérez')
    await user.type(screen.getByLabelText('Correo'), 'ana@correo.cl')
    await user.type(screen.getByLabelText('Mensaje'), 'Quiero viajar a Osaka en marzo.')
    await user.click(screen.getByRole('button', { name: 'Enviar mensaje' }))

    expect(screen.getByRole('status')).toHaveTextContent('Mensaje enviado')
    expect(screen.getByLabelText('Nombre')).toHaveValue('')
})

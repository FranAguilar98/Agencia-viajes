import { expect, test } from 'vitest'
import { render, screen } from '@testing-library/react'
import Aviso from './Aviso'
import Cargando from './Cargando'

test('el aviso usa el estilo informativo por defecto', () => {
    render(<Aviso>Hola</Aviso>)

    expect(screen.getByRole('status')).toHaveTextContent('Hola')
})

test('el indicador de carga muestra el texto por defecto', () => {
    render(<Cargando />)

    expect(screen.getByRole('status')).toHaveTextContent('Cargando...')
})

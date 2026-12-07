import { expect, test } from 'vitest'
import { validarContacto } from './validaciones'

test('rechaza símbolos en el nombre y en el mensaje', () => {
    const errores = validarContacto({
        nombre: 'Ana#Perez',
        correo: 'ana@correo.cl',
        mensaje: 'Quiero viajar a Madrid $$$'
    })

    expect(errores.nombre).toBeDefined()
    expect(errores.mensaje).toBeDefined()
})

test('acepta datos correctos', () => {
    const errores = validarContacto({
        nombre: 'Ana Pérez',
        correo: 'ana@correo.cl',
        mensaje: 'Quiero viajar a Madrid en mayo.'
    })

    expect(errores).toEqual({})
})

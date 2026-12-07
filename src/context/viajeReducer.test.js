import { expect, test } from 'vitest'
import { viajeReducer, estadoInicial } from './viajeReducer'

const vuelo = { clave: 'vuelo-1', precio: 1000, disponibles: 2 }
const agregar = (estado, item) => viajeReducer(estado, { type: 'AGREGAR_ITEM', item })

test('suma cantidad sin pasar de los cupos disponibles', () => {
    let estado = agregar(estadoInicial, vuelo)
    estado = agregar(estado, vuelo)
    estado = agregar(estado, vuelo)

    expect(estado.items).toHaveLength(1)
    expect(estado.items[0].cantidad).toBe(2)
})

test('no agrega algo que no tiene cupos', () => {
    expect(agregar(estadoInicial, { ...vuelo, disponibles: 0 })).toBe(estadoInicial)
})

test('ignora quitar una clave inexistente y las acciones desconocidas', () => {
    expect(viajeReducer(estadoInicial, { type: 'QUITAR_UNIDAD', clave: 'x' })).toBe(estadoInicial)
    expect(viajeReducer(estadoInicial, { type: 'OTRA' })).toBe(estadoInicial)
})

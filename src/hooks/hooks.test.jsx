import { expect, test, vi } from 'vitest'
import { act, renderHook } from '@testing-library/react'
import { useViaje } from './useViaje'
import { useFormulario } from './useFormulario'

test('useViaje falla si se usa fuera del proveedor', () => {
    const consola = vi.spyOn(console, 'error').mockImplementation(() => {})

    expect(() => renderHook(() => useViaje())).toThrow('useViaje debe usarse dentro de ViajeProvider')
    consola.mockRestore()
})

test('useFormulario entrega los valores a la función de éxito', () => {
    const alExito = vi.fn()
    const { result } = renderHook(() => useFormulario({ nombre: 'Ana' }, () => ({})))

    act(() => result.current.enviar({ preventDefault: vi.fn() }, alExito))

    expect(alExito).toHaveBeenCalledWith({ nombre: 'Ana' })
})

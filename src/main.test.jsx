import { expect, test, vi } from 'vitest'
import { screen, act } from '@testing-library/react'
import { worker } from './mocks/browser'

// En las pruebas no existe Service Worker: se simula solo el arranque del worker
vi.mock('./mocks/browser', () => ({
    worker: { start: vi.fn(() => Promise.resolve()) }
}))

test('activa MSW antes de dibujar la aplicación', async () => {
    document.body.innerHTML = '<div id="root"></div>'

    await act(async () => {
        await import('./main')
    })

    expect(worker.start).toHaveBeenCalledWith(expect.objectContaining({ onUnhandledRequest: 'bypass' }))
    expect(await screen.findByRole('link', { name: 'FastCheck' })).toBeInTheDocument()
})

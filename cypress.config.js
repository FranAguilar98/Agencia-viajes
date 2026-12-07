import { defineConfig } from 'cypress'

export default defineConfig({
    e2e: {
        // Si tu vite.config.js define "base", agrégala al final de esta URL
        baseUrl: 'http://localhost:5173',
        specPattern: 'cypress/e2e/**/*.cy.js'
    }
})

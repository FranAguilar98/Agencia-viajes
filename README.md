# FastCheck: agencia de viajes

Sitio web de una agencia de viajes desarrollado con **React + Vite**, **React Router** y **Tailwind CSS**. El usuario elige un destino, revisa los vuelos y hoteles disponibles y arma su viaje. Los datos vienen de una **API REST mock** y una **API GraphQL mock** hechas con MSW.

## Sitio publicado
https://github.com/FranAguilar98/Agencia-viajes.git

## Funcionalidades

- **Destinos** (`/destinos`): lista obtenida desde la API REST mock con Osaka (Japón), Río de Janeiro (Brasil), Madrid (España) y Ciudad de México (México).
- **Detalle de destino** (`/destinos/:id`): muestra el destino (REST) y consulta por GraphQL los vuelos y hoteles disponibles, con precios, fechas y disponibilidad.
- **Descuento de disponibilidad**: cada asiento o habitación que se agrega al viaje resta un cupo. Al llegar a 0 aparece "Sin disponibilidad" y el botón se bloquea.
- **Mi viaje** (`/mi-viaje`): lista lo elegido; con + y - se cambia la cantidad (al restar, el cupo vuelve a estar disponible). También se puede quitar una línea completa o vaciar el viaje. Muestra el total en pesos chilenos.
- **Contáctanos** (`/contacto`): datos de contacto de la agencia y un formulario que no se envía si no cumple el mínimo de caracteres y muestra un aviso. No acepta símbolos en el nombre ni en el mensaje.
- **Página de error**: cualquier ruta que no existe muestra "Página no encontrada".


## Tecnologías

- React 19
- Vite 6
- React Router 7
- Context API + `useReducer`
- Tailwind CSS 4 (`@tailwindcss/vite`, prefijo `tw`)
- MSW 3.0.5 (API REST y GraphQL mock) y `graphql`
- Vitest y React Testing Library (pruebas unitarias y de integración)
- Cypress (pruebas de extremo a extremo)
- gh-pages


## Estructura

```
cypress/
├── e2e/              agencia.cy.js (pruebas de extremo a extremo)
├── fixtures/         datos de apoyo para las pruebas
└── support/          comandos y configuración de Cypress
public/               imágenes (img/) y mockServiceWorker.js (generado por MSW)
src/
├── components/       Componentes reutilizables: Navegacion, Footer, Aviso, Boton,
│                     CampoFormulario, Cargando, TarjetaDestino, TarjetaVuelo,
│                     TarjetaHotel, ItemViaje
├── context/          ViajeContext (contexto), ViajeProvider (estado y acciones),
│                     viajeReducer (reglas del viaje y de los cupos)
├── hooks/            useViaje (consume el contexto), useFormulario (lógica de formularios)
├── mocks/            handlers (datos y respuestas REST y GraphQL), browser (activa MSW)
├── pages/            Inicio, Destinos, DetalleDestino, MiViaje, Contacto, NoEncontrado
├── test/             setup.js (configuración de Vitest) y server.js (servidor MSW para pruebas)
├── util/             api (peticiones), config (constantes y datos de contacto),
│                     formato (precios y fechas), validaciones (formulario)
├── App.jsx           Rutas del sitio
├── index.css         Estilos generales
├── tailwind.css      Tailwind, prefijo y colores del tema
└── main.jsx          Activa MSW y monta Router + ViajeProvider
cypress.config.js     Configuración de Cypress
vite.config.js        Configuración de Vite y de Vitest
```

Los archivos `*.test.jsx` y `*.test.js` están junto al archivo que prueban.

## Rutas

| Ruta | Página |
|---|---|
| `/` | Inicio |
| `/destinos` | Lista de destinos |
| `/destinos/:id` | Detalle con vuelos y hoteles |
| `/mi-viaje` | Viaje armado por el usuario |
| `/contacto` | Contáctanos |
| `*` | Página no encontrada |

## APIs mock

Los archivos de `src/mocks/` usan MSW para interceptar las peticiones `fetch`. `handlers.js` contiene los datos y las respuestas; `browser.js` activa MSW en el navegador. En las pruebas, `src/test/server.js` reutiliza los mismos handlers con `setupServer`, y `src/test/setup.js` lo enciende y lo apaga.

**API REST**

| Método | Ruta | Respuesta |
|---|---|---|
| GET | `/api/destinos` | Lista de destinos con país y resumen |
| GET | `/api/destinos/:id` | Un destino (404 si no existe) |

**API GraphQL** (`POST /graphql`)

```graphql
query OpcionesViaje($destinoId: String!) {
    opcionesViaje(destinoId: $destinoId) {
        vuelos { id aerolinea origen salida llegada precio asientosDisponibles }
        hoteles { id nombre estrellas precioNoche noches desde hasta habitacionesDisponibles }
    }
}
```

Las páginas cargan los datos con `useState` y `useEffect`, muestran un indicador mientras llegan y un aviso si hay un error. Cada petición se cancela con `AbortController` si el usuario sale de la página.

## Estado global

El viaje vive en un solo estado (`ViajeContext`) administrado con `useReducer`:

- `items`: líneas `{ clave, tipo, destino, nombre, detalle, precio, disponibles, cantidad }`.
- Los cupos que quedan se calculan como `disponibles - cantidad`.

Las acciones (`AGREGAR_ITEM`, `QUITAR_UNIDAD`, `QUITAR_ITEM`, `VACIAR_VIAJE`) se resuelven dentro del reducer, que además impide pasar de los cupos disponibles.

## Validaciones del formulario de contacto

| Campo | Regla |
|---|---|
| Nombre | Mínimo 3 caracteres, solo letras y espacios |
| Correo | Formato válido |
| Mensaje | Mínimo 10 caracteres, solo letras, números y puntuación básica |

Si hay errores, el formulario no se envía y se muestran todos juntos con un aviso.

## Diseño

Diseño responsivo (celular, tablet y escritorio) con Tailwind. Paleta basada en verde azulado oscuro con acentos verde lima:

| Color | Código | Uso |
|---|---|---|
| Verde azulado | `#123f45` | Fondos principales y pie de página |
| Verde azulado muy oscuro | `#0c2c31` | Barra de navegación |
| Verde lima | `#d4f58b` | Títulos destacados y botones |
| Crema | `#f5f8ee` | Fondo de la página |

## Decisiones técnicas

- **`HashRouter`**: el sitio se publica en GitHub Pages, que es un alojamiento estático y no puede redirigir rutas como `/mi-viaje` a `index.html`. Con `BrowserRouter`, recargar en una ruta interna daría error 404. `HashRouter` deja la ruta después del `#` (`/#/mi-viaje`), que el servidor nunca recibe.
- **MSW también en producción**: como no hay un servidor real, `main.jsx` activa MSW al iniciar y la ruta del worker usa `import.meta.env.BASE_URL`, para que funcione bajo la subruta de GitHub Pages.
- **Prefijo `tw`**: todas las clases de Tailwind llevan el prefijo `tw:` (por ejemplo `tw:flex` o `tw:md:grid-cols-2`), configurado en `tailwind.css`.
- **MSW 3.0.5**: `http` se importa desde `msw` y `graphql` desde `msw/graphql`. El worker de `public/` debe tener la misma versión que el paquete (`npx msw init public/ --save`).
- **Mismos handlers en el navegador y en las pruebas**: `src/mocks/handlers.js` lo usan `setupWorker` (navegador) y `setupServer` (Vitest), así las pruebas ven las mismas respuestas que la aplicación. Con `onUnhandledRequest: 'error'`, una petición sin mock hace fallar la prueba.
- **Atributos `data-cy`**: los elementos que usa Cypress llevan un atributo `data-cy` (por ejemplo `data-cy="destino-card"`), para que las pruebas no dependan de las clases CSS.
- **Datos de contacto en `config.js`**: teléfono, dirección y correo están en un solo lugar.

## Ejecución local

```bash
npm install --legacy-peer-deps
npm run dev
```

La aplicación abre en http://localhost:5173/.

Si falta `public/mockServiceWorker.js`, o su versión no coincide con la de MSW:

```bash
npx msw init public/ --save
```

Comandos disponibles:

```bash
npm run dev             # servidor de desarrollo
npm run build           # versión de producción
npm run preview         # sirve la versión de producción
npm test                # pruebas unitarias y de integración (Vitest)
npm run test:watch      # repite las pruebas al guardar
npm run test:coverage   # pruebas y cobertura
npm run test:e2e        # pruebas E2E en la terminal (Cypress)
npm run test:e2e:open   # Cypress en modo visual
npm run deploy          # publica en GitHub Pages
```

## Pruebas

### Unitarias y de integración (Vitest, React Testing Library y MSW)

```bash
npm run test:coverage
```

Hay 21 pruebas automáticas, junto a los archivos que prueban:

- **Tarjetas** (5): `TarjetaDestino` (enlace al detalle), `TarjetaVuelo` y `TarjetaHotel` (descuento de cupos y botón bloqueado) e `ItemViaje` (botones de cantidad y de quitar).
- **viajeReducer** (3): agregar, límite de cupos y acciones inexistentes.
- **Hooks** (2): `useViaje` fuera del proveedor y `useFormulario`.
- **Validaciones** (2): rechazo de símbolos y datos correctos.
- **Contacto** (2): errores del formulario y aviso de éxito.
- **Destinos** (2): carga desde la API REST mock y aviso si la API falla.
- **DetalleDestino** (2): vuelos y hoteles desde GraphQL y destino inexistente.
- **App** (3): navegación, página no encontrada y flujo completo de compra (agregar, cambiar cantidades, quitar y vaciar).

La configuración exige al menos **90 %** en sentencias, funciones y líneas. El informe visual queda en `coverage/index.html`. Resultado de referencia:

| Métrica | Cobertura |
|---|---|
| Sentencias (Stmts) | 95,3 % |
| Funciones (Funcs) | 98,57 % |
| Líneas (Lines) | 94,97 % |

`src/mocks/browser.js` no se mide en estas pruebas porque necesita el Service Worker del navegador; se ejecuta en las pruebas E2E.

### Extremo a extremo (Cypress)

Con la aplicación corriendo en una terminal (`npm run dev`), en otra:

```bash
npm run test:e2e
```

Las 5 pruebas de `cypress/e2e/agencia.cy.js` simulan lo que haría una persona:

1. Ver los cuatro destinos del catálogo.
2. Abrir un destino y ver sus vuelos y hoteles.
3. Agregar un vuelo y un hotel, revisar el total y vaciar el viaje.
4. Cambiar la cantidad y quitar una línea del viaje.
5. Validar el formulario de contacto y enviarlo con datos correctos.

Para ver los clics en un navegador, usa `npm run test:e2e:open`.

## Publicación en GitHub Pages

```bash
npm run deploy
```

Requiere que `base` en `vite.config.js` y `homepage` en `package.json` coincidan con el nombre del repositorio.
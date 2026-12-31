# Arquitectura

![Diagrama de arquitectura](img/arquitectura.svg)

Fuente del diagrama: [arquitectura.trama](arquitectura.trama) (se dibuja con Trama).

## Estado actual

Versión 0.1.0. Monorepo pnpm con dos paquetes. La app web es estática: no hay servidor, base de
datos remota ni claves de API. Todo el cálculo ocurre en el navegador.

## Componentes

### `packages/maya-engine`

Librería TypeScript sin dependencias de ejecución. Se compila con `tsup` a ESM en `dist/`.

- `utils/converters.ts`: fecha gregoriana ↔ día juliano (Fliegel y van Flandern).
- `core/constants.ts`: `GMT_CORRELATION = 584283` y longitudes de ciclos.
- `calculations/`: `tzolkin.ts`, `haab.ts`, `longcount.ts`, `calendar-round.ts`,
  `lords-of-night.ts`.
- `core/MayaEngine.ts`: clase `MayaEngine` con `calculateMayaDate()` y caché opcional.
- Pruebas: `tests/unit/` (Vitest), 52 casos con las fechas canónicas.

`TzolkinDate` tiene dos posiciones en el ciclo de 260 días:

- `kin`: numeración habitual (1 Imix = 1, 13 Ajaw = 260). Es la que muestra la web.
- `dayInCycle`: posición contada desde la fecha de creación (4 Ajaw = 1). Se conserva por
  compatibilidad; no usarla como número de Kin.

### `packages/maya-web`

React 18 + Vite 5 + Tailwind + Radix UI. Navegación por hash (`#/calculator`, `#/chart`...) con
`src/hooks/useHashView.ts`: cada vista tiene URL enlazable y Atrás/Adelante funciona sin router ni
reglas de servidor. Las vistas se cargan con `React.lazy`; `document.title` y el foco (`main#contenido`)
cambian con cada vista, y `<html lang>` sigue al idioma de i18n.

- Vistas (`src/components/`): `DailySync`, `KinCalculator` (Explorador), `AdvancedKinCalculator`,
  `NatalChart`, `Compatibility`, `AIChat`, `UserProfile`, `DreamspellCalculator`.
- `src/lib/advanced-maya-calculations.ts`: kin habitual (1 Imix = 1) desde la fecha con GMT 584283,
  y kines guía, análogo, antípoda y oculto.
- `src/lib/dreamspell-*.ts`: cuenta Dreamspell, separada del motor.
- `src/lib/ai-client.ts`: guía IA en modo simulado (`mockMode: true`); arma textos de plantilla
  con datos del motor. No hay SDK de IA instalado ni se llama a ningún modelo.
- `src/lib/database.ts`: perfiles y preferencias en IndexedDB (`idb`).
- `src/i18n/`: i18next con recursos `es`, `en` y `kaq`.
- Íconos: `components/icons/nahuales-svg/` (SVG adaptados de MiguelYax/mayan-calendar, MIT).
  `NahualImage` y `ToneImage` apuntan a `public/images/`, que no se versiona; ninguna vista los usa.

La web resuelve `@kinmaya/maya-engine` con un alias de Vite a `../maya-engine/dist/index.js`, así que
el motor debe compilarse antes.

## Dependencias principales

| Paquete | Uso |
|---|---|
| react, react-dom 18 | interfaz |
| vite 5, @vitejs/plugin-react | build y servidor de desarrollo |
| tailwindcss, tailwindcss-animate, Radix UI, lucide-react | estilos y componentes |
| i18next, react-i18next | idiomas |
| idb | IndexedDB |
| date-fns, react-day-picker | fechas y selector |
| tsup, vitest | build y pruebas del motor |

## Build e infraestructura

- Build de la web: `pnpm --filter "@kinmaya/maya-web..." build` (motor y luego `vite build`).
  Salida: `packages/maya-web/dist`.
- `netlify.toml` (raíz): ese comando, `publish = "packages/maya-web/dist"`, Node 20, pnpm 8.15.1,
  caché `immutable` para `/assets/*` y cabeceras de seguridad. Sin fallback `/*` a `index.html`: como la
  navegación es por hash, las rutas inexistentes devuelven 404 (`public/404.html`). `robots.txt`,
  `sitemap.xml` y `og.png` (generado con `pnpm --filter @kinmaya/maya-web og`, Chrome headless) viven en
  `public/`. Sin sourcemaps públicos.
- El script `build` de la web no corre `tsc` (hay 32 errores de variables sin usar);
  `pnpm --filter @kinmaya/maya-web type-check` los muestra.

## Si se conecta un modelo de IA

No poner la clave en variables `VITE_*`: Vite las incrusta en el bundle público. Opciones:
una función serverless (por ejemplo Netlify Functions) que guarde la clave en el servidor, o que
cada usuario escriba su propia clave y quede solo en su navegador. La app debe seguir funcionando
sin clave, con los textos simulados.

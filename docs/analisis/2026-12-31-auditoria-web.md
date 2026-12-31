# Auditoría web: kinmaya

Sitio: https://kinmaya.netlify.app · Código: `~/Desarrollo/kinmaya/packages/maya-web` (rama `master`, solo lectura; no se tocó el repo)
Fecha: 2026-12-31 · Reglas: Web Interface Guidelines de Vercel ((archivo local, no versionado)) + Lighthouse + traza Chrome DevTools + revisión manual.
Rutas de código relativas a `packages/maya-web/`.

## Resumen ejecutivo

Kinmaya es una SPA de una sola URL: las 8 vistas (`sync`, `calculator`, `advanced`, `chart`, `compatibility`, `ai`, `profile`, `dreamspell`) se cambian con estado de React (`src/App.tsx:19`), sin rutas, sin título por vista y sin metadatos sociales. Las carencias principales:

1. **SEO/compartir**: sin `og:*`, sin `canonical`, sin `theme-color`; `robots.txt`, `sitemap.xml` y `og.png` devuelven `index.html` con 200 (regla `/*` → `/index.html`), lo que invalida `robots.txt` (Lighthouse: "15 errors") y crea soft-404.
2. **Contraste**: el color primario (`#17ab4d` con blanco, 3,01:1) y colores fijos `text-gray-*`, `text-blue-*`, `text-red-600` pensados para fondo claro se usan sobre el tema oscuro por defecto (hasta 1,11:1).
3. **Accesibilidad estructural**: sin skip link; dos `<h1>` por vista; menú móvil cerrado sigue enfocable; tarjetas de perfil con `div onClick`; botones/inputs sin nombre; ningún `prefers-reduced-motion` en todo el código.
4. **Móvil (375 px)**: desbordamiento horizontal en 2 vistas (446 y 396 px) y objetivos táctiles pequeños.

### Puntuaciones Lighthouse (Accesibilidad / Buenas prácticas / SEO)

Solo la portada admite modo "navigation"; las demás vistas se auditaron con modo "snapshot" tras cambiar de vista por la navegación (SEO en snapshot = 80 porque no ve cabeceras ni red; usar 91 de la portada como referencia de SEO).

| Vista | Móvil | Escritorio |
|---|---|---|
| Portada (`sync`, navigation) | 96 / 100 / 91 | 96 / 100 / 91 |
| `calculator` (snapshot) | n/m | 96 / 100 (SEO 80 snapshot) |
| `advanced` | n/m | 94 / 100 (80) |
| `chart` | n/m | 94 / 100 (80) |
| `compatibility` | n/m | 96 / 100 (80) |
| `ai` | n/m | 94 / 100 (80) |
| `profile` | n/m | **89** / 100 (80) |
| `dreamspell` | n/m | **88** / 100 (80) |

n/m = no medido en Lighthouse; el móvil se cubrió con la traza y con comprobaciones manuales a 375 px (ver abajo). Reportes en (archivo local, no versionado).
Lighthouse también marca `llms-txt` y `ard-schema` (categoría "agentic browsing", puntuación 50 en portada; 0 en `profile`/`dreamspell` por el árbol de accesibilidad mal formado). No son requisitos de las guías aplicadas; se anotan como informativos.

### Rendimiento (traza, móvil 375 px, CPU 4x, Fast 4G, caché ignorada), portada

| LCP | CLS | TTFB | Render delay |
|---|---|---|---|
| **3,11 s** | 0,00 | 169 ms | 2,94 s |

Un único bundle JS (`/assets/index-*.js`, ~162 kB gzip) con las 8 vistas cargadas de golpe (`src/App.tsx:4-11` sin `React.lazy`); la app pinta solo tras ejecutarlo (`index.html:11` `<div id="root">` vacío). Traza guardada en (archivo local, no versionado).

---

## Hallazgos

### Crítico

**C-01 · Contraste insuficiente del botón/pestaña primario y de textos de color fijo (vistas principales)**
- Evidencia Lighthouse (`color-contrast`): texto blanco 12 px sobre `#17ab4d` = **3,01:1** (pestaña activa de la navbar en todas las vistas, y botón `Hoy` `#kin-today-button` 16 px); `#dc2626` sobre `#19202e` = 3,37:1 (kin rojo, portada/carta/perfiles); `#2563eb` sobre `#19202e` = 3,15:1; `#1d4ed8` (clase `text-blue-700`) sobre `#19202e` = **2,43:1** (Cuenta Larga, `src/components/KinCalculator.tsx:178`); `text-gray-800` (`#1f2937`) sobre `#19202e` = **1,11:1** (títulos "Score Ranges:" y "Factors Considered:", `src/components/Compatibility.tsx:282,292`; `:194`); botón "Mostrar Rueda" `#f2f4f5` sobre `#e5e7eb` = **1,12:1** (`src/components/KinCalculator.tsx:84-87`, `bg-gray-200 text-gray-700` bajo reglas globales que cambian el color).
- Causa: `src/index.css:16` `--primary: 142 76% 38%` con `--primary-foreground: 0 0% 100%`; en tema claro (`:40`) `142 76% 36%` es `#16a34a`, blanco = 3,3:1 (calculado). Componentes con clases `text-gray-*`/`text-blue-*`/`text-red-600` en `AIChat.tsx:117-156`, `Compatibility.tsx`, `KinCalculator.tsx`, `UserProfile.tsx:289` no usan tokens del tema; `src/components/ui/kin-display.tsx:133,174` pinta `style={{ color: kinColor }}` fijo (`#dc2626`, `#2563eb`…) sin variante oscura.
- Regla: WCAG 1.4.3 (AA); "Interactive states increase contrast" y "Dark Mode & Theming" de WIG.
- Impacto: títulos y números ilegibles en el tema por defecto (`App.tsx:34` `defaultTheme="dark"`).
- Arreglo: oscurecer `--primary` a ≈ `142 76% 28%` (o usar texto oscuro sobre verde claro) y reemplazar los `text-gray-*`/`text-blue-*` por `text-foreground`/`text-muted-foreground`/`text-primary`; en `getKinColor` devolver una variante clara en dark (p. ej. `red-400`, `blue-400`).

### Alto

**H-01 · Sin metadatos sociales/SEO y `robots.txt`/`sitemap`/`og.png` son soft-404**
- Evidencia: `index.html:2-9` solo tiene `title`, `description` y `viewport`: sin `canonical`, `og:*`, `twitter:*`, `theme-color`, `manifest`, `apple-touch-icon`. `curl` → `/robots.txt`, `/sitemap.xml`, `/og.png`, `/nope` devuelven **200 `text/html`** (1154 B; `netlify.toml` redirige `/*` a `index.html`). Lighthouse: "robots.txt is not valid (15 errors found)" → SEO 91.
- Regla: revisión SEO/OG.
- Impacto: sin previsualización al compartir; los rastreadores interpretan HTML como `robots.txt`; las URLs inexistentes no devuelven 404.
- Arreglo: añadir `public/robots.txt`, `public/sitemap.xml`, `public/og.png` (1200×630, comprobar luego 200 `image/png`) y las metas en `index.html`; en `netlify.toml` declarar la regla SPA con `force = false` (por defecto), de modo que los archivos estáticos existentes ganen (hoy lo hacen: el problema es que **no existen**).

**H-02 · Sin skip link; dos `<h1>` por vista; sin `<footer>`; una sola URL**
- Evidencia: el primer elemento enfocable es `#navbar-logo`; no hay `a[href^="#"]`. `src/components/layout/Navbar.tsx:49` pone `<h1>Kinmaya</h1>` y cada vista añade otro `<h1>` (`KinCalculator.tsx:46`, `DailySync.tsx:218`, `NatalChart.tsx:135`, `DreamspellCalculator.tsx:98`, `UserProfile.tsx:193`…); la vista `ai` no tiene ningún encabezado propio (solo el h1 de marca; `AIChat.tsx:117` es `h3`). `<main>` (`App.tsx:43`) no tiene `id`/`tabindex` para enfocarlo. `document.title` es constante (`Kinmaya - Maya Calendar Explorer`) en todas las vistas; al cambiar de vista el foco queda en el botón de la navbar y no se anuncia nada. Las vistas no tienen URL (`App.tsx:19`, `useState`).
- Regla: WIG "Headings hierarchical; include skip link", "URL reflects state", "Deep-link all stateful UI", "Links use `<a>`".
- Impacto: navegación por teclado/lector pobre; no se pueden enlazar ni recargar las vistas ni usar el botón Atrás.
- Arreglo: el logo debe ser `<span>`/`<a>` (no `h1`) y cada vista tener su `h1`; skip link + `<main id="contenido" tabIndex={-1}>`; sincronizar `currentView` con `location.hash` o `?view=` (o usar `react-router`), y actualizar `document.title` y mover el foco al `h1` al cambiar.

**H-03 · Menú móvil cerrado sigue en el orden de tabulación y el árbol accesible**
- Evidencia: `Navbar.tsx:136-142` oculta con `max-h-0 opacity-0 overflow-hidden`; medido a 375 px con el menú cerrado: `opacity 0`, `visibility visible`, `inert false`, 9 botones enfocables, y `focus()` sobre `#navbar-mobile-sync` funciona. Además es un `<nav role="navigation">` dentro de otro `<nav role="navigation">` (`:27-34`, `:136-141`) y el `role` es redundante.
- Regla: WIG "Interactive elements need visible focus" (foco en elementos invisibles); semántica.
- Impacto: usuarios de teclado/lector aterrizan en controles invisibles a < 768 px.
- Arreglo: añadir `inert={!mobileMenuOpen}` (o `hidden`/`invisible` cuando está cerrado) y `aria-hidden`; usar `<div>` para el contenedor móvil y quitar los `role="navigation"` redundantes.

**H-04 · `prefers-reduced-motion` no se respeta en ningún punto**
- Evidencia: `grep prefers-reduced-motion` no encuentra nada en `src/`. `App.tsx:43` `animate-in fade-in duration-500` en cada cambio de vista; spinners `animate-spin` en `NatalChart.tsx:124`, `UserProfile.tsx:183`, `DreamspellCalculator.tsx:183`, `DailySync.tsx:188`, `LanguageSelector.tsx:203`; `animate-bounce` en `AIChat.tsx:170-172`; `hover:scale-105 active:scale-95` en `index.css:143`; `ui/theme-toggle.tsx:21-22` rota/escala iconos con `transition-all`.
- Regla: WIG "Honor prefers-reduced-motion".
- Arreglo: bloque global en `index.css`: `@media (prefers-reduced-motion: reduce){ *,*::before,*::after{ animation-duration:.01ms!important; animation-iteration-count:1!important; transition-duration:.01ms!important; scroll-behavior:auto!important } }`, o usar `motion-safe:`/`motion-reduce:`.

**H-05 · Desbordamiento horizontal a 375 px en `calculator` y `dreamspell`**
- Evidencia: `scrollWidth` 446 en `calculator` (el botón `#kin-wheel-toggle`, `KinCalculator.tsx:82`, termina en x=446) y 396 en `dreamspell` (`MayaWheel.tsx:154-157` SVG de `size = 400` fijo por defecto, `:40`; contenedor `#maya-wheel`). `sync`, `advanced`, `chart`, `compatibility`, `ai`, `profile` miden 375.
- Regla: WIG "Avoid unwanted scrollbars… fix content overflow".
- Arreglo: `max-w-full h-auto` + `viewBox` sin `width/height` fijos en `MayaWheel.tsx:154`; `flex-wrap` en la fila de controles que contiene `#kin-wheel-toggle`.

**H-06 · Sin etiqueta accesible en controles de formulario/acciones**
- Evidencia Lighthouse (`label`, `button-name`): `src/components/DreamspellCalculator.tsx:103-109` `<input type="date">` sin `label`/`aria-label`; `src/components/UserProfile.tsx:291` `<button className="p-2 …"><Edit3/></button>` sin nombre (desciende `profile` a 89 y `dreamspell` a 88).
- Regla: WIG "Form controls need `<label>` or `aria-label`", "Icon-only buttons need `aria-label`".
- Arreglo: `aria-label="Fecha de nacimiento"` y `aria-label="Editar perfil"` (+ `aria-hidden` en los iconos); añadir `name` y `autoComplete="bday"`.

**H-07 · Tarjeta de perfil con `div onClick`**
- Evidencia: `src/components/UserProfile.tsx:137-140` `<div className="maya-card … cursor-pointer" onClick={() => setActiveProfile(profile)}>`: sin `role`, `tabIndex` ni teclado.
- Regla: WIG "`<button>` for actions", anti-pattern "`<div>` with click handlers".
- Arreglo: convertir en `<button type="button">` o añadir `role="button" tabIndex={0} onKeyDown` y `aria-pressed={isActive}`.

### Medio

**M-01 · `lang` y contenido mezclados**: `index.html:2` `lang="en"` fijo y nunca actualizado (no hay `documentElement.lang` en `src/`; `i18n/index.ts` no lo sincroniza), pero la UI arranca en español con vistas en inglés (`Compatibility`, `AIChat`, `UserProfile`, `DailySync` "Last updated:") y otras en español (`KinCalculator`, `NatalChart`, `DreamspellCalculator` con textos fijos como "Explorador del Calendario", `App.tsx:24` "Explorador", `:25-29` `shortName` fijos). Usar `i18n.on('languageChanged', l => document.documentElement.lang = l)` y mover los textos a los recursos. `i18n/resources/es/common.json:10` incluye "⚠️" en el nombre del enlace.

**M-02 · Nombre accesible contradice el texto visible en la navbar**: `Navbar.tsx:71` y `:101` `aria-label={`Navigate to ${item.name}`}` sobre botones con texto visible `Sincronización Diaria` (WCAG 2.5.3, "label in name"), en inglés dentro de UI en español. Quitar el `aria-label` en los botones con texto (`:61-75`); en los de solo icono (`:91-104`) usar `item.name`.

**M-03 · Foco con `:focus` en lugar de `:focus-visible`**: `src/index.css:451-453` `*:focus { outline-none ring-2 … }` (el anillo aparece al hacer clic con ratón); `AIChat.tsx:221`, `components/ui/badge.tsx:7` usan `focus:outline-none`. Verificado que el foco **sí es visible** al tabular (anillo + `outline: solid`). Cambiar a `:focus-visible`.

**M-04 · Títulos y formatos fijos en `en-US`/`en`**: `src/lib/utils.ts:9` `toLocaleDateString('en-US', …)`, `DailySync.tsx:58` `'en'`, `:225` y `AIChat.tsx:157` `toLocaleTimeString()` sin locale. Usar `Intl.DateTimeFormat(i18n.language)`. `KinCalculator.tsx:182` `toLocaleString()` sin locale.

**M-05 · Objetivos táctiles < 44 px (a 375 px)**: logo 130×40, tema 40×40, menú 40×40, "Refrescar sync" 24×24 (`DailySync.tsx:230`), casilla de auto-actualizar **13×13** (`DailySync.tsx:236-241`), "Hoy" 51-63×32-42, "Nuevo" 78×36, editar 36×36, chips de prompts de la IA de 24 px de alto (`AIChat.tsx`). WCAG 2.5.8 pide ≥ 24 px (la casilla de 13 px y los chips de 24 px rozan/incumplen). Aumentar padding o `min-h-11`.

**M-06 · Sin `color-scheme`, sin `theme-color`, tema por defecto fijo en oscuro**: `index.css` no declara `color-scheme` (`getComputedStyle().colorScheme === "normal"`): inputs `type="date"`, barras de scroll y popups nativos salen claros sobre fondo oscuro. `ThemeProvider` (`theme-provider.tsx:29-31`) ignora `prefers-color-scheme` por defecto (`defaultTheme="dark"`) y aplica la clase tras el primer render (`useEffect`, `:33-49`) → posible parpadeo. Añadir `color-scheme: dark`/`light` por clase y un script inline en `index.html` que fije la clase antes de pintar.

**M-07 · Un solo bundle y render solo en cliente → LCP 3,1 s móvil**: sin `React.lazy` para las vistas (`App.tsx:4-11`), sin contenido previo en `index.html:11`. Traza: render delay 2,94 s de 3,11 s. Cargar con `lazy()` las vistas no iniciales (`chart`, `ai`, `profile`, `dreamspell`, `compatibility`, `advanced`) y añadir un esqueleto/`<h1>` estático en `index.html` (o prerender).

**M-08 · Sourcemap público y caché sin `immutable`**: `vite.config.ts:25` `sourcemap: true` → `/assets/index-*.js.map` responde 200 (2 MB). Cabeceras: `cache-control: public,max-age=0,must-revalidate` también en `/assets/*` hasheado. Añadir `[[headers]]` en `netlify.toml` (`/assets/*` → `public, max-age=31536000, immutable`) y `sourcemap: false` o `'hidden'`.

**M-09 · Orden de encabezados**: Lighthouse `heading-order` en `advanced` (`h3` "Seleccionar Fecha"), `chart` (`h3` "Kin Guía", `NatalChart`), `ai` (`AIChat.tsx:117` `h3` sin `h2`), `dreamspell` (`MayaWheel.tsx` `h3#maya-wheel-title`) y `Compatibility.tsx:82,125` (`h3` tras `h2`). Ajustar niveles.

### Bajo

**B-01 · `viewport` correcto pero sin `theme-color`/`color-scheme`** (cubierto en M-06). Sin `user-scalable=no`: bien.

**B-02 · `transition-all`**: `Navbar.tsx:29,138,158`, `UserProfile.tsx:137`, `ui/birth-date-picker.tsx:118`, `ui/theme-toggle.tsx:21-22`, `index.css:121`. Listar propiedades.

**B-03 · Emoji como contenido**: `Navbar.tsx:47` `🌞` decorativo (con `aria-hidden` en el contenedor: bien), pero `common.json:10` "Dreamspell ⚠️" lo lee el lector como "advertencia"; evaluar `aria-label` o icono con `aria-hidden`.

**B-04 · Indicadores de carga sin `role="status"`**: `UserProfile.tsx:183`, `DreamspellCalculator.tsx:183`, `LanguageSelector.tsx:203` sin `aria-hidden` ni texto (otros sí: `NatalChart.tsx:124`, `DailySync.tsx:188`).

**B-05 · Entrada del chat**: `AIChat.tsx:205-216` `<textarea>` con `aria-label` (bien) pero `placeholder` termina en `...` en lugar de `…`; usa `onKeyPress` (obsoleto) en lugar de `onKeyDown`. Falta `name`/`autoComplete="off"`.

**B-06 · Cierre de selects/popovers**: componentes shadcn/Radix (`ui/select`, `ui/popover`, `ui/dropdown-menu`) gestionan Escape y foco: sin hallazgos. `LanguageSelector.tsx` compacto/icono usa `aria-label={t('change_language')}` correcto.

---

## Ya cumple

- Buenas prácticas Lighthouse 100 en todas las vistas; HTTPS/HSTS activo.
- `viewport` con `initial-scale=1.0` sin bloquear zoom; `<main>` único; `lang` presente (aunque estático, ver M-01).
- Foco visible al tabular (anillo + contorno) en navbar y controles; orden lógico (logo → pestañas → ...) verificado con teclado; Enter cambia de vista.
- `aria-current="page"` en la pestaña activa (`Navbar.tsx:70,100,164`); botón de menú con `aria-expanded`/`aria-controls` (`:122-123`).
- Radix UI para select/popover/dropdown (teclado, ARIA, Escape).
- Chat con `role="log" aria-live="polite" aria-label` (`AIChat.tsx:123`); resultados de Cuenta Larga con `role="status" aria-live` (`KinCalculator.tsx:178`); `aria-expanded` en el botón de rueda; `aria-label` en botones de acción de `DailySync` y `KinCalculator`.
- Las 8 vistas no renderizan `<img>` (medido: 0); los glifos son SVG inline, así que no hay imágenes sin `alt`/dimensiones en lo auditado.
- Sin `onPaste`, sin `autoFocus`, sin `dangerouslySetInnerHTML`.
- CLS 0,00 en la carga de la portada.
- Favicon SVG (`/favicon.svg` 200 `image/svg+xml`).

## Arreglos rápidos (< 15 min)

1. `public/robots.txt` + `public/sitemap.xml` (evita el soft-404 y el "15 errors").
2. Metas en `index.html`: `canonical`, `og:*`, `twitter:*`, `theme-color`, `lang` correcto, descripción en español + `public/og.png` 1200×630.
3. `index.css:16`: subir contraste del primario (`--primary` ≈ `142 76% 28%`) — arregla la pestaña activa y `Hoy`.
4. Reemplazar `text-gray-800/900/700` y `text-blue-700` por tokens en `Compatibility.tsx:194,282,292`, `KinCalculator.tsx:84-87,178`, `AIChat.tsx:117-156`.
5. `aria-label` en `DreamspellCalculator.tsx:104` (input fecha) y `UserProfile.tsx:291` (editar).
6. `inert={!mobileMenuOpen}` en `Navbar.tsx:136` y quitar `role="navigation"` redundantes (`:33,:140`).
7. Bloque `@media (prefers-reduced-motion: reduce)` global en `index.css`.
8. Convertir `h1` de marca en `Navbar.tsx:49` a `<span>`.
9. `max-w-full h-auto` en `MayaWheel.tsx:154` y `flex-wrap` en la fila de `KinCalculator.tsx:82`.
10. `*:focus` → `*:focus-visible` en `index.css:451`.
11. `[[headers]]` en `netlify.toml` para `/assets/*` immutable y `sourcemap: false` en `vite.config.ts:25`.
12. Skip link + `id="contenido" tabIndex={-1}` en `<main>` (`App.tsx:43`).
13. `color-scheme: dark` en `:root` y `light` en `.light` (`index.css`).

## Metodología y límites

- Lighthouse navegación (móvil/escritorio) en la portada; vistas internas en modo snapshot en escritorio tras activar cada pestaña desde JS (`#navbar-desktop-*`), porque no tienen URL propia. No se ejecutó Lighthouse móvil por vista; el móvil se verificó con traza (CPU 4x, Fast 4G, 375 px) y medición manual (desbordamiento, objetivos táctiles, menú) en las 8 vistas.
- Contraste de las vistas: las cifras provienen de axe/Lighthouse en tema oscuro (por defecto); el tema claro no se auditó con Lighthouse (el cálculo de `#16a34a` con blanco es aritmético).
- Para recorrer la vista `profile`, la propia app creó un perfil de ejemplo en el IndexedDB del navegador de pruebas (local; no afecta al sitio).
- `ai`: no se envió ningún mensaje (no se probó la integración con el proveedor de IA).
- Componentes no montados en `App.tsx` (p. ej. `DateTimePickerDemo.tsx`) no se auditaron.
- No se revisó la consola del navegador de forma sistemática.


---

## Estado de los hallazgos (2026-12-31)

Commits: `db6a5c5` (metadatos, robots, sitemap, og, 404, cabeceras, sin sourcemaps), `9f396ca`
(estructura, URLs por hash, lazy, menú móvil), `7e8434f` (contraste, reduced-motion, focus-visible,
color-scheme), `a7d02a5` (vistas: etiquetas, tarjetas, rueda, encabezados).

| Hallazgo | Estado |
|---|---|
| C-01 contraste | Corregido (tokens `--primary`/`--primary-foreground`, tokens en lugar de `text-gray/blue`, texto de kin ajustado por luminancia con `lib/color.ts`). |
| H-01 metadatos / soft-404 | Corregido: `og:*`, `twitter:*`, `canonical`, `theme-color`, `robots.txt`, `sitemap.xml`, `og.png`, `404.html` (sin fallback `/*`). |
| H-02 skip link, h1, URL | Corregido: skip link, `main#contenido`, un `h1` por vista, título por vista, URL por hash. Sin `<footer>` (no aplica). |
| H-03 menú móvil | Corregido: `invisible` al cerrar, Escape, foco, un solo `nav`. |
| H-04 reduced-motion | Corregido (bloque global + `motion-safe:`). |
| H-05 desbordamiento 375 px | Corregido (`flex-wrap`, rueda con `viewBox`). |
| H-06 / H-07 controles | Corregido (label, `aria-label`, tarjeta como `button`). |
| M-01 idioma | Parcial: `lang` dinámico y navbar traducida; `Compatibility`, `AIChat`, `UserProfile` y `DailySync` siguen en inglés (marcados `lang="en"`). Pendiente traducirlas. |
| M-02 label-in-name | Corregido. |
| M-03 `:focus-visible` | Corregido en `index.css` y `Badge`. |
| M-04 locales | Parcial: `formatDate` y Cuenta Larga usan el idioma activo; `DailySync`/`AIChat` (vistas en inglés) no. |
| M-05 objetivos táctiles | Parcial: navbar, refrescar, casilla, chips y botones de iconos ampliados; "Hoy"/"Nuevo" sin cambios. |
| M-06 color-scheme / theme-color | Corregido (incluye script inline contra el parpadeo). |
| M-07 LCP / bundle | Parcial: `index` pasó de 177 kB a 131 kB gzip con code-splitting; sin prerender. |
| M-08 sourcemap / caché | Corregido. |
| M-09 orden de encabezados | Corregido (`CardTitle` pasa a h2, etc.). |
| B-02 `transition-all` | Corregido en navbar, `index.css`, toggle de tema; quedan usos puntuales en `ui/`. |
| B-03 emoji ⚠️ | Corregido (se quitó del nombre; el icono es decorativo). |
| B-04 loaders | Parcial: spinners con `motion-safe:` y `aria-hidden`/`role=status` en Dreamspell. |
| B-05 chat | Corregido (`…`, `onKeyDown`, `name`, `autoComplete`). |

### Puntuaciones tras los cambios (Lighthouse, build local, escritorio salvo indicación)

Accesibilidad / Buenas prácticas / SEO. Portada (navigation): escritorio 100/100/100, móvil 100/100/100
(antes 96/100/91). Vistas (snapshot, SEO 100 al heredar la portada): `calculator`, `advanced`, `chart`,
`compatibility`, `ai`, `profile`, `dreamspell` = 100 en tema oscuro (antes 88-96); `sync`, `calculator`,
`compatibility`, `dreamspell` también 100 en tema claro. Sin desbordamiento a 375 px en las 8 vistas
(incluida la rueda). Con `prefers-reduced-motion: reduce` no quedan animaciones decorativas.
Agentic browsing (`llms-txt`, `ard-schema`) sigue en 50/33: informativo, fuera de alcance.

# Kinmaya

Kinmaya calcula fechas del calendario maya (Tzolk'in, Haab', Cuenta Larga, Rueda Calendárica y
Señores de la Noche) con la correlación GMT 584283, y las muestra en una app web en español, inglés
y kaqchikel. Es para quien quiere explorar el calendario maya desde el navegador y para quien busca
un motor de cálculo en TypeScript sin dependencias.

![Licencia MIT](https://img.shields.io/badge/licencia-MIT-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6)
![React 18 + Vite](https://img.shields.io/badge/React%2018-Vite%205-61DAFB)
![pnpm workspaces](https://img.shields.io/badge/pnpm-workspaces-F69220)

**Demo:** https://kinmaya.netlify.app

## Capturas

![Vista del día: energía del día, semana siguiente y días portal](docs/img/vista-del-dia.png)

![Explorador: Tzolk'in, Haab' y Cuenta Larga de una fecha](docs/img/explorador-fecha.png)

## Qué hace

- **Motor de cálculo** (`packages/maya-engine`): convierte una fecha gregoriana a día juliano
  (algoritmo de Fliegel y van Flandern) y de ahí a Tzolk'in, Haab', Cuenta Larga, Rueda Calendárica
  y Señores de la Noche (G1 a G9). Usa la correlación GMT 584283 y una caché opcional.
- **App web** (`packages/maya-web`), con estas vistas:
  - Sincronización diaria: el día de hoy, la fase lunar, la semana siguiente y próximos días portal.
  - Explorador: los tres calendarios para la fecha elegida.
  - Avanzado: kin guía, análogo, antípoda y oculto, conceptos de uso contemporáneo.
  - Carta natal y compatibilidad entre dos fechas.
  - Guía IA: un chat que responde con textos de plantilla (ver Límites).
  - Perfiles guardados en el navegador (IndexedDB).
  - Dreamspell: calculadora aparte, con aviso de que es un sistema moderno de José Argüelles y no el
    calendario maya.
- **Idiomas**: español e inglés completos; nombres de los días en kaqchikel.

Validación del motor con fechas de referencia (están en las pruebas):

| Fecha | Cuenta Larga | Tzolk'in | Haab' |
|---|---|---|---|
| 11-ago-3114 a. C. (creación) | 0.0.0.0.0 | 4 Ajaw | 8 Kumk'u |
| 21-dic-2012 | 13.0.0.0.0 | 4 Ajaw | 3 K'ank'in |

## Arquitectura

![Diagrama de arquitectura de Kinmaya](docs/img/arquitectura.svg)

El diagrama se genera con [Trama](https://github.com/bioodev/trama) desde [docs/arquitectura.trama](docs/arquitectura.trama).

La app es estática: todo corre en el navegador y no hay servidor. La web importa el motor ya
compilado (`packages/maya-engine/dist`). Más detalle en [docs/architecture.md](docs/architecture.md).

## Requisitos

- Node.js 18 o superior (Netlify usa Node 20).
- pnpm 8 (el repo fija `pnpm@8.15.1`).

## Instalación y uso

```bash
pnpm install
pnpm engine:build      # compila el motor; la web lo necesita en dist/
pnpm web:dev           # app en http://localhost:3000
```

Build de producción de la web (compila antes el motor):

```bash
pnpm --filter "@kinmaya/maya-web..." build    # salida en packages/maya-web/dist
pnpm web:preview
```

Uso del motor desde código:

```ts
import { MayaEngine } from '@kinmaya/maya-engine'

const engine = new MayaEngine({ enableCache: true })
const { result } = engine.calculateMayaDate(new Date(2012, 11, 21))
result.longCount.formatted        // "13.0.0.0.0"
result.tzolkin.tone               // 4
result.tzolkin.nahual             // "AJAW"
result.tzolkin.kin                // 160 (numeración habitual: 1 Imix = Kin 1)
```

### Despliegue en Netlify

`netlify.toml` en la raíz instala con pnpm, construye la web con sus dependencias del workspace y
publica `packages/maya-web/dist`. Incluye la regla de SPA para servir `index.html` en cualquier ruta.

## Configuración

No hace falta ninguna variable de entorno ni clave de API. La Guía IA funciona en modo simulado
(`mockMode: true` en `packages/maya-web/src/lib/ai-client.ts`) y no llama a ningún servicio.

## Estructura

```
packages/
  maya-engine/    motor de cálculo (TypeScript, sin dependencias)
    src/          calculations/, core/, types/, utils/
    tests/unit/   pruebas con Vitest
  maya-web/       app React + Vite + Tailwind + Radix UI
    src/          components/, lib/, hooks/, i18n/
    public/       favicon (las imágenes PNG/GIF no se versionan, ver Licencia)
docs/             documentación (índice en docs/README.md)
netlify.toml      build y publicación en Netlify
```

## Pruebas

```bash
pnpm test                                   # 52 pruebas del motor, 3 archivos
pnpm --filter @kinmaya/maya-engine test:coverage
```

La app web no tiene pruebas automáticas.

## Límites

- Dependencias: OSV-Scanner (2026-12-30) bajó de 67 a 7 avisos; quedan upgrades mayores pendientes en [docs/analisis/2026-12-30-osv-scanner.md](docs/analisis/2026-12-30-osv-scanner.md).
- Proyecto personal en desarrollo (versión 0.1.0, sin publicar en npm).
- La Guía IA no llama a ningún modelo: devuelve textos de plantilla y no hay SDK de IA instalado.
  Si se conecta un modelo, la clave no debe ir en una variable `VITE_*` (quedaría en el bundle
  público); debe pasar por una función serverless o la debe poner cada usuario en su navegador.
- Los días portal de Sincronización diaria y las relaciones guía/análogo/antípoda/oculto son
  conceptos de uso contemporáneo (cercanos al Dreamspell), aplicados sobre la cuenta tradicional.
- `pnpm type-check` de la web reporta 32 errores de variables sin usar. El build usa `vite build` sin
  `tsc` para no bloquearse.
- `pnpm lint` falla: el motor no encuentra el binario de ESLint y la configuración raíz extiende
  `@typescript-eslint/recommended` con un nombre que ESLint no resuelve.
- Las interpretaciones (tonos, nahuales, guía/análogo/antípoda/oculto) son de uso contemporáneo y
  no pasaron revisión de guías espirituales ni de comunidades mayas. La traducción al kaqchikel
  cubre solo nombres y textos comunes.
- El bundle de la web pesa unos 560 kB (sin dividir en partes).

## Autoría

Enrique Fernández Mora ([@bioodev](https://github.com/bioodev)). Construido con agentes de IA.

## Licencia

MIT, ver [LICENSE](LICENSE).

Los íconos SVG de nahuales y tonos de `packages/maya-web/src/components/icons/nahuales-svg/` se
adaptaron de [MiguelYax/mayan-calendar](https://github.com/MiguelYax/mayan-calendar)
(MIT, Copyright (c) 2021 Miguel Yax); su licencia está en esa carpeta.

Las imágenes PNG de nahuales y GIF de tonos que el código todavía referencia en `public/images/`
vienen de proyectos con licencia GPL-3.0 y no se incluyen en el repositorio. La app no las usa en
las vistas actuales.

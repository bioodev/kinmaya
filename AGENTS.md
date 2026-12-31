# AGENTS.md

Guía operativa para agentes que trabajan en Kinmaya. El detalle está en `docs/` (índice en
[docs/README.md](docs/README.md)).

## Qué es

Monorepo pnpm: motor de calendario maya en TypeScript (`packages/maya-engine`, sin dependencias,
correlación GMT 584283) y app web React + Vite (`packages/maya-web`) que corre solo en el navegador.

## Comandos

```bash
pnpm install
pnpm engine:build                              # la web importa el motor desde dist/
pnpm web:dev                                   # http://localhost:3000
pnpm test                                      # pruebas del motor (Vitest; queda en modo watch)
pnpm audit:osv                                 # vulnerabilidades de dependencias (requiere el binario osv-scanner)
pnpm --filter "@kinmaya/maya-web..." build     # build de la web (lo usa netlify.toml)
pnpm --filter @kinmaya/maya-web type-check     # tsc; hoy con errores de variables sin usar
```

## Estructura

- `packages/maya-engine/src/`: `calculations/` (tzolkin, haab, longcount, calendar-round,
  lords-of-night), `core/` (MayaEngine, constantes), `types/`, `utils/` (conversión JDN).
- `packages/maya-web/src/`: `components/` (una vista por componente, navegación por estado en
  `App.tsx`), `lib/` (cálculos auxiliares, cliente IA simulado, IndexedDB), `i18n/` (es, en, kaq).
- `docs/`: contexto, arquitectura, diseño, planes fechados, referencias.

## Reglas

- El número de Kin es `tzolkin.kin` (1 Imix = 1); `dayInCycle` cuenta desde 4 Ajaw.
- Rigor: cualquier cambio de cálculo debe pasar las fechas canónicas de las pruebas
  (creación 0.0.0.0.0 4 Ajaw 8 Kumk'u; 2012-12-21 13.0.0.0.0 4 Ajaw 3 K'ank'in).
- El motor sigue sin dependencias de ejecución.
- Sensibilidad cultural: distinguir el calendario maya del Dreamspell y de las interpretaciones de
  uso contemporáneo; seguir [docs/i18n/i18n-cultural-guidelines.md](docs/i18n/i18n-cultural-guidelines.md).
- Ninguna clave de API en el cliente (nada de secretos en variables `VITE_*`).
- No versionar `docs/references/inspirational-repositories/` (código de terceros) ni
  `packages/maya-web/public/images/` (imágenes GPL-3.0).
- Íconos SVG de `nahuales-svg/` adaptados de MiguelYax/mayan-calendar (MIT): conservar su LICENSE.
- Documentación: en la raíz solo nombres canónicos; el resto en `docs/` en kebab-case. Cambios de
  comportamiento o interfaces → actualizar `docs/architecture.md`.

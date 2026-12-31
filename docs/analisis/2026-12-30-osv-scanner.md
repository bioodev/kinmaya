# Análisis de dependencias con OSV-Scanner

- **Fecha:** 2026-12-30
- **Herramienta:** osv-scanner v2.8.1 (osv-scalibr 0.5.4), base de datos de osv.dev consultada en línea.
- **Comando:** `osv-scanner scan source -r .`
- **Repositorio:** kinmaya

## Resumen

| Severidad | Antes | Después |
|---|---|---|
| Críticas | 3 | 2 |
| Altas | 36 | 0 |
| Medias | 26 | 4 |
| Bajas | 2 | 1 |
| Sin puntuación | 0 | 0 |
| **Total de vulnerabilidades** | **67** | **7** |
| Paquetes afectados | 25 | 5 |

La severidad es la que reporta osv-scanner (CVSS máximo del grupo de alias). Los recuentos cuentan avisos (GHSA/RUSTSEC) por paquete y versión, de modo que un mismo paquete en dos versiones cuenta dos veces.

## Archivos analizados

`pnpm-lock.yaml` (workspace con `maya-engine` y `maya-web`). No hay otros manifiestos reconocibles.

## Arreglos aplicados

Solo actualizaciones dentro del mismo major, sin cambios de código.

- `pnpm update -r --ignore-scripts`: sube dependencias directas dentro de sus rangos `^` (React 18.3.1, Radix UI, `tailwindcss` 3.4.19, `vite` 5.4.21, `vitest` 1.6.1, `typescript` 5.9.3, `eslint` 8.57.1, etc.) y renueva el lockfile.
- `pnpm.overrides` en el `package.json` raíz: `minimatch@9.0.3` → `^9.0.7`.
- Script `audit:osv` en el `package.json` raíz (requiere el binario `osv-scanner`).

## Verificación

- `pnpm engine:build`: correcto.
- Pruebas del motor (`vitest run`): 3 archivos, 52 pruebas, todas pasan (igual que antes).
- `pnpm --filter "@kinmaya/maya-web..." build`: correcto.
- `pnpm --filter @kinmaya/maya-web type-check`: 32 errores, los mismos que antes del cambio (variables sin usar, ya documentado).

## Decisiones pendientes

- `i18next` 25 → 26 (única dependencia de producción afectada).
- `vitest` 1 → serie posterior (arrastra `tinypool`, aviso crítico en entorno de pruebas) y `vite` 5 → 6 (arrastra `esbuild`).
- `minimatch` 11 (herramientas de desarrollo).

## CI pendiente

Este repositorio no tiene workflows en `.github/workflows/` (su espejo a GitHub no tiene permiso para crearlos). Propuesta para agregar a mano desde GitHub:

```yaml
name: OSV-Scanner
on:
  push:
    branches: [master]
  pull_request:
    branches: [master]
  schedule:
    - cron: '30 12 * * 1'
permissions:
  contents: read
jobs:
  scan-scheduled:
    if: github.event_name != 'pull_request'
    permissions: { actions: read, contents: read, security-events: write }
    uses: google/osv-scanner-action/.github/workflows/osv-scanner-reusable.yml@v2.8.1
  scan-pr:
    if: github.event_name == 'pull_request'
    permissions: { actions: read, contents: read, security-events: write }
    uses: google/osv-scanner-action/.github/workflows/osv-scanner-reusable-pr.yml@v2.8.1
```

## Hallazgos restantes

| Paquete | Versión | IDs (OSV) | Severidad (CVSS máx.) | Entorno | Corregido en | Motivo para no arreglar |
|---|---|---|---|---|---|---|
| `tinypool` | 0.8.4 | GHSA-5gmw-xhrv-c9v3, GHSA-85c8-ppgw-ccpr | Crítica (9.5) | dev | 2.1.2 | Dependencia de `vitest` 1.x (ejecutor de pruebas del motor); el arreglo exige subir Vitest a una serie mayor posterior. Solo afecta a pruebas locales, no a la app publicada. |
| `minimatch` | 9.0.9 | GHSA-c859-jr93-m5j4, GHSA-g3hv-75wg-m249 | Media (6.9) | dev | 11.0.8 | Dependencia de desarrollo (herramientas de lint/build); el arreglo es salto mayor (11.x). |
| `i18next` | 25.10.10 | GHSA-6jcc-5g8w-32mx | Media (5.9) | prod | 26.3.4 | Dependencia directa de `maya-web` (producción). El arreglo exige i18next 26 (mayor), que puede cambiar la API de i18n; decisión pendiente. El aviso es de denegación de servicio por corrupción de objetos integrados. |
| `esbuild` | 0.21.5 | GHSA-67mh-4wv8-2f99 | Media (5.3) | dev | 0.25.0 | Viene con Vite 5 (herramienta de desarrollo); se resuelve con el salto a Vite 6+. |
| `esbuild` | 0.27.7 | GHSA-g7r4-m6w7-qqqr | Baja (2.5) | dev | 0.28.1 | Viene de `tsup`; la corrección está en 0.28 (minor en serie 0.x); solo afecta al build local del motor. |


## Cómo reproducir

```bash
osv-scanner scan source -r .                       # tabla
osv-scanner scan source -r . --format json > /tmp/osv.json
```

Requiere el binario `osv-scanner` (https://google.github.io/osv-scanner/); no es una dependencia del proyecto. Los resultados cambian con el tiempo porque la base de avisos se actualiza.

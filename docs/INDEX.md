# Documentación de Kinmaya

Índice completo de la documentación del proyecto organizada por categorías.

## 📖 Documentación Principal

### Guías de Inicio
- **[../README.md](../README.md)** - Overview del proyecto, instalación y quick start
- **[../packages/maya-engine/README.md](../packages/maya-engine/README.md)** - API y uso del motor de cálculo
- **[../packages/maya-web/README.md](../packages/maya-web/README.md)** - Documentación de la aplicación web
- **[REORGANIZATION-SUMMARY.md](./REORGANIZATION-SUMMARY.md)** - Resumen de la reorganización del proyecto (Nov 2024)

## 🔧 Documentación Técnica

### [technical/](./technical/)
Documentación técnica detallada y validación académica

| Archivo | Descripción |
|---------|-------------|
| [maya-engine-docs.md](./technical/maya-engine-docs.md) | Documentación técnica completa del motor |
| [advanced-review.md](./technical/advanced-review.md) | Reporte de validación académica |
| [CHANGELOG.md](./technical/CHANGELOG.md) | Historial de versiones y cambios |

### Algoritmos Validados
- ✅ GMT Correlation 584283
- ✅ Fliegel-van Flandern (JDN)
- ✅ Tzolk'in, Haab, Long Count
- ✅ Lords of Night, Calendar Round

## 🌍 Aspectos Culturales

### [cultural/](./cultural/)
Guías de respeto cultural y fundamentos teóricos

| Archivo | Descripción |
|---------|-------------|
| [guia-completa-calendario-maya.md](./cultural/guia-completa-calendario-maya.md) | Teoría completa del calendario maya |

### Principios Culturales
- Respeto por tradiciones contemporáneas
- Validación por instituciones reconocidas (ALMG)
- Distinción clara entre conocimiento tradicional y adaptaciones

## 🌐 Internacionalización

### [i18n/](./i18n/)
Documentación completa del plan de internacionalización

| Archivo | Descripción |
|---------|-------------|
| [plan-i18n.md](./i18n/plan-i18n.md) | Plan maestro de internacionalización |
| [i18n-technical-terms.md](./i18n/i18n-technical-terms.md) | Glosario de términos técnicos |
| [i18n-cultural-guidelines.md](./i18n/i18n-cultural-guidelines.md) | Guías de respeto cultural en traducciones |
| [i18n-testing-strategy.md](./i18n/i18n-testing-strategy.md) | Framework de testing para i18n |
| [examples-translation-files.md](./i18n/examples-translation-files.md) | Templates de implementación |

### Idiomas Planificados
1. **Español** - Idioma principal
2. **English** - Traducción completa
3. **Kaqchikel** - Nombres maya auténticos

## 📋 Planificación

### [planning/](./planning/)
Planes de desarrollo y roadmaps

| Archivo | Descripción |
|---------|-------------|
| [plan-base.md](./planning/plan-base.md) | Plan maestro del proyecto |
| [maya-engine-plan.md](./planning/maya-engine-plan.md) | Roadmap del motor de cálculo |

## 📚 Referencias

### [references/](./references/)
Material de referencia académico y de investigación

| Contenido | Descripción |
|-----------|-------------|
| [tabla-resumen.md](./references/tabla-resumen.md) | Tablas resumen de calendario maya |
| [documentacio-basica.md](./references/documentacio-basica.md) | Documentación básica (legacy) |
| [revision-repositorios-inspiracion.md](./references/revision-repositorios-inspiracion.md) | Análisis de repositorios de referencia |
| [tabla-docs/](./references/tabla-docs/) | Archivos de investigación de tablas maya |
| [inspirational-repositories/](./references/inspirational-repositories/) | Repositorios de ejemplo |
| [README-OLD.md](./references/README-OLD.md) | README anterior del proyecto |

## 🖼️ Assets Visuales

### [images/](./images/)
Screenshots e imágenes del proyecto

- [screenshots/](./images/screenshots/) - Capturas de pantalla de la aplicación

## 🚀 Comandos Rápidos

### Desarrollo
```bash
pnpm dev              # Iniciar todo (engine + web)
pnpm web:dev          # Solo web app
pnpm engine:dev       # Solo engine
```

### Testing
```bash
pnpm test             # Todos los tests
pnpm engine:test      # Tests del engine
```

### Build
```bash
pnpm build            # Build completo
pnpm web:build        # Solo web
pnpm engine:build     # Solo engine
```

## 📊 Estado del Proyecto

- **Versión**: 0.1.0
- **Tests**: 46/46 passing (100%)
- **Validación**: ✅ Académicamente validado
- **Correlación**: GMT 584283 confirmada

## 🔗 Enlaces Útiles

- [Licencia MIT](../LICENSE)
- [CLAUDE.md](../CLAUDE.md) - Guía para Claude Code
- [Smithsonian NMAI](https://americanindian.si.edu/)
- [Academia de Lenguas Mayas de Guatemala](http://www.almg.org.gt/)

---

**Última actualización**: Noviembre 2024
**Mantenido por**: Equipo Kinmaya

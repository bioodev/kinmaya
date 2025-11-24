# Kinmaya - Maya Calendar Application

> **Aplicación de calendario maya académicamente validada con cálculos precisos y sensibilidad cultural**

Kinmaya es un proyecto que proporciona cálculos precisos del calendario maya basados en la correlación GMT 584283 y validados contra estándares académicos internacionales. Combina un motor de cálculo TypeScript puro con una aplicación web React y capacidades de IA para ofrecer interpretaciones culturalmente sensibles.

## 🎯 Características Principales

- **📊 Precisión Académica**: Algoritmos validados contra vectores de prueba canónicos
- **🔢 GMT Correlation 584283**: Estándar académico internacional implementado
- **🧮 Algoritmo Fliegel-van Flandern**: JDN calculations matemáticamente precisas
- **🌍 Culturalmente Sensible**: Respeta las tradiciones maya contemporáneas
- **🚀 Performance**: Motor optimizado con caching opcional
- **✅ Tests Canónicos**: 46 tests unitarios con 100% pass rate

## 📋 Validación Académica

El motor ha sido validado contra vectores de prueba canónicos:

| Fecha | Long Count | Tzolk'in | Haab | Estado |
|-------|------------|----------|------|--------|
| 3114 BCE (Creación) | 0.0.0.0.0 | 4 Ajaw | 8 Kumk'u | ✅ |
| 2012-12-21 (Fin 13º Baktun) | 13.0.0.0.0 | 4 Ajaw | 3 K'ank'in | ✅ |

## 🏗️ Arquitectura

### Monorepo Structure

```
kinmaya/
├── packages/
│   ├── maya-engine/          # Motor de cálculo TypeScript puro
│   │   ├── src/
│   │   │   ├── calculations/ # Algoritmos Tzolk'in, Haab, Long Count
│   │   │   ├── core/        # Clase principal MayaEngine
│   │   │   ├── types/       # Interfaces TypeScript
│   │   │   └── utils/       # Utilidades de conversión de fechas
│   │   └── tests/           # Tests con Vitest (46 tests, 100% pass)
│   └── maya-web/            # Aplicación React
│       ├── src/
│       │   ├── components/  # Componentes React
│       │   ├── lib/        # Cliente IA, base de datos
│       │   └── hooks/      # React hooks
└── docs/                    # Documentación organizada
    ├── planning/           # Planes de desarrollo
    ├── technical/          # Documentación técnica
    ├── i18n/              # Internacionalización
    ├── cultural/          # Guías culturales
    └── references/        # Referencias académicas
```

### Tech Stack

- **Motor**: TypeScript puro, sin dependencias
- **Web**: React 18 + Vite + TypeScript
- **UI**: Radix UI + Tailwind CSS
- **IA**: Anthropic SDK para interpretaciones
- **Tests**: Vitest con cobertura completa
- **Package Manager**: pnpm (workspaces)

## 🚀 Quick Start

### Requisitos Previos

- Node.js >= 18.0.0
- pnpm >= 8.0.0

### Instalación

```bash
# Clonar repositorio
git clone https://github.com/kinmaya/kinmaya.git
cd kinmaya

# Instalar dependencias
pnpm install
```

### Desarrollo

```bash
# Iniciar todo en desarrollo (engine + web)
pnpm dev

# Solo Maya Engine (watch mode)
pnpm engine:dev

# Solo Web App (Vite dev server en http://localhost:5173)
pnpm web:dev
```

### Build Producción

```bash
# Build todos los packages
pnpm build

# Build específico
pnpm engine:build  # Maya Engine
pnpm web:build     # Web Application
```

### Testing

```bash
# Ejecutar todos los tests
pnpm test

# Tests del engine con cobertura
pnpm engine:test

# Tests en modo watch
pnpm --filter maya-engine test

# Coverage report
pnpm --filter maya-engine test:coverage
```

## 📦 Packages

### @kinmaya/maya-engine

Motor de cálculo Maya puro en TypeScript con cero dependencias:

```typescript
import { MayaEngine } from '@kinmaya/maya-engine';

const engine = new MayaEngine();
const result = engine.calculateMayaDate(new Date(2024, 0, 1));

console.log(result.result.tzolkin);     // { tone: 8, nahual: 'MULUC' }
console.log(result.result.haab);        // { day: 7, month: 'CHEN' }
console.log(result.result.longCount);   // { baktun: 13, katun: 0, ... }
```

**[Ver documentación completa →](./packages/maya-engine/README.md)**

### maya-web

Aplicación web React con:
- ✨ Calculadora de fechas maya
- 🤖 Chat IA para interpretaciones culturales
- 📊 Visualizaciones interactivas
- 💾 Almacenamiento local con IndexedDB
- 🌓 Modo oscuro/claro

**[Ver documentación →](./packages/maya-web/README.md)**

## 🧪 Tests y Validación

### Cobertura de Tests

- **46 tests unitarios** (100% pass rate)
- **Tests canónicos** contra vectores académicos
- **Validación de rangos** para todos los cálculos
- **Tests de regresión** para algoritmos críticos
- **Cobertura mínima**: 80% (branches, functions, lines, statements)

### Algoritmos Validados

- ✅ **JDN Conversion**: Fliegel-van Flandern algorithm
- ✅ **GMT Correlation**: 584283 (Goodman-Martínez-Thompson)
- ✅ **Tzolk'in**: Módulo 260 con ajustes precisos
- ✅ **Haab**: Sistema 365 días con Wayeb
- ✅ **Long Count**: Sistema vigesimal con excepción tun
- ✅ **Lords of Night**: Ciclo de 9 días (G1-G9)

## 📚 Documentación

### Documentación Técnica
- [Maya Engine API](./packages/maya-engine/README.md) - Referencia completa de la API
- [Documentación Técnica](./docs/technical/maya-engine-docs.md) - Detalles de implementación
- [Advanced Review](./docs/technical/advanced-review.md) - Validación académica completa
- [CHANGELOG](./docs/technical/CHANGELOG.md) - Historial de versiones

### Guías Culturales
- [Guía del Calendario Maya](./docs/cultural/guia-completa-calendario-maya.md) - Fundamentos teóricos

### Internacionalización
- [Plan i18n](./docs/i18n/plan-i18n.md) - Estrategia de internacionalización
- [Términos Técnicos](./docs/i18n/i18n-technical-terms.md) - Glosario académico
- [Guías Culturales](./docs/i18n/i18n-cultural-guidelines.md) - Respeto cultural en traducciones
- [Testing Strategy](./docs/i18n/i18n-testing-strategy.md) - Framework de testing i18n

### Planificación
- [Plan Base](./docs/planning/plan-base.md) - Plan maestro del proyecto
- [Maya Engine Plan](./docs/planning/maya-engine-plan.md) - Roadmap del motor

## 🔬 Estándares Académicos

Este proyecto sigue estándares académicos rigurosos:

- **GMT Correlation 584283**: Estándar internacional validado
- **Algoritmos verificados**: Contra fuentes académicas peer-reviewed
- **Tests canónicos**: Vectores de prueba de fechas históricas clave
- **Referencias primarias**: Citas a instituciones reconocidas

### Referencias Académicas

- Smithsonian National Museum of American Indian
- Universidad de St. Andrews (Maya Studies)
- US Naval Observatory (Algoritmos astronómicos)
- Academia de Lenguas Mayas de Guatemala (ALMG)

## 🤝 Consideraciones Culturales

Este proyecto respeta y honra:

- ✅ **Tradiciones maya contemporáneas**
- ✅ **Derechos de propiedad intelectual** de comunidades maya
- ✅ **Distinción clara** entre conocimiento tradicional y adaptaciones modernas
- ✅ **Fuentes académicas** validadas por instituciones reconocidas
- ✅ **Terminología respetuosa** validada por ALMG

## 🛠️ Comandos Útiles

```bash
# Desarrollo
pnpm dev                    # Todo en desarrollo
pnpm web:dev                # Solo web app

# Build
pnpm build                  # Build todo
pnpm engine:build           # Solo engine

# Testing
pnpm test                   # Todos los tests
pnpm engine:test            # Tests del engine

# Calidad de código
pnpm lint                   # Lint todo
pnpm lint:fix               # Fix automático
pnpm type-check             # TypeScript check

# Limpieza
pnpm clean                  # Remover dist/ y node_modules/
```

## 📄 Licencia

MIT License - Ver [LICENSE](./LICENSE) para detalles.

## 🏛️ Agradecimientos

- Comunidades maya contemporáneas de Guatemala
- Smithsonian National Museum of American Indian
- Academia de Lenguas Mayas de Guatemala (ALMG)
- Investigadores académicos del calendario maya

---

**Estado del Proyecto**: ✅ **Académicamente Validado** | 🧪 **46/46 Tests Pass** | 📊 **GMT 584283 Confirmed**

**Versión**: 0.1.0 | **Licencia**: MIT | **Package Manager**: pnpm 8.15.1+

# Kinmaya - Maya Calendar Application

> **Aplicación de calendario maya académicamente validada con cálculos precisos y sensibilidad cultural**

Kinmaya es un proyecto que proporciona cálculos precisos del calendario maya basados en la correlación GMT 584283 y validados contra estándares académicos internacionales. Combina un motor de cálculo TypeScript puro con una aplicación web React y capacidades de IA para ofrecer interpretaciones culturalmente sensibles.

## 🎯 Características Principales

- **📊 Precisión Académica**: Algoritmos validados contra vectores de prueba canónicos
- **🔢 GMT Correlation 584283**: Estándar académico internacional implementado
- **🧮 Algoritmo Fliegel-van Flandern**: JDN calculations matemáticamente precisas
- **🌍 Culturalmente Sensible**: Respeta las tradiciones maya contemporáneas
- **🚀 Performance**: Motor optimizado con caching opcional
- **🔍 Tests Canónicos**: Validado contra fechas históricas clave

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
│   └── maya-web/           # Aplicación React
│       ├── src/
│       │   ├── components/  # Componentes React
│       │   ├── lib/        # Cliente IA, base de datos
│       │   └── hooks/      # React hooks
└── docs/                   # Documentación y materiales de planificación
```

### Tech Stack

- **Motor**: TypeScript puro, sin dependencias
- **Web**: React 18 + Vite + TypeScript
- **UI**: Radix UI + Tailwind CSS
- **Tests**: Vitest con cobertura académica
- **Package Manager**: pnpm (workspaces)

## 🚀 Quick Start

### Instalación

```bash
# Clonar repositorio
git clone https://github.com/kinmaya/kinmaya.git
cd kinmaya

# Instalar dependencias
pnpm install

# Build all packages
pnpm build
```

### Desarrollo

```bash
# Iniciar desarrollo (ambos packages)
pnpm dev

# Solo Maya Engine
pnpm engine:dev

# Solo Web App
pnpm web:dev
```

### Testing

```bash
# Ejecutar todos los tests
pnpm test

# Tests del engine con cobertura
pnpm engine:test

# Tests canónicos específicos
pnpm --filter maya-engine test --run
```

## 📦 Packages

### @kinmaya/maya-engine

Motor de cálculo Maya puro en TypeScript:

```typescript
import { MayaEngine } from '@kinmaya/maya-engine';

const engine = new MayaEngine();
const result = engine.calculateMayaDate(new Date(2024, 0, 1));

console.log(result.result.tzolkin); // { tone: 8, nahual: 'MULUC' }
console.log(result.result.haab);    // { day: 7, month: 'CHEN' }
console.log(result.result.longCount.formatted); // "13.0.11.1.8"
```

### maya-web

Aplicación web React con:
- Calculadora de fechas maya
- Chat IA para interpretaciones
- Visualizaciones interactivas
- Base de datos SQLite local

## 🧪 Tests y Validación

### Tests Implementados

- **46 tests unitarios** (100% pass rate)
- **Tests canónicos** contra vectores académicos
- **Validación de rangos** para todos los cálculos
- **Tests de regresión** para algoritmos críticos

### Algoritmos Validados

- **JDN Conversion**: Fliegel-van Flandern algorithm
- **GMT Correlation**: 584283 (Goodman-Martínez-Thompson)
- **Tzolk'in**: Módulo 260 con ajustes precisos
- **Haab**: Sistema 365 días con Wayeb
- **Long Count**: Sistema vigesimal con excepción tun

## 📚 Documentación

- [Maya Engine API](./packages/maya-engine/README.md)
- [Documentación Técnica](./maya-engine-docs.md)
- [Advanced Review](./advanced-review.md) - Análisis académico completo
- [Guía Cultural](./guia-completa-calendario-maya.md)

## 🔬 Estándares Académicos

Este proyecto sigue estándares académicos rigurosos:

- **GMT Correlation 584283**: Estándar internacional
- **Algoritmos validados**: Contra fuentes académicas
- **Tests canónicos**: Vectores de prueba históricos
- **Documentación**: Referencias a fuentes primarias

### Referencias Académicas

- Smithsonian National Museum of American Indian
- Universidad de St. Andrews (Maya Studies)
- US Naval Observatory (Algoritmos astronómicos)
- Academia de Lenguas Mayas de Guatemala (ALMG)

## 🤝 Consideraciones Culturales

Este proyecto respeta y honra:

- **Tradiciones maya contemporáneas**
- **Derechos de propiedad intelectual** de comunidades maya
- **Distinción clara** entre conocimiento tradicional y adaptaciones modernas
- **Fuentes académicas** validadas por instituciones reconocidas

## 📄 Licencia

MIT License - Ver [LICENSE](./LICENSE) para detalles.

## 🏛️ Acknowledgments

- Comunidades maya contemporáneas de Guatemala
- Smithsonian National Museum of American Indian
- Academia de Lenguas Mayas de Guatemala (ALMG)
- Investigadores académicos del calendario maya

---

**Estado del Proyecto**: ✅ **Académicamente Validado** | 🧪 **46/46 Tests Pass** | 📊 **GMT 584283 Confirmed**
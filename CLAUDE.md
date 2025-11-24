# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Kinmaya** is a Maya calendar application project that provides culturally sensitive Maya calendar calculations and AI-powered interpretations. The project consists of a pure TypeScript calculation engine and a React web application with comprehensive Maya calendar features.

## Project Structure

This is a **monorepo** with the following structure:

```
/kinmaya
├── packages/
│   ├── maya-engine/           # Core Maya calculation engine (TypeScript)
│   │   ├── src/
│   │   │   ├── calculations/  # Tzolk'in, Haab, Long Count algorithms
│   │   │   ├── core/         # MayaEngine main class
│   │   │   ├── types/        # TypeScript interfaces and enums
│   │   │   └── utils/        # Date conversion utilities
│   │   ├── tests/            # Vitest unit tests
│   │   └── README.md         # Engine API documentation
│   └── maya-web/            # React web application
│       ├── src/
│       │   ├── components/   # React components (Calculator, AI Chat, etc.)
│       │   ├── lib/         # Utilities (AI client, database, calculations)
│       │   └── hooks/       # React hooks
│       ├── tests/manual/     # Manual testing files
│       └── README.md         # Web app documentation
└── docs/                    # Organized documentation
    ├── planning/            # Development plans and roadmaps
    ├── technical/           # Technical documentation and validation
    ├── i18n/               # Internationalization docs
    ├── cultural/           # Cultural guidelines and Maya calendar theory
    ├── references/         # Academic references and research materials
    └── images/             # Screenshots and visual assets
```

## Development Commands

The project uses **pnpm** as the package manager. Key commands:

### Root Level Commands
```bash
pnpm dev              # Start both engine and web in development mode
pnpm build            # Build all packages
pnpm test             # Run all tests
pnpm lint             # Lint all packages
pnpm type-check       # TypeScript checking for all packages
```

### Maya Engine Commands
```bash
pnpm engine:dev       # Build engine in watch mode
pnpm engine:build     # Build engine for production
pnpm engine:test      # Run engine tests with Vitest
```

### Web Application Commands
```bash
pnpm web:dev          # Start Vite development server
pnpm web:build        # Build web app for production
pnpm web:preview      # Preview production build
```

### Testing Commands
```bash
pnpm --filter maya-engine test             # Run tests in watch mode
pnpm --filter maya-engine test:run         # Run tests once (no watch)
pnpm --filter maya-engine test:coverage    # Run tests with coverage report
```

## Architecture Overview

### Maya Engine (`/packages/maya-engine`)
A zero-dependency TypeScript library for Maya calendar calculations:

**Core Classes:**
- `MayaEngine` (`src/core/MayaEngine.ts`): Main engine class with caching and optimization
- Factory functions: `createMayaEngine()`, `createOptimizedMayaEngine()`

**Calculation Modules:**
- `tzolkin.ts`: 260-day sacred calendar (20 nahuales × 13 tones)
- `haab.ts`: 365-day solar calendar (18 months + Wayeb)
- `longcount.ts`: Vigesimal counting system
- `calendar-round.ts`: 52-year cycle combinations
- `lords-of-night.ts`: 9-day cycle

**Build System:**
- Uses `tsup` for fast TypeScript compilation (ESM only, ES2022 target)
- `vitest` for testing with coverage reporting and 80% coverage thresholds
- Single entry point build with tree-shaking enabled
- Generates TypeScript declarations and source maps

### Web Application (`/packages/maya-web`)
React application with Vite build system:

**Key Components:**
- `KinCalculator.tsx` / `AdvancedKinCalculator.tsx`: Maya date calculations
- `AIChat.tsx`: AI-powered interpretations using Anthropic SDK
- `NatalChart.tsx`: Birth chart generation
- `Compatibility.tsx`: Relationship compatibility analysis
- `DailySync.tsx`: Daily Maya energy synchronization

**Architecture:**
- Uses Radix UI components for accessibility
- TailwindCSS for styling with dark/light theme support
- IndexedDB for local storage via `idb` library
- AI SDK integration with streaming responses

**Navigation:** Single-page app with view-based routing (no React Router, uses state)

## Mathematical Foundation

The Maya Engine implements precise algorithms based on GMT correlation **584,283**:

- **Tzolk'in**: 260-day sacred calendar (20 nahuales × 13 tones)
- **Haab**: 365-day solar calendar (18 months of 20 days + 5-day Wayeb)
- **Long Count**: Vigesimal system with tun exception (360 days)
- **Calendar Round**: 52-year cycle combining Tzolk'in and Haab
- **Lords of Night**: 9-day cycle (G1-G9)

**Core Calculation:** Days since GMT correlation date, then modular arithmetic for each calendar system.

## Key Dependencies

**Maya Engine:**
- Zero dependencies (pure TypeScript)
- Dev: `tsup`, `vitest`, `@types/node`

**Web Application:**
- React 18 + TypeScript + Vite
- UI: Radix UI components, TailwindCSS, Lucide React icons
- AI: `ai` package with `@ai-sdk/anthropic`
- Storage: `idb` for IndexedDB
- Date handling: `date-fns`
- Utils: `zod`, `clsx`, `class-variance-authority`

## Testing

The Maya Engine has comprehensive test coverage using Vitest:
- Unit tests for all calculation modules
- Integration tests for MayaEngine class
- GMT correlation validation tests
- Performance and caching tests

Run tests with: `pnpm engine:test` or `pnpm --filter maya-engine test:coverage`

## Documentation Structure

### Main Documentation Files
- **[README.md](README.md)**: Project overview and quick start guide
- **[packages/maya-engine/README.md](packages/maya-engine/README.md)**: Engine API reference and usage
- **[packages/maya-web/README.md](packages/maya-web/README.md)**: Web application documentation

### Technical Documentation ([docs/technical/](docs/technical/))
- **[maya-engine-docs.md](docs/technical/maya-engine-docs.md)**: Detailed technical implementation
- **[advanced-review.md](docs/technical/advanced-review.md)**: Academic validation report
- **[CHANGELOG.md](docs/technical/CHANGELOG.md)**: Version history and changes

### Cultural & Academic ([docs/cultural/](docs/cultural/))
- **[guia-completa-calendario-maya.md](docs/cultural/guia-completa-calendario-maya.md)**: Complete Maya calendar theory

### Internationalization ([docs/i18n/](docs/i18n/))
- **[plan-i18n.md](docs/i18n/plan-i18n.md)**: Internationalization roadmap
- **[i18n-technical-terms.md](docs/i18n/i18n-technical-terms.md)**: Academic glossary
- **[i18n-cultural-guidelines.md](docs/i18n/i18n-cultural-guidelines.md)**: Cultural respect in translations
- **[i18n-testing-strategy.md](docs/i18n/i18n-testing-strategy.md)**: Testing framework for i18n

### Planning & Development ([docs/planning/](docs/planning/))
- **[plan-base.md](docs/planning/plan-base.md)**: Master project plan
- **[maya-engine-plan.md](docs/planning/maya-engine-plan.md)**: Engine development roadmap

### References ([docs/references/](docs/references/))
- Academic research materials, reference implementations, and lookup tables

## Development Guidelines

1. **Cultural Sensitivity**: Maintain respectful representation of Maya traditions
2. **Academic Accuracy**: Use GMT correlation 584,283 and peer-reviewed sources
3. **Zero Dependencies**: Keep maya-engine dependency-free for maximum portability
4. **Type Safety**: Leverage TypeScript throughout the codebase
5. **Testing**: Maintain comprehensive test coverage for calendar calculations
6. **Performance**: Use MayaEngine caching for repeated date calculations

## Code Quality and Linting

The project enforces strict TypeScript and code quality standards:

### ESLint Configuration
- Strict TypeScript rules including explicit return types and no-any
- Import ordering with alphabetical sorting and newlines between groups
- Console usage restricted (warn for console.log, allow warn/error)
- Test files have relaxed rules for any types and console usage

### Code Coverage Requirements
- Minimum 80% coverage for branches, functions, lines, and statements
- Coverage reports available in text, JSON, and HTML formats

### Key Linting Commands
```bash
pnpm lint                    # Lint all packages
pnpm lint:fix               # Auto-fix linting issues
pnpm type-check             # TypeScript type checking
```

## Common Development Tasks

### Adding New Calendar Calculations
1. Implement in `packages/maya-engine/src/calculations/`
2. Export from `calculations/index.ts`
3. Add comprehensive tests in `tests/unit/`
4. Update main `MayaEngine` class if needed

### Modifying Web Components
1. Components are in `packages/maya-web/src/components/`
2. Use Radix UI primitives for accessibility
3. Follow existing TailwindCSS patterns
4. Add to App.tsx navigation if it's a new view

### Working with AI Features
- AI client configured in `lib/ai-client.ts` with Anthropic SDK
- Streaming responses handled via `ai` package hooks
- Cultural context prompts should be historically accurate

## Academic Validation Status ✅

**As of v0.1.0 (September 2024), the Maya Engine is academically validated:**

### 🎯 Validated Algorithms
- **GMT Correlation 584283**: Goodman-Martínez-Thompson standard implemented
- **Fliegel-van Flandern Algorithm**: JDN calculations mathematically precise
- **Canonical Test Vectors**: Validated against historical benchmarks
  - Creation date (3114 BCE): `0.0.0.0.0 4 Ajaw 8 Kumk'u` ✅
  - End of 13th Baktun (2012-12-21): `13.0.0.0.0 4 Ajaw 3 K'ank'in` ✅

### 🧪 Test Coverage
- **46 unit tests** with 100% pass rate
- **Canonical vectors** against academic standards
- **Regression tests** for critical algorithms
- **Integration tests** for complete date calculations

### 📊 Precision Metrics
- **JDN Conversion Error**: ±0 days (Fliegel-van Flandern exact)
- **Tzolk'in Calculation**: ±0 days (modular arithmetic exact)
- **Haab Calculation**: ±0 days (modular arithmetic exact)
- **Long Count**: ±0 days (integer arithmetic exact)

### 📚 Academic References
- US Naval Observatory (JDN algorithms)
- Smithsonian National Museum of American Indian
- Universidad de St. Andrews (Maya Studies)
- Advanced Review validation document ([`docs/technical/advanced-review.md`](docs/technical/advanced-review.md))

## Important Implementation Details

- **Maya Engine**: Pure calculation library, works in any JavaScript environment
- **GMT Correlation**: 584,283 (academic standard) - mathematically validated
- **Date Handling**: Supports Date objects, timestamps, and ISO strings
- **Caching**: Optional performance optimization in MayaEngine
- **Icon System**: Custom SVG components for nahuales and tones in `components/icons/`
- **Theme Support**: Dark/light mode with TailwindCSS
- **Storage**: Local IndexedDB for user profiles and preferences

## Critical Corrections Made

### 🚨 JDN Algorithm Fix (v0.1.0)
- **Previous Issue**: Custom JDN algorithm had 26-day error
- **Resolution**: Implemented Fliegel-van Flandern algorithm (academic standard)
- **Impact**: All date conversions now mathematically precise
- **Validation**: Creation date JDN = 584283 (exact match with GMT correlation)

### 🔧 Interface Standardization
- **Issue**: `uinal` vs `winal` property naming inconsistency
- **Resolution**: Standardized to `winal` throughout codebase
- **Impact**: Tests and interfaces now consistent

## 🌍 Plan de Internacionalización Actualizado (v0.1.0+)

**Estado**: Documentación completa de i18n con validación académica y cultural

### Documentación i18n Creada

El proyecto ahora incluye documentación comprehensiva para implementar internacionalización:

- **[docs/i18n/plan-i18n.md](docs/i18n/plan-i18n.md)**: Plan maestro actualizado con estado académico validado
- **[docs/i18n/i18n-technical-terms.md](docs/i18n/i18n-technical-terms.md)**: Glosario de términos técnicos académicamente precisos
- **[docs/i18n/i18n-cultural-guidelines.md](docs/i18n/i18n-cultural-guidelines.md)**: Guías de respeto cultural con validación ALMG
- **[docs/i18n/i18n-testing-strategy.md](docs/i18n/i18n-testing-strategy.md)**: Framework completo de testing para traducciones
- **[docs/i18n/examples-translation-files.md](docs/i18n/examples-translation-files.md)**: Templates completos listos para implementación

### Estructura Trilingüe Planificada

- **Español (principal)**: Idioma base con terminología técnica validada
- **English**: Traducción completa con términos académicos precisos
- **Kaqchikel**: Nombres maya auténticos validados por ALMG

### Características del Plan i18n

- **Precisión Académica**: Integra GMT 584283 y Fliegel-van Flandern en traducciones
- **Respeto Cultural**: Nombres Kaqchikel validados por Academia de Lenguas Mayas
- **Testing Robusto**: Framework de validación para precisión técnica y cultural
- **Performance Optimizada**: <5% impacto en bundle size con lazy loading
- **TypeScript Completo**: Tipado estricto para todas las claves de traducción

### Templates de Implementación

Incluye ejemplos completos de:
- Archivos JSON de traducción por namespace
- Hooks especializados (useAcademicTerms, useMayaNames)
- Tests de validación académica y cultural
- Configuración CI/CD para calidad continua

This project provides a **academically validated** and culturally respectful Maya calendar application for educational and personal development purposes.
# 📋 Plan de Arquitectura Maya Calendar App
**Documento de Arquitectura Técnica para Equipo de Desarrollo**

---

## 🎯 Resumen Ejecutivo

### **Objetivo del Proyecto:**
Crear una aplicación web moderna de calendario maya que combine precisión académica con interpretaciones contemporáneas, integrando IA para experiencias personalizadas y animaciones inmersivas.

### **Enfoque Técnico:**
- **Local-first** con SQLite para datos del usuario
- **Híbrido cultural:** Tradicional/académico + moderno/espiritual
- **AI-enhanced** con Vercel AI SDK
- **Animaciones premium** con GSAP
- **UI moderna** con BasecoatUI

---

## 🏗️ Arquitectura del Sistema

### **Stack Principal:**
```
Frontend:    Vite + React 18 + TypeScript + BasecoatUI
Animations:  GSAP + Framer Motion
AI:          Vercel AI SDK (OpenAI/Anthropic)
Database:    SQLite + Drizzle ORM
State:       React Hooks → Zustand (migración futura)
Routing:     Tabs/Views → React Router (migración futura)
```

### **Estructura de Proyecto:**
```
/maya-calendar-app
├── /packages                    # Monorepo structure
│   ├── /maya-engine            # Core calculations (portable)
│   ├── /maya-mcp               # MCP server (future)
│   └── /maya-web               # Main Vite app
├── /docs                       # Documentation
└── /scripts                    # Development tools
```

---

## 📦 Estructura Detallada - Maya Web

```
/maya-web
├── /public
│   ├── /glyphs                 # SVG glyph assets
│   ├── /images                 # Cultural imagery
│   └── /sounds                 # Optional audio feedback
├── /src
│   ├── /components
│   │   ├── /ui                 # BasecoatUI components
│   │   ├── /maya
│   │   │   ├── KinCalculator.tsx
│   │   │   ├── NatalChart.tsx
│   │   │   ├── TzolkinWheel.tsx
│   │   │   ├── GlyphRenderer.tsx
│   │   │   └── CompatibilityAnalyzer.tsx
│   │   ├── /animated
│   │   │   ├── AnimatedGlyph.tsx
│   │   │   ├── KinCalculationFlow.tsx
│   │   │   ├── ParticleSystem.tsx
│   │   │   └── ScrollReveal.tsx
│   │   ├── /ai
│   │   │   ├── MayaAIChat.tsx
│   │   │   ├── InterpretationCard.tsx
│   │   │   └── AITypewriter.tsx
│   │   └── /layout
│   │       ├── Header.tsx
│   │       ├── Navigation.tsx
│   │       └── Footer.tsx
│   ├── /lib
│   │   ├── maya-engine.ts      # Import from package
│   │   ├── database.ts         # SQLite setup
│   │   ├── ai-client.ts        # AI SDK configuration
│   │   ├── animations.ts       # GSAP utilities
│   │   └── utils.ts            # General utilities
│   ├── /hooks
│   │   ├── useMayaCalculations.ts
│   │   ├── useDatabase.ts
│   │   ├── useAI.ts
│   │   └── useAnimations.ts
│   ├── /types
│   │   ├── maya.ts             # Maya calendar types
│   │   ├── ai.ts               # AI-related types
│   │   └── database.ts         # DB schema types
│   ├── /assets
│   │   ├── /fonts              # Custom Maya-inspired fonts
│   │   └── /styles
│   │       ├── globals.css
│   │       ├── maya-theme.css
│   │       └── animations.css
│   └── /pages                  # Future routing structure
│       ├── Calculator.tsx
│       ├── NatalChart.tsx
│       ├── AIChat.tsx
│       └── Learning.tsx
```

---

## 🧮 Maya Engine (Core Package)

### **Responsabilidades:**
- Cálculos matemáticos precisos del calendario maya
- Conversiones de fechas Gregoriano ↔ Maya
- Validación cultural y académica
- Zero dependencies (portable)

### **Estructura:**
```
/packages/maya-engine
├── /src
│   ├── /core
│   │   ├── calculations.ts     # GMT correlation algorithms
│   │   ├── correlations.ts     # Multiple academic correlations
│   │   ├── long-count.ts       # Long Count system
│   │   ├── tzolkin.ts          # 260-day sacred calendar
│   │   ├── haab.ts             # 365-day solar calendar
│   │   └── calendar-round.ts   # Combined system
│   ├── /cultural
│   │   ├── traditional-meanings.ts
│   │   ├── seal-properties.ts
│   │   ├── tone-attributes.ts
│   │   └── directional-associations.ts
│   ├── /modern
│   │   ├── interpretations.ts
│   │   ├── personality-traits.ts
│   │   ├── compatibility.ts
│   │   └── life-guidance.ts
│   ├── /utils
│   │   ├── validators.ts
│   │   ├── formatters.ts
│   │   └── constants.ts
│   └── index.ts                # Public API
├── /tests
│   ├── calculations.test.ts    # Historical date validation
│   ├── correlations.test.ts
│   └── integration.test.ts
└── package.json
```

### **API Principal:**
```typescript
// /packages/maya-engine/src/index.ts
export interface MayaEngine {
  // Core calculations
  calculateKin(date: Date): KinData
  calculateLongCount(date: Date): LongCountData
  calculateCalendarRound(date: Date): CalendarRoundData
  
  // Chart generation
  generateNatalChart(date: Date): NatalChartData
  calculateCompatibility(kin1: KinData, kin2: KinData): CompatibilityData
  
  // Cultural data
  getSealMeaning(seal: MayaSeal): SealMeaning
  getToneAttributes(tone: number): ToneAttributes
  getDailyGuidance(kin: KinData, currentDate: Date): GuidanceData
}

export interface KinData {
  kin: number              // 1-260
  seal: MayaSeal          // 20 seals
  tone: number            // 1-13
  color: MayaColor        // 4 colors
  direction: Direction    // 4 directions
  mayaDate: string        // Long Count format
  gregorianDate: Date
  culturalContext: CulturalData
}
```

---

## 🗄️ Base de Datos SQLite

### **Schema Principal:**
```sql
-- Configuración de usuario
CREATE TABLE user_settings (
  id TEXT PRIMARY KEY DEFAULT 'singleton',
  birth_date TEXT,
  preferred_correlation TEXT DEFAULT 'GMT',
  theme TEXT DEFAULT 'maya',
  language TEXT DEFAULT 'es',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Datos de Kin calculados
CREATE TABLE kin_calculations (
  id TEXT PRIMARY KEY,
  birth_date TEXT NOT NULL,
  kin_number INTEGER NOT NULL,
  seal_name TEXT NOT NULL,
  tone_number INTEGER NOT NULL,
  long_count TEXT NOT NULL,
  calculation_data JSON NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Cartas natales generadas
CREATE TABLE natal_charts (
  id TEXT PRIMARY KEY,
  birth_date TEXT NOT NULL,
  central_kin INTEGER NOT NULL,
  guide_kin INTEGER,
  challenge_kin INTEGER,
  hidden_kin INTEGER,
  support_kin INTEGER,
  chart_data JSON NOT NULL,
  ai_interpretation TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Historial de chat con IA
CREATE TABLE ai_chat_history (
  id TEXT PRIMARY KEY,
  session_id TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('user', 'assistant', 'system')),
  content TEXT NOT NULL,
  tools_used JSON,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Datos culturales cachéados
CREATE TABLE cultural_data (
  kin_number INTEGER PRIMARY KEY,
  traditional_meaning TEXT NOT NULL,
  modern_interpretation TEXT,
  seal_attributes JSON NOT NULL,
  tone_attributes JSON NOT NULL,
  color_associations JSON NOT NULL,
  last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Compatibilidades calculadas
CREATE TABLE compatibility_cache (
  id TEXT PRIMARY KEY,
  kin1 INTEGER NOT NULL,
  kin2 INTEGER NOT NULL,
  compatibility_score REAL NOT NULL,
  analysis_data JSON NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(kin1, kin2)
);
```

### **Configuración Drizzle:**
```typescript
// /src/lib/database/schema.ts
import { sqliteTable, text, integer, real } from 'drizzle-orm/sqlite-core'

export const userSettings = sqliteTable('user_settings', {
  id: text('id').primaryKey().default('singleton'),
  birthDate: text('birth_date'),
  preferredCorrelation: text('preferred_correlation').default('GMT'),
  theme: text('theme').default('maya'),
  language: text('language').default('es'),
  createdAt: text('created_at').default(sql`CURRENT_TIMESTAMP`),
  updatedAt: text('updated_at').default(sql`CURRENT_TIMESTAMP`)
})

export const kinCalculations = sqliteTable('kin_calculations', {
  id: text('id').primaryKey(),
  birthDate: text('birth_date').notNull(),
  kinNumber: integer('kin_number').notNull(),
  sealName: text('seal_name').notNull(),
  toneNumber: integer('tone_number').notNull(),
  longCount: text('long_count').notNull(),
  calculationData: text('calculation_data', { mode: 'json' }).notNull(),
  createdAt: text('created_at').default(sql`CURRENT_TIMESTAMP`)
})
```

---

## 🤖 Integración de IA

### **Configuración AI SDK:**
```typescript
// /src/lib/ai-client.ts
import { anthropic } from '@ai-sdk/anthropic'
import { openai } from '@ai-sdk/openai'
import { generateText, streamText, tool } from 'ai'
import { z } from 'zod'

export const mayaAIConfig = {
  defaultModel: anthropic('claude-3-5-sonnet-20241022'),
  fallbackModel: openai('gpt-4-turbo'),
  temperature: 0.7,
  maxTokens: 2000
}

export const mayaTools = {
  calculateKin: tool({
    description: 'Calculate Maya Kin from birth date',
    parameters: z.object({
      birthDate: z.string().describe('Birth date in YYYY-MM-DD format'),
      includeSecondary: z.boolean().default(true)
    }),
    execute: async ({ birthDate, includeSecondary }) => {
      const kinData = await mayaEngine.calculateKin(new Date(birthDate))
      if (includeSecondary) {
        const chart = await mayaEngine.generateNatalChart(new Date(birthDate))
        return { ...kinData, secondaryKins: chart.supportKins }
      }
      return kinData
    }
  }),

  generateInterpretation: tool({
    description: 'Generate personalized Maya interpretation',
    parameters: z.object({
      kinData: z.object({
        kin: z.number(),
        seal: z.string(),
        tone: z.number()
      }),
      context: z.enum(['general', 'daily', 'relationship', 'career']).default('general'),
      culturalDepth: z.enum(['basic', 'intermediate', 'advanced']).default('intermediate')
    }),
    execute: async ({ kinData, context, culturalDepth }) => {
      return await generatePersonalizedInterpretation(kinData, context, culturalDepth)
    }
  })
}
```

### **Sistema de Prompts:**
```typescript
// /src/lib/ai-prompts.ts
export const systemPrompts = {
  mayaInterpreter: `Eres un sabio intérprete del calendario maya con conocimiento profundo tanto tradicional como contemporáneo.

CONOCIMIENTO BASE:
- Sistema Tzolkin (260 días): 20 sellos × 13 tonos
- Correlación GMT para precisión histórica
- Significados arqueológicos verificados
- Aplicaciones modernas de desarrollo personal

ESTILO DE COMUNICACIÓN:
- Respetuoso con la cultura maya
- Combina sabiduría ancestral con perspectivas contemporáneas
- Evita apropiación cultural
- Lenguaje accesible pero profundo
- Enfoque en empoderamiento personal

HERRAMIENTAS DISPONIBLES:
- Cálculos precisos de fechas mayas
- Análisis de compatibilidad
- Generación de cartas natales
- Acceso a base de datos cultural`,

  dailyGuidance: `Proporciona guía diaria basada en las energías del Kin maya actual. Combina:
1. Significado tradicional del sello y tono
2. Aplicación práctica para el día
3. Consejos de crecimiento personal
4. Conexión con ciclos naturales`,

  natalChart: `Genera una interpretación completa de carta natal maya que incluya:
1. Kin central: personalidad esencial
2. Kin guía: fortaleza a desarrollar
3. Kin desafío: lección de vida
4. Kin oculto: talento inconsciente
5. Kin antípoda: equilibrio necesario
6. Síntesis integradora para crecimiento personal`
}
```

---

## 🎨 Sistema de Animaciones GSAP

### **Configuración Principal:**
```typescript
// /src/lib/animations.ts
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { TextPlugin } from 'gsap/TextPlugin'

gsap.registerPlugin(ScrollTrigger, TextPlugin)

export const mayaAnimations = {
  // Animación de cálculo de Kin
  kinCalculationFlow: (container: HTMLElement) => {
    const tl = gsap.timeline()
    
    return tl
      .from('.date-input', { opacity: 0, y: 50, duration: 0.5 })
      .to('.calculation-gears', { rotation: 360, duration: 2, ease: 'power2.inOut' })
      .from('.kin-result', { scale: 0, opacity: 0, duration: 0.8, ease: 'back.out' })
      .to('.result-glow', { opacity: 1, duration: 0.5 })
  },

  // Rueda Tzolkin animada
  tzolkinWheel: (wheelElement: HTMLElement) => {
    return gsap.to(wheelElement, {
      rotation: 360,
      duration: 60, // 1 minuto por rotación completa
      ease: 'none',
      repeat: -1
    })
  },

  // Glifo que se dibuja progresivamente
  glyphReveal: (glyphPaths: NodeListOf<SVGPathElement>) => {
    const tl = gsap.timeline()
    
    glyphPaths.forEach((path, index) => {
      const length = path.getTotalLength()
      tl.fromTo(path, {
        strokeDasharray: length,
        strokeDashoffset: length
      }, {
        strokeDashoffset: 0,
        duration: 1.5,
        ease: 'power2.inOut'
      }, index * 0.2)
    })
    
    return tl
  },

  // Typewriter para IA
  aiTypewriter: (element: HTMLElement, text: string) => {
    return gsap.to(element, {
      duration: text.length * 0.03,
      text: text,
      ease: 'none'
    })
  }
}
```

### **Componentes Animados:**
```typescript
// /src/components/animated/AnimatedKinReveal.tsx
export function AnimatedKinReveal({ kinData }: { kinData: KinData }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const timelineRef = useRef<gsap.core.Timeline>()

  useGSAP(() => {
    if (!kinData) return

    timelineRef.current = gsap.timeline()
      .fromTo('.kin-number', {
        scale: 0,
        opacity: 0
      }, {
        scale: 1,
        opacity: 1,
        duration: 1,
        ease: 'elastic.out'
      })
      .fromTo('.seal-glyph', {
        rotationY: -180,
        opacity: 0
      }, {
        rotationY: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power2.out'
      }, '-=0.5')
      .add(createParticleExplosion(), '-=0.3')

  }, [kinData])

  return (
    <div ref={containerRef} className="kin-reveal-container">
      {/* Contenido animado */}
    </div>
  )
}
```

---

## 🎯 Plan de Desarrollo por Fases

### **FASE 1: Fundación (Semanas 1-2)**

#### **Sprint 1.1: Setup & Core Engine**
- [ ] **Setup inicial del proyecto**
  - Configurar Vite + React + TypeScript
  - Instalar y configurar BasecoatUI
  - Setup de ESLint, Prettier, Husky
  - Configurar CI/CD básico

- [ ] **Maya Engine básico**
  - Implementar algoritmos GMT correlation
  - Crear sistema Tzolkin (260 días)
  - Implementar Long Count básico
  - Tests unitarios para fechas históricas conocidas

#### **Sprint 1.2: Database & UI Base**
- [ ] **SQLite + Drizzle setup**
  - Configurar base de datos local
  - Implementar schema inicial
  - Crear migraciones
  - Hooks básicos para DB

- [ ] **Componentes UI básicos**
  - Layout principal con BasecoatUI
  - DatePicker elegante
  - KinDisplay component
  - Loading states

### **FASE 2: Core Features (Semanas 3-4)**

#### **Sprint 2.1: Calculadora Maya**
- [ ] **KinCalculator completo**
  - Input de fecha con validación
  - Cálculo en tiempo real
  - Display de resultados hermoso
  - Persistencia local

#### **Sprint 2.2: Animaciones GSAP**
- [ ] **Sistema de animaciones**
  - Setup GSAP + plugins
  - Animación de cálculo
  - Glifos animados
  - Transiciones suaves

### **FASE 3: AI Integration (Semanas 5-6)**

#### **Sprint 3.1: AI SDK Setup**
- [ ] **Vercel AI SDK**
  - Configuración multi-provider
  - Tools para cálculos maya
  - Sistema de prompts
  - Error handling robusto

#### **Sprint 3.2: Chat AI**
- [ ] **Maya AI Chat**
  - Interface de chat elegante
  - Streaming responses
  - Typewriter animations
  - Context awareness

### **FASE 4: Advanced Features (Semanas 7-8)**

#### **Sprint 4.1: Carta Natal**
- [ ] **Natal Chart Generator**
  - Cálculo de Kins secundarios
  - Visualización completa
  - Interpretaciones AI
  - Export/Share functionality

#### **Sprint 4.2: Polish & Optimization**
- [ ] **Performance & UX**
  - Optimización de bundle
  - Lazy loading
  - Offline capability
  - Accessibility audit

### **FASE 5: Extensions (Semanas 9-10)**

#### **Sprint 5.1: Compatibilidad & Learning**
- [ ] **Compatibility Analysis**
  - Análisis entre personas
  - Visualización de compatibilidad
  - Recomendaciones AI

- [ ] **Learning Module**
  - Contenido educativo
  - Tutorial interactivo
  - Glosario de términos

#### **Sprint 5.2: MCP & Advanced AI**
- [ ] **MCP Server (Opcional)**
  - Model Context Protocol setup
  - Tools server
  - Advanced AI integrations

---

## 🛠️ Configuración de Desarrollo

### **Package.json Principal:**
```json
{
  "name": "maya-calendar-app",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "test": "vitest",
    "test:ui": "vitest --ui",
    "lint": "eslint . --ext ts,tsx --report-unused-disable-directives --max-warnings 0",
    "lint:fix": "eslint . --ext ts,tsx --fix",
    "format": "prettier --write \"src/**/*.{ts,tsx,css,md}\"",
    "type-check": "tsc --noEmit",
    "db:generate": "drizzle-kit generate:sqlite",
    "db:migrate": "tsx src/lib/database/migrate.ts",
    "db:studio": "drizzle-kit studio"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "@basecoat/ui": "^latest",
    "gsap": "^3.12.2",
    "ai": "^3.0.0",
    "@ai-sdk/openai": "^0.0.9",
    "@ai-sdk/anthropic": "^0.0.9",
    "drizzle-orm": "^0.29.0",
    "better-sqlite3": "^9.2.2",
    "framer-motion": "^10.16.16",
    "clsx": "^2.0.0",
    "tailwind-merge": "^2.2.0",
    "zod": "^3.22.4"
  },
  "devDependencies": {
    "@types/react": "^18.2.43",
    "@types/react-dom": "^18.2.17",
    "@types/better-sqlite3": "^7.6.8",
    "@typescript-eslint/eslint-plugin": "^6.14.0",
    "@typescript-eslint/parser": "^6.14.0",
    "@vitejs/plugin-react": "^4.2.1",
    "eslint": "^8.55.0",
    "eslint-plugin-react-hooks": "^4.6.0",
    "eslint-plugin-react-refresh": "^0.4.5",
    "prettier": "^3.1.1",
    "typescript": "^5.2.2",
    "vite": "^5.0.8",
    "vitest": "^1.1.0",
    "drizzle-kit": "^0.20.7",
    "tsx": "^4.7.0"
  }
}
```

### **Configuración Vite:**
```typescript
// vite.config.ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@maya-engine': path.resolve(__dirname, '../maya-engine/src')
    }
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          ui: ['@basecoat/ui'],
          animations: ['gsap', 'framer-motion'],
          ai: ['ai', '@ai-sdk/openai', '@ai-sdk/anthropic']
        }
      }
    }
  },
  optimizeDeps: {
    exclude: ['better-sqlite3']
  }
})
```

---

## 📋 Criterios de Aceptación

### **Funcionalidades Core:**
- [ ] **Calculadora de Kin precisa** (validada contra Smithsonian)
- [ ] **Carta natal completa** con interpretación AI
- [ ] **Chat inteligente** con herramientas maya
- [ ] **Animaciones fluidas** (60fps mínimo)
- [ ] **Persistencia local** con SQLite
- [ ] **Responsive design** (móvil, tablet, desktop)

### **Calidad del Código:**
- [ ] **Test coverage >80%** para maya-engine
- [ ] **TypeScript strict mode** sin errores
- [ ] **ESLint + Prettier** configurados
- [ ] **Documentación completa** de APIs
- [ ] **Performance budget** (<3s First Contentful Paint)

### **UX/UI:**
- [ ] **Accesibilidad WCAG 2.1 AA**
- [ ] **Loading states** en todas las operaciones
- [ ] **Error handling** elegante
- [ ] **Offline functionality** básica
- [ ] **Animaciones** coherentes y significativas

---

## 🚀 Consideraciones de Deployment

### **Build & Deployment:**
- **Desarrollo:** Vite dev server
- **Staging:** Vercel/Netlify preview
- **Producción:** Static hosting (Vercel/Netlify)
- **Base de datos:** SQLite local (considerar sync en futuro)

### **Performance Targets:**
- **First Contentful Paint:** <2s
- **Largest Contentful Paint:** <3s
- **Cumulative Layout Shift:** <0.1
- **Bundle size:** <500KB gzipped

### **Browser Support:**
- **Chrome/Edge:** Últimas 2 versiones
- **Firefox:** Últimas 2 versiones  
- **Safari:** Últimas 2 versiones
- **Mobile:** iOS Safari 14+, Chrome Mobile 90+

---

## 📝 Notas para el Equipo

### **Migraciones Futuras Planificadas:**
1. **Estado:** React Hooks → Zustand (cuando >3 componentes compartan estado)
2. **Routing:** Tabs → React Router (cuando se necesiten URLs compartibles)
3. **Data Fetching:** Manual → TanStack Query (si se agregan APIs externas)
4. **MCP Server:** Para integraciones avanzadas con otros agents

### **Extensiones Consideradas:**
- **PWA:** Para instalación en dispositivo
- **Sync en la nube:** Para backup de datos de usuario
- **Múltiples idiomas:** Inglés, maya, otros
- **API pública:** Para desarrolladores externos
- **Mobile app:** React Native usando el mismo maya-engine

### **Recursos Culturales:**
- **Smithsonian NMAI:** Referencia primaria para validación
- **Consultores mayas:** Para precisión cultural (recomendado)
- **Literatura académica:** Fuentes arqueológicas verificadas

---

**Este documento debe ser revisado y actualizado al final de cada sprint para reflejar el progreso y ajustes necesarios.**

¡Que el desarrollo sea próspero y culturalmente responsable! 🌟
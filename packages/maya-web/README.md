# @kinmaya/maya-web

> Aplicación web React para exploración del calendario maya con IA

Interfaz web moderna y accesible para cálculos de calendario maya, interpretaciones culturales con IA, y visualizaciones interactivas.

## 🎯 Características

### Calculadoras
- **KinCalculator**: Calculadora básica de fechas maya
- **AdvancedKinCalculator**: Cálculos avanzados con todos los sistemas
- **NatalChart**: Generación de carta natal maya
- **Compatibility**: Análisis de compatibilidad entre fechas

### Funcionalidades Adicionales
- **AIChat**: Chat con IA para interpretaciones culturales (Anthropic Claude)
- **DailySync**: Sincronización con energías del día actual
- **MayaWheel**: Visualización interactiva de ciclos maya
- **Tema Oscuro/Claro**: Soporte completo de temas

### Tecnologías
- ⚛️ React 18 con TypeScript
- ⚡ Vite para desarrollo y build ultrarrápido
- 🎨 Tailwind CSS + Radix UI (componentes accesibles)
- 🤖 Anthropic AI SDK para interpretaciones
- 💾 IndexedDB para almacenamiento local (idb)
- 🌍 i18next para internacionalización (preparado)

## 📁 Estructura del Proyecto

```
maya-web/
├── src/
│   ├── components/              # Componentes React
│   │   ├── KinCalculator.tsx    # Calculadora básica
│   │   ├── AdvancedKinCalculator.tsx
│   │   ├── AIChat.tsx           # Chat con IA
│   │   ├── NatalChart.tsx       # Carta natal
│   │   ├── DailySync.tsx        # Sincronización diaria
│   │   ├── MayaWheel.tsx        # Visualizaciones
│   │   ├── Compatibility.tsx    # Compatibilidad
│   │   └── icons/               # Iconos personalizados
│   │       ├── nahuales/        # 20 nahuales SVG
│   │       ├── longcount/       # Números Long Count
│   │       └── index.tsx
│   ├── lib/                     # Lógica de negocio
│   │   ├── ai-client.ts         # Cliente Anthropic
│   │   ├── database.ts          # IndexedDB operations
│   │   ├── maya-compatibility.ts
│   │   ├── maya-natal-chart.ts
│   │   ├── advanced-maya-calculations.ts
│   │   ├── dreamspell-calculations.ts
│   │   ├── dreamspell-data.ts
│   │   └── utils.ts
│   ├── hooks/                   # React hooks
│   │   ├── useKinIcons.tsx      # Renderizado de iconos
│   │   ├── useMayaIconPreferences.tsx
│   │   └── useDatabase.ts
│   ├── i18n/                    # Internacionalización
│   ├── types/                   # TypeScript types
│   │   ├── index.ts
│   │   └── dreamspell.ts
│   ├── App.tsx                  # Componente principal
│   ├── main.tsx                 # Entry point
│   └── index.css                # Estilos globales
├── public/                      # Assets estáticos
├── vite.config.ts              # Configuración Vite
├── tailwind.config.js          # Configuración Tailwind
├── tsconfig.json               # TypeScript config
└── package.json
```

## 🚀 Setup

### Requisitos
- Node.js >= 18.0.0
- pnpm >= 8.0.0

### Instalación

```bash
# Desde la raíz del monorepo
pnpm install

# Solo este paquete
cd packages/maya-web
pnpm install
```

### Variables de Entorno

Crea un archivo `.env.local` en `packages/maya-web/`:

```bash
# API Key de Anthropic (para funcionalidades de IA)
VITE_ANTHROPIC_API_KEY=tu-api-key-aqui
```

> ⚠️ **Nota**: Las API keys deben mantener el prefijo `VITE_` para ser accesibles en el cliente.

## 💻 Desarrollo

### Comandos Disponibles

```bash
# Desarrollo (hot reload en http://localhost:5173)
pnpm dev

# Build para producción
pnpm build

# Preview del build de producción
pnpm preview

# Linting
pnpm lint
pnpm lint:fix

# Type checking
pnpm type-check
```

### Desde la Raíz del Monorepo

```bash
# Solo web app
pnpm web:dev
pnpm web:build
pnpm web:preview

# Ambos packages (engine + web)
pnpm dev
```

## 🎨 Componentes Principales

### KinCalculator

Calculadora básica de fechas maya:

```tsx
import { KinCalculator } from './components/KinCalculator';

<KinCalculator />
```

**Características**:
- Conversión de fechas gregorianas a maya
- Display de Tzolk'in, Haab y Long Count
- Visualización de nahuales y tonos

### AdvancedKinCalculator

Calculadora avanzada con todos los sistemas:

```tsx
import { AdvancedKinCalculator } from './components/AdvancedKinCalculator';

<AdvancedKinCalculator />
```

**Incluye**:
- Todos los sistemas de calendario
- Lords of Night (Señores de la Noche)
- Calendar Round position
- Dreamspell (opcional)

### AIChat

Chat con IA para interpretaciones culturales:

```tsx
import { AIChat } from './components/AIChat';

<AIChat />
```

**Características**:
- Streaming de respuestas con Anthropic Claude
- Contexto cultural y académico
- Respuestas personalizadas según fecha maya

### NatalChart

Generación de carta natal maya:

```tsx
import { NatalChart } from './components/NatalChart';

<NatalChart />
```

**Genera**:
- Análisis completo de fecha de nacimiento
- Características del nahual
- Interpretaciones culturales

## 🎨 Sistema de Iconos

El proyecto incluye iconos SVG personalizados para:

### Nahuales (20 iconos)
```tsx
import { NahualImix, NahualIk, NahualAkbal } from './components/icons';

<NahualImix className="w-12 h-12" />
```

### Long Count Numbers
```tsx
import { LongCountZero, LongCountOne } from './components/icons';
```

**Disponibles**: 0-19 para sistema vigesimal

## 🗄️ Base de Datos Local

Usa IndexedDB para almacenar:
- Perfiles de usuario
- Preferencias de visualización
- Historial de cálculos

```typescript
import { openDatabase, saveUserProfile } from './lib/database';

// Abrir base de datos
const db = await openDatabase();

// Guardar perfil
await saveUserProfile(db, {
  name: 'Usuario',
  birthDate: new Date(1990, 0, 1),
  // ...
});
```

## 🤖 Integración con IA

### Cliente Anthropic

```typescript
import { createAIClient } from './lib/ai-client';

const client = createAIClient();

// Streaming de respuestas
const stream = await client.chat({
  model: 'claude-3-opus-20240229',
  messages: [{ role: 'user', content: 'Pregunta sobre calendario maya' }],
  stream: true,
});
```

### Contexto Cultural

El sistema de IA incluye:
- Prompt engineering con contexto académico
- Referencias a fuentes validadas
- Respeto por tradiciones contemporáneas
- Claridad sobre correlación GMT 584283

## 🎨 Personalización

### Temas

El proyecto soporta modo oscuro/claro con Tailwind CSS:

```tsx
// En tailwind.config.js
module.exports = {
  darkMode: 'class',
  // ...
};
```

Cambio de tema:

```tsx
const toggleTheme = () => {
  document.documentElement.classList.toggle('dark');
};
```

### Estilos

Usa Tailwind CSS con plugins:
- `tailwindcss-animate`: Animaciones predefinidas
- Radix UI: Componentes base accesibles

## 🌍 Internacionalización (i18n)

### Estado Actual
- ✅ Dependencias instaladas (`i18next`, `react-i18next`)
- ✅ Detector de idioma del navegador
- 📝 Implementación en progreso

### Idiomas Planificados
1. **Español** (principal)
2. **English**
3. **Kaqchikel** (nombres maya auténticos)

Ver documentación completa en [/docs/i18n/](../../docs/i18n/)

## 🏗️ Build y Deploy

### Build de Producción

```bash
pnpm build
```

Genera:
- Archivos optimizados en `/dist`
- Assets con hash para caching
- Chunks separados por ruta
- Source maps para debugging

### Deploy

El proyecto puede desplegarse en:
- **Vercel**: `vercel deploy`
- **Netlify**: Drag & drop de `/dist`
- **GitHub Pages**: Con GitHub Actions
- **Servidores estáticos**: nginx, Apache

### Variables de Entorno en Producción

Configura en tu plataforma:
```bash
VITE_ANTHROPIC_API_KEY=production-key
```

## 🔧 Configuración

### Vite Config

```typescript
// vite.config.ts
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': '/src',
    },
  },
});
```

### TypeScript

Configuración estricta habilitada:
- `strict: true`
- `noUncheckedIndexedAccess: true`
- `noImplicitReturns: true`

### ESLint

Reglas configuradas:
- React hooks validation
- TypeScript strict rules
- Import ordering

## 🐛 Troubleshooting

### Puerto ya en uso

Si el puerto 5173 está ocupado:
```bash
pnpm dev -- --port 3000
```

### Errores de TypeScript

Verificar tipos:
```bash
pnpm type-check
```

### Problemas con dependencias

Limpiar y reinstalar:
```bash
rm -rf node_modules
pnpm install
```

## 📊 Performance

### Optimizaciones Implementadas
- ⚡ Code splitting automático por Vite
- 🗜️ Compresión de assets
- 📦 Tree shaking de componentes no usados
- 💾 Caching de cálculos maya (engine)
- 🎨 CSS optimizado con Tailwind purge

### Lighthouse Score (Objetivo)
- Performance: 90+
- Accessibility: 100
- Best Practices: 90+
- SEO: 90+

## 🤝 Contribuir

Ver [CONTRIBUTING.md](../../CONTRIBUTING.md) en la raíz del proyecto.

## 📄 Licencia

MIT License - Ver [LICENSE](../../LICENSE)

## 🔗 Links

- [Maya Engine](../maya-engine/README.md) - Motor de cálculos
- [Documentación Completa](../../docs/technical/maya-engine-docs.md)
- [Guía Cultural](../../docs/cultural/guia-completa-calendario-maya.md)

---

**Versión**: 0.1.0 | **Licencia**: MIT | **React**: 18.2.0 | **Vite**: 5.1.4

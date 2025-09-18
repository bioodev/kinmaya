# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Kinmaya** is a planned Maya calendar application project that aims to create a modern web application for calculating Maya Kin values and providing culturally sensitive interpretations. This repository currently contains extensive documentation and planning materials for developing a sophisticated Maya calendar system.

## Project Structure

This is a **documentation and planning repository** that contains:

```
/kinmaya
├── documentacio-basica.md          # Technical development guide
├── guia-completa-calendario-maya.md # Complete Maya calendar cultural guide  
├── maya-engine-docs.md             # Mathematical algorithms documentation
├── maya-engine-plan.md             # Implementation plan for Maya engine
├── plan-base.md                    # Comprehensive technical architecture plan
└── revision-repositorios-inspiracion.md # Repository research
```

## Development Commands

**Note**: This project is currently in the planning phase. No package.json or build system has been implemented yet.

According to the documentation, the planned tech stack will include:
- Frontend: Vite + React 18 + TypeScript + BasecoatUI
- Engine: Custom Maya calculation engine (portable TypeScript)
- AI: Vercel AI SDK (OpenAI/Anthropic)
- Database: SQLite + Drizzle ORM
- Animations: GSAP + Framer Motion

Future development commands (planned):
```bash
npm run dev          # Development server
npm run build        # Production build
npm run test         # Run tests
npm run lint         # ESLint checking
npm run typecheck    # TypeScript checking
```

## Architecture Overview

The project follows a **monorepo structure with cultural sensitivity** approach:

### Core Components

1. **Maya Engine** (`/packages/maya-engine`)
   - Pure TypeScript mathematical engine for Maya calendar calculations
   - GMT correlation implementation (584,283 constant)
   - Tzolk'in (260-day sacred calendar) and Haab (365-day solar calendar) systems
   - Long Count calculations and Calendar Round implementations
   - Zero dependencies for maximum portability

2. **Web Application** (`/packages/maya-web`)
   - Vite + React + TypeScript frontend
   - AI-powered interpretations using Vercel AI SDK
   - SQLite local storage with Drizzle ORM
   - GSAP animations for immersive experience
   - BasecoatUI for modern component system

3. **Cultural Framework**
   - Distinction between traditional Maya knowledge and modern interpretations
   - Academic validation against Smithsonian and university sources
   - Respectful implementation avoiding cultural appropriation
   - Support for contemporary Maya communities

### Mathematical Foundation

The Maya Engine implements precise algorithms based on:
- **GMT Correlation**: 584,283 (academic standard)
- **Tzolk'in Calculations**: 260-day sacred calendar combining 20 nahuales × 13 tones
- **Long Count System**: Vigesimal system with tun exception (360 days)
- **Calendar Round**: 52-year cycle combining Tzolk'in and Haab

Key formula for Kin calculation:
```typescript
const kinNumber = ((daysSinceCorrelation % 260) + 260) % 260 + 1;
const nahualIndex = (daysSinceCorrelation + 19) % 20;
const tone = ((daysSinceCorrelation + 4 - 1) % 13) + 1;
```

## Cultural Considerations

**Critical**: This project prioritizes cultural sensitivity and accuracy:

- Uses academically validated GMT correlation (584,283)
- Distinguishes between traditional Maya knowledge and modern adaptations
- Avoids commercialization of sacred practices
- References legitimate academic sources (Smithsonian NMAI, Universidad de St. Andrews)
- Supports contemporary Maya communities and their rights

## Implementation Phases

### Phase 1: Foundation (Weeks 1-2)
- Setup Vite + React + TypeScript environment
- Implement core Maya Engine with GMT correlation
- Create basic UI components with BasecoatUI
- SQLite + Drizzle database setup

### Phase 2: Core Features (Weeks 3-4)
- Complete Kin calculator functionality
- GSAP animation system implementation
- Basic interpretation system

### Phase 3: AI Integration (Weeks 5-6)
- Vercel AI SDK integration
- Maya-specific AI tools and prompts
- Streaming chat interface

### Phase 4: Advanced Features (Weeks 7-8)
- Natal chart generation
- Compatibility analysis
- Performance optimization

### Phase 5: Extensions (Weeks 9-10)
- Learning modules
- Advanced AI features
- MCP server (optional)

## Key Dependencies (Planned)

**Core:**
- React 18, TypeScript, Vite
- @basecoat/ui for components
- drizzle-orm + better-sqlite3
- ai (Vercel AI SDK)
- gsap for animations

**Academic/Cultural:**
- @drewsonne/maya-dates (mathematical validation)
- Cultural consultancy with Maya communities

## Development Guidelines

1. **Cultural Sensitivity First**: Always validate cultural accuracy before implementation
2. **Academic Rigor**: Use peer-reviewed sources for Maya calendar mathematics
3. **Performance**: Target <3s First Contentful Paint, 60fps animations
4. **Accessibility**: WCAG 2.1 AA compliance
5. **Testing**: >80% coverage for maya-engine calculations
6. **Documentation**: Comprehensive API docs and cultural context

## Important Notes

- This repository contains **planning documentation only** - no code has been implemented yet
- The Maya Engine will be built from scratch using academic sources
- AI interpretations will clearly distinguish between traditional and modern perspectives  
- All cultural content will be validated against authoritative sources
- The project supports Maya communities' intellectual property rights

## Resources

- **Living Maya Time (Smithsonian)**: maya.nmai.si.edu
- **Maya Dates Library**: @drewsonne/maya-dates  
- **Academic Sources**: Universidad de St. Andrews, UNAM Centro de Estudios Mayas
- **Cultural Validation**: Academia de Lenguas Mayas de Guatemala (ALMG)

## Getting Started (Future)

When development begins:

1. Initialize monorepo structure
2. Setup maya-engine package with TypeScript
3. Implement GMT correlation algorithms
4. Create web application with Vite
5. Integrate AI SDK for interpretations
6. Add cultural validation layer

This project aims to create a technically excellent and culturally respectful Maya calendar application that serves both educational and personal development purposes while honoring the intellectual traditions of Maya communities.
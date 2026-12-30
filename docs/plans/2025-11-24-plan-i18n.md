# Plan de Internacionalización SPA/ENG/KAQ con react-i18next

> **Actualizado v0.1.0+**: Integrado con estado académicamente validado del Maya Engine

## 📋 Análisis del Estado Actual

### Estado Técnico del Proyecto (Septiembre 2024)

**✅ Maya Engine Académicamente Validado:**
- GMT Correlation 584283 (Goodman-Martínez-Thompson) implementada
- Algoritmo Fliegel-van Flandern para conversiones JDN precisas
- 46 tests unitarios con 100% pass rate
- Tests canónicos validados contra vectores históricos
- Precisión matemática: ±0 días de error

**🔧 Aplicación Web Actual:**
- Texto mezclado en inglés y español sin sistema de i18n
- Componentes principales: App.tsx, KinCalculator, AdvancedKinCalculator, AdvancedKinDisplay, NatalChart, AIChat, UserProfile, DailySync, Compatibility
- Sistema híbrido de iconos maya (SVG/emoji) ya implementado
- DateTimePicker corregido con componentes Radix UI/Shadcn
- No existe configuración de internacionalización actual

**📚 Documentación Académica Disponible:**
- README.md con validación académica documentada
- maya-engine-docs.md con algoritmos precisos
- advanced-review.md con referencias técnicas
- CHANGELOG.md con correcciones críticas documentadas

## 🎯 Objetivos Actualizados

### Objetivos Principales
1. **Configurar react-i18next** como sistema de internacionalización robusto
2. **Extraer todas las strings** hardcodeadas a archivos de traducción JSON tipados
3. **Crear estructura trilingüe**:
   - **Español (principal)**: Idioma base con terminología técnica validada
   - **English**: Traducción completa con términos académicos precisos
   - **Kaqchikel**: Nombres maya auténticos validados por ALMG
4. **Implementar selector de idioma** integrado con navegación existente
5. **Manejar fechas y números** con formato localizado
6. **Integrar terminología académica validada** (GMT 584283, Fliegel-van Flandern, etc.)

### Objetivos de Precisión Cultural
7. **Mantener precisión académica** en todas las traducciones técnicas
8. **Integrar nombres maya auténticos** respetando tradiciones contemporáneas
9. **Referenciar validación académica** en interfaces de usuario
10. **Proporcionar contexto cultural** apropiado para interpretaciones modernas

## 📦 Dependencias Necesarias

```bash
pnpm add react-i18next i18next i18next-browser-languagedetector i18next-resources-to-backend
```

## 🗂️ Estructura de Archivos Actualizada

```
src/
├── i18n/
│   ├── index.ts                    # Configuración principal de i18next
│   ├── types.ts                    # Tipos TypeScript para traducciones
│   ├── resources/
│   │   ├── es/                     # Español (idioma principal)
│   │   │   ├── common.json         # Navegación, botones, acciones comunes
│   │   │   ├── components.json     # Textos específicos de componentes
│   │   │   ├── maya-calendar.json  # Terminología académica validada
│   │   │   ├── calculations.json   # Términos técnicos del Maya Engine
│   │   │   ├── interpretations.json # IA y contenido cultural
│   │   │   └── messages.json       # Mensajes, errores, notificaciones
│   │   ├── en/                     # English
│   │   │   ├── common.json
│   │   │   ├── components.json
│   │   │   ├── maya-calendar.json
│   │   │   ├── calculations.json
│   │   │   ├── interpretations.json
│   │   │   └── messages.json
│   │   └── kaq/                    # Kaqchikel (nombres maya auténticos)
│   │       ├── nahuales.json       # 20 nahuales con nombres originales ALMG
│   │       ├── tones.json          # 13 tonos en Kaqchikel
│   │       ├── calendar.json       # Términos calendáricos maya
│   │       └── cultural-context.json # Contexto cultural y disclaimers
│   └── hooks/
│       ├── useTranslation.ts       # Hook personalizado tipado
│       ├── useMayaTerms.ts         # Hook específico para términos maya
│       ├── useAcademicTerms.ts     # Hook para terminología técnica validada
│       └── useLocaleFormat.ts      # Hook para formateo de fechas/números
```

  🔧 Implementación por Fases

  Fase 1: Configuración Base (1-2 días)

  1.1 Configuración react-i18next
  // src/i18n/index.ts
  import i18n from 'i18next';
  import { initReactI18next } from 'react-i18next';
  import LanguageDetector from 'i18next-browser-languagedetector';

  i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
      fallbackLng: 'es',
      defaultNS: 'common',
      debug: process.env.NODE_ENV === 'development',

      detection: {
        order: ['localStorage', 'navigator', 'htmlTag'],
        caches: ['localStorage'],
      },

      interpolation: {
        escapeValue: false,
      },
    });

  1.2 Archivos de traducción base
### Ejemplos de Archivos de Traducción Actualizados

#### es/common.json
```json
{
  "app": {
    "name": "Kinmaya",
    "subtitle": "Explorador del Calendario Maya Académicamente Validado",
    "version": "v{{version}} - Validación Académica GMT 584283"
  },
  "navigation": {
    "dailySync": "Sincronización Diaria",
    "calculator": "Calculadora",
    "advanced": "Avanzado",
    "natalChart": "Carta Natal",
    "compatibility": "Compatibilidad",
    "aiGuide": "Guía IA",
    "profiles": "Perfiles"
  },
  "actions": {
    "show": "Mostrar",
    "hide": "Ocultar",
    "calculate": "Calcular",
    "select": "Seleccionar",
    "save": "Guardar",
    "cancel": "Cancelar",
    "confirm": "Confirmar"
  },
  "status": {
    "academicallyValidated": "Académicamente Validado",
    "testsPass": "{{count}} Tests Aprobados",
    "precision": "Precisión: ±0 días"
  }
}
```

#### es/maya-calendar.json (Nuevo)
```json
{
  "technical": {
    "gmtCorrelation": "Correlación GMT 584283",
    "fliegelAlgorithm": "Algoritmo Fliegel-van Flandern",
    "academicValidation": "Validación Académica",
    "canonicalTests": "Tests Canónicos",
    "precision": "Precisión Matemática",
    "jdnConversion": "Conversión JDN",
    "zeroErrorMargin": "±0 días de error"
  },
  "historical": {
    "creationDate": "Fecha de Creación Maya",
    "creationDateLong": "11 de agosto de 3114 a.C. (proléptico gregoriano)",
    "endBaktun": "Fin del 13º Bak'tun",
    "endBaktunDate": "21 de diciembre de 2012",
    "longCountZero": "0.0.0.0.0 4 Ajaw 8 Kumk'u",
    "longCountEnd": "13.0.0.0.0 4 Ajaw 3 K'ank'in"
  },
  "calendars": {
    "tzolkin": {
      "name": "Tzolk'in",
      "description": "Calendario Sagrado de 260 días",
      "cycle": "260 días (13 tonos × 20 nahuales)",
      "formula": "Tono: ((días + 3) mod 13) + 1"
    },
    "haab": {
      "name": "Haab",
      "description": "Calendario Solar de 365 días",
      "cycle": "365 días (18 meses × 20 días + 5 Wayeb)",
      "formula": "Remainder: (días + 348) mod 365"
    },
    "longCount": {
      "name": "Cuenta Larga",
      "description": "Sistema vigesimal de cuenta de días",
      "base": "Base 20 con excepción tun (360 días)",
      "units": "k'in, winal, tun, k'atun, bak'tun"
    }
  }
}
```

#### es/calculations.json (Nuevo)
```json
{
  "engine": {
    "version": "Maya Engine v{{version}}",
    "status": "Académicamente Validado",
    "tests": "{{passed}}/{{total}} tests aprobados",
    "algorithms": {
      "jdn": "Conversión JDN (Fliegel-van Flandern)",
      "tzolkin": "Cálculo Tzolk'in (fórmula académica)",
      "haab": "Cálculo Haab (fórmula validada)",
      "longCount": "Cuenta Larga (sistema vigesimal)"
    }
  },
  "results": {
    "calculated": "Calculado",
    "validated": "Validado contra vectores canónicos",
    "accurate": "Precisión académica confirmada",
    "cached": "Resultado desde cache",
    "calculationTime": "Tiempo de cálculo: {{ms}}ms"
  },
  "errors": {
    "invalidDate": "Fecha inválida para cálculo maya",
    "outOfRange": "Fecha fuera del rango válido",
    "calculationFailed": "Error en cálculo del Maya Engine",
    "academicValidationFailed": "Fallo en validación académica"
  }
}
```

  1.3 Componente LanguageSelector
  // src/components/ui/language-selector.tsx
  import { Globe } from 'lucide-react';
  import { useTranslation } from 'react-i18next';
  import { DropdownMenu } from './dropdown-menu';

  export const LanguageSelector = () => {
    const { i18n } = useTranslation();

    const languages = [
      { code: 'es', name: 'Español', flag: '🇪🇸' },
      { code: 'en', name: 'English', flag: '🇺🇸' }
    ];

    return (
      <DropdownMenu>
        {/* Implementación del selector */}
      </DropdownMenu>
    );
  };

  Fase 2: Navegación y Estructura Principal (1 día)

  2.1 Refactorizar App.tsx
  - Extraer todos los textos de navegación
  - Integrar LanguageSelector en el header
  - Configurar provider de i18n

  2.2 Actualizar navigation array
  // En App.tsx
  const { t } = useTranslation();
  const navigation = [
    { id: 'sync', name: t('navigation.dailySync'), icon: Sunrise },
    { id: 'calculator', name: t('navigation.calculator'), icon: Calculator },
    // ...resto de navegación
  ];

  Fase 3: Componentes de Cálculo (2-3 días)

  3.1 KinCalculator.tsx
  // es/components.json
  {
    "kinCalculator": {
      "title": "Calculadora Kin",
      "dateLabel": "Selecciona una fecha",
      "placeholder": "Selecciona una fecha",
      "showWheel": "Mostrar Rueda",
      "hideWheel": "Ocultar Rueda",
      "results": {
        "tzolkin": "Tzolk'in (Calendario Sagrado)",
        "haab": "Haab (Calendario Solar)",
        "longCount": "Cuenta Larga",
        "wayebPeriod": "(Período Wayeb)"
      }
    }
  }

  3.2 AdvancedKinCalculator.tsx y AdvancedKinDisplay.tsx
  - Extraer títulos y labels
  - Manejar terminología maya avanzada
  - Integrar con sistema de iconos existente

  Fase 4: Integración Maya Auténtica (2-3 días)

  4.1 Nombres Kaqchikel auténticos
  // kaq/nahuales.json
  {
    "1": { "name": "Imox", "meaning": "Cocodrilo primordial" },
    "2": { "name": "Iq'", "meaning": "Viento" },
    "3": { "name": "Aq'ab'al", "meaning": "Amanecer" },
    "4": { "name": "K'an", "meaning": "Semilla" },
    "5": { "name": "Kan", "meaning": "Serpiente" },
    // ...resto de los 20 nahuales
  }

  4.2 Integración con sistema híbrido
  - Actualizar NAHUAL_EMOJI_MAPPING con traducciones
  - Integrar nombres Kaqchikel en componentes SVG
  - Mantener compatibilidad con sistema Yucateco

  4.3 Hook para nombres maya
  // src/hooks/useMayaNames.ts
  export const useMayaNames = () => {
    const { i18n } = useTranslation();

    const getNahualName = (index: number, tradition: 'kaqchikel' | 'yucateco' = 'kaqchikel') => {
      // Lógica para obtener nombres según tradición
    };

    return { getNahualName, getToneName, getHaabName };
  };

  Fase 5: Componentes Secundarios (2 días)

  5.1 NatalChart.tsx
  - Traducir interpretaciones astrológicas
  - Manejar descripciones de nahuales y tonos
  - Términos como "Guide Kin", "Challenge Kin", etc.

  5.2 UserProfile.tsx y Compatibility.tsx
  - Formularios y configuración
  - Mensajes de validación
  - Resultados de compatibilidad

  5.3 DailySync.tsx
  - Mensajes diarios
  - Sincronización con calendario
  - Textos motivacionales

  Fase 6: Chat IA y Contenido Dinámico (2-3 días)

  6.1 AIChat.tsx
  // es/components.json
  {
    "aiChat": {
      "title": "Guía Maya IA",
      "placeholder": "Pregunta sobre tu Kin o el calendario Maya...",
      "thinking": "Consultando la sabiduría maya...",
      "error": "Error al conectar con la guía. Inténtalo de nuevo.",
      "examples": [
        "¿Qué significa mi Kin?",
        "Explícame el calendario Tzolk'in",
        "¿Cómo puedo usar esta información?"
      ]
    }
  }

  6.2 Mensajes de sistema
  // es/messages.json
  {
    "errors": {
      "calculation": "Error en el cálculo maya",
      "dateInvalid": "Fecha inválida",
      "networkError": "Error de conexión"
    },
    "success": {
      "dataSaved": "Datos guardados correctamente",
      "calculationComplete": "Cálculo completado"
    }
  }

  Fase 7: Localización Avanzada (1-2 días)

  7.1 Formateo de fechas y números
  // src/hooks/useLocaleFormat.ts
  export const useLocaleFormat = () => {
    const { i18n } = useTranslation();

    const formatDate = (date: Date) => {
      return new Intl.DateTimeFormat(i18n.language === 'es' ? 'es-ES' : 'en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      }).format(date);
    };

    return { formatDate, formatNumber, formatCurrency };
  };

  7.2 Pluralizaciones y género
  - Manejar plurales en español/inglés
  - Concordancia de género en español
  - Interpolación de variables

  Fase 8: Testing y Validación (1-2 días)

  8.1 Script de validación
  // scripts/validate-translations.ts
  // Verificar que todas las claves existen en ambos idiomas
  // Detectar traducciones faltantes
  // Validar interpolaciones

  8.2 Tests de componentes
  - Verificar renderizado en ambos idiomas
  - Tests de cambio de idioma
  - Validación de fallbacks

## 🎨 Consideraciones Especiales Actualizadas

### Precisión Académica
- **Terminología Técnica**: Mantener precisión en términos como GMT 584283, Fliegel-van Flandern
- **Referencias Validadas**: Citar fuentes académicas en tooltips y documentación
- **Consistencia Matemática**: Verificar que traducciones no alteren precisión técnica
- **Tests de Validación**: Incluir tests que verifiquen precisión en diferentes idiomas

### Culturales
- **Autenticidad**: Usar nombres Kaqchikel validados por Academia de Lenguas Mayas de Guatemala (ALMG)
- **Respeto**: Distinción clara entre tradición histórica y interpretación moderna
- **Fuentes**: Referencias académicas (Smithsonian NMAI, Universidad Rafael Landívar, Universidad de St. Andrews)
- **Disclaimers**: Incluir contexto cultural apropiado sobre interpretaciones modernas vs tradicionales
- **Validación Comunitaria**: Proceso de revisión por comunidades maya contemporáneas

### Técnicas
- **Performance**: Lazy loading de traducciones por namespace
- **Bundle size**: Optimización para mantener impacto <5% en tamaño total
- **Fallbacks**: Sistema robusto español → inglés → clave original
- **Tipado**: TypeScript estricto para todas las claves de traducción
- **Validación**: Scripts automáticos para detectar traducciones faltantes
- **Cache**: Estrategia de caching inteligente para términos frecuentes

### UX/UI
- **Detección**: Automática del idioma del navegador con override manual
- **Persistencia**: Preferencia guardada en localStorage sincronizada
- **Cambio inmediato**: Sin necesidad de recargar página
- **Integración**: Seamless con tema oscuro/claro existente
- **Accesibilidad**: Soporte completo para lectores de pantalla en todos los idiomas
- **Indicadores**: Badges de validación académica visibles al usuario

## 📊 Métricas de Éxito Actualizadas

### Métricas Técnicas
- ✅ **100% de strings extraídas** a archivos de traducción tipados
- ✅ **Cambio fluido entre idiomas** sin recargar página
- ✅ **Performance sin degradación**: <5% impacto en bundle size
- ✅ **Tests de traducción**: >95% coverage con validación académica
- ✅ **Tipado completo**: 0 errores TypeScript en claves de traducción
- ✅ **Lazy loading**: Cargas optimizadas por namespace

### Métricas de Precisión Académica
- ✅ **Terminología técnica exacta** en ambos idiomas
- ✅ **Referencias académicas integradas** (GMT 584283, Fliegel-van Flandern)
- ✅ **Consistencia matemática** mantenida en traducciones
- ✅ **Tests canónicos** funcionando en todos los idiomas
- ✅ **Indicadores de validación** visibles al usuario
- ✅ **Tooltips informativos** con contexto académico

### Métricas Culturales
- ✅ **Nombres maya auténticos** validados por ALMG
- ✅ **Contexto cultural apropiado** en todas las interpretaciones
- ✅ **Disclaimers educativos** sobre tradición vs modernidad
- ✅ **Revisión comunitaria** por hablantes nativos (ideal)
- ✅ **Referencias académicas** citadas apropiadamente
- ✅ **Respeto a tradiciones** maya contemporáneas

## 🚀 Entrega Final Actualizada

Al completar este plan tendremos:

### Sistema Técnico Robusto
1. **Sistema de i18n robusto** con react-i18next y tipado TypeScript completo
2. **Interfaz completamente trilingüe** (ES/EN/KAQ) con lazy loading
3. **Precisión académica garantizada** en todas las traducciones técnicas
4. **Performance optimizada** con impacto mínimo en bundle size

### Validación Académica Integrada
5. **Terminología técnica validada** (GMT 584283, Fliegel-van Flandern, etc.)
6. **Referencias académicas integradas** en la UI con tooltips informativos
7. **Tests de precisión** funcionando en todos los idiomas
8. **Indicadores de validación** visibles para el usuario final

### Respeto Cultural Auténtico
9. **Integración cultural auténtica** con nombres Kaqchikel validados por ALMG
10. **Contexto cultural apropiado** con disclaimers educativos
11. **Base escalable** para futuros idiomas maya adicionales
12. **Respeto cultural** a las tradiciones maya contemporáneas

### Experiencia de Usuario
13. **Experiencia de usuario fluida** para cambio de idiomas sin recarga
14. **Accesibilidad completa** en todos los idiomas
15. **Integración seamless** con el sistema de tema existente
16. **Fallbacks robustos** para casos edge

## 📋 Documentación Complementaria

Este plan se complementa con:

- **[i18n-technical-terms.md]**: Glosario de términos maya técnicos validados
- **[i18n-cultural-guidelines.md]**: Guías específicas para respeto cultural
- **[i18n-testing-strategy.md]**: Estrategia de testing para traducciones
- **[maya-engine-docs.md]**: Referencia técnica de algoritmos validados
- **[advanced-review.md]**: Análisis académico de implementación

## 🔄 Implementación Gradual

La implementación se puede realizar de forma gradual, con cada fase siendo funcional independientemente, permitiendo:

- **Releases incrementales** con validación continua
- **Testing progresivo** de precisión académica
- **Feedback cultural** de comunidades maya
- **Optimización continua** de performance
- **Integración fluida** con desarrollo actual

---

**Estado del Plan**: ✅ **Actualizado v0.1.0+** | 🎯 **Académicamente Alineado** | 🌍 **Culturalmente Sensible**
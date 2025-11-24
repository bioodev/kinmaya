# Estrategia de Testing para Internacionalización Maya

> **Objetivo**: Garantizar precisión académica, respeto cultural y calidad técnica en todas las traducciones

Esta estrategia define un marco comprehensivo de testing para validar la implementación de i18n en Kinmaya, asegurando que mantengamos estándares académicos y sensibilidad cultural.

## 🎯 Objetivos de Testing

### 1. Precisión Académica
- Validar terminología técnica en todos los idiomas
- Verificar consistencia de fórmulas matemáticas
- Confirmar precisión de referencias académicas
- Asegurar integridad de vectores de prueba canónicos

### 2. Integridad Cultural
- Validar nombres maya auténticos
- Verificar contexto cultural apropiado
- Confirmar disclaimers educativos
- Asegurar respeto a tradiciones

### 3. Calidad Técnica
- Verificar completitud de traducciones
- Validar tipado TypeScript
- Confirmar performance sin degradación
- Asegurar fallbacks robustos

## 📋 Tipos de Tests

### 1. Tests de Precisión Académica

#### Test de Terminología Técnica
```typescript
// academic-terminology.test.ts
describe('Academic Terminology Validation', () => {
  const languages = ['es', 'en'];

  languages.forEach(lang => {
    describe(`${lang} academic terms`, () => {
      it('should maintain GMT correlation precision', () => {
        i18n.changeLanguage(lang);
        const gmtTerm = t('maya-calendar:technical.gmtCorrelation');

        // Debe contener "584283" en todos los idiomas
        expect(gmtTerm).toContain('584283');
        expect(gmtTerm).toContain('GMT');

        // No debe ser una clave sin traducir
        expect(gmtTerm).not.toContain('maya-calendar:technical');
      });

      it('should preserve Fliegel-van Flandern algorithm name', () => {
        i18n.changeLanguage(lang);
        const algorithm = t('maya-calendar:technical.fliegelAlgorithm');

        // Nombre del algoritmo debe mantenerse
        expect(algorithm).toContain('Fliegel-van Flandern');

        // Pero debe tener contexto localizado
        if (lang === 'es') {
          expect(algorithm).toContain('Algoritmo');
        } else {
          expect(algorithm).toContain('Algorithm');
        }
      });

      it('should maintain mathematical precision indicators', () => {
        i18n.changeLanguage(lang);
        const precision = t('maya-calendar:technical.zeroErrorMargin');

        // Debe indicar precisión exacta
        expect(precision).toContain('±0');
        expect(precision).toMatch(/días?|days?/);
      });
    });
  });
});
```

#### Test de Vectores Canónicos
```typescript
// canonical-vectors.test.ts
describe('Canonical Test Vectors i18n', () => {
  const testCases = [
    {
      date: new Date(-3113, 7, 11), // Creation date
      expected: {
        longCount: '0.0.0.0.0',
        tzolkin: { tone: 4, nahual: 'AJAW' },
        haab: { day: 8, month: 'KUMKU' }
      }
    },
    {
      date: new Date(2012, 11, 21), // End of 13th Baktun
      expected: {
        longCount: '13.0.0.0.0',
        tzolkin: { tone: 4, nahual: 'AJAW' },
        haab: { day: 3, month: 'KANKIN' }
      }
    }
  ];

  ['es', 'en'].forEach(lang => {
    describe(`Canonical vectors in ${lang}`, () => {
      beforeEach(() => {
        i18n.changeLanguage(lang);
      });

      testCases.forEach(({ date, expected }, index) => {
        it(`should calculate canonical vector ${index + 1} with correct i18n`, () => {
          const result = mayaEngine.calculateMayaDate(date);

          // Verificar precisión matemática
          expect(result.result.longCount.formatted).toBe(expected.longCount);
          expect(result.result.tzolkin.tone).toBe(expected.tzolkin.tone);
          expect(result.result.tzolkin.nahual).toBe(expected.tzolkin.nahual);

          // Verificar que las traducciones existan
          const tzolkinName = t('maya-calendar:calendars.tzolkin.name');
          const haabName = t('maya-calendar:calendars.haab.name');

          expect(tzolkinName).not.toContain(':');
          expect(haabName).not.toContain(':');

          // Verificar formato localizado
          if (lang === 'es') {
            expect(tzolkinName).toBe("Tzolk'in");
          } else {
            expect(tzolkinName).toBe("Tzolk'in");
          }
        });
      });
    });
  });
});
```

### 2. Tests de Integridad Cultural

#### Test de Nombres Maya Auténticos
```typescript
// maya-authenticity.test.ts
describe('Maya Cultural Authenticity', () => {
  const { getMayaNames } = useMayaNames();

  it('should use ALMG-validated Kaqchikel names', () => {
    i18n.changeLanguage('kaq');

    // Test específicos para nombres validados por ALMG
    const imoxName = getMayaNames().getNahualName(0, 'kaqchikel');
    expect(imoxName).toBe('Imox');

    const iqName = getMayaNames().getNahualName(1, 'kaqchikel');
    expect(iqName).toBe("Iq'");

    // Verificar que todos los 20 nahuales están presentes
    for (let i = 0; i < 20; i++) {
      const name = getMayaNames().getNahualName(i, 'kaqchikel');
      expect(name).toBeTruthy();
      expect(name).not.toContain('undefined');
      expect(name).not.toContain(':');
    }
  });

  it('should provide cultural context appropriately', () => {
    ['es', 'en'].forEach(lang => {
      i18n.changeLanguage(lang);

      const disclaimer = t('cultural-context:disclaimers.educational');

      // Debe contener elementos clave del disclaimer
      expect(disclaimer).toContain('educativ');
      expect(disclaimer).toContain('académ');

      if (lang === 'es') {
        expect(disclaimer).toContain('ajq\'ijab');
        expect(disclaimer).toContain('guías espirituales maya');
      } else {
        expect(disclaimer).toContain('ajq\'ijab');
        expect(disclaimer).toContain('Maya spiritual guides');
      }
    });
  });

  it('should respect sacred terminology', () => {
    // Verificar que términos sagrados no se traduzcan inapropiadamente
    ['es', 'en'].forEach(lang => {
      i18n.changeLanguage(lang);

      // Términos que deben mantenerse en maya
      const tzolkin = t('maya-calendar:calendars.tzolkin.name');
      const haab = t('maya-calendar:calendars.haab.name');
      const wayeb = t('maya-calendar:wayeb');

      expect(tzolkin).toBe("Tzolk'in");
      expect(haab).toBe("Haab");
      expect(wayeb).toBe("Wayeb");
    });
  });
});
```

### 3. Tests de Completitud de Traducciones

#### Test de Cobertura Completa
```typescript
// translation-completeness.test.ts
describe('Translation Completeness', () => {
  const namespaces = [
    'common',
    'components',
    'maya-calendar',
    'calculations',
    'interpretations',
    'messages'
  ];

  const languages = ['es', 'en'];

  namespaces.forEach(ns => {
    describe(`Namespace: ${ns}`, () => {
      languages.forEach(lang => {
        it(`should have complete translations for ${lang}`, async () => {
          // Cargar todas las claves del namespace
          const esKeys = await getTranslationKeys('es', ns);
          const langKeys = await getTranslationKeys(lang, ns);

          // Verificar que todas las claves existen
          esKeys.forEach(key => {
            expect(langKeys).toContain(key);
          });

          // Verificar que no hay claves no traducidas
          langKeys.forEach(key => {
            const value = i18n.t(`${ns}:${key}`, { lng: lang });
            expect(value).not.toContain(`${ns}:`);
            expect(value).not.toBe(key);
          });
        });
      });
    });
  });
});
```

#### Test de Interpolaciones
```typescript
// interpolation.test.ts
describe('Translation Interpolations', () => {
  it('should handle variable interpolations correctly', () => {
    const languages = ['es', 'en'];

    languages.forEach(lang => {
      i18n.changeLanguage(lang);

      // Test interpolación de versión
      const version = t('common:app.version', { version: '0.1.0' });
      expect(version).toContain('0.1.0');
      expect(version).toContain('GMT 584283');

      // Test interpolación de tests
      const testStatus = t('calculations:engine.tests', {
        passed: 46,
        total: 46
      });
      expect(testStatus).toContain('46');
      expect(testStatus).toContain('46');

      // Test interpolación de tiempo
      const calcTime = t('calculations:results.calculationTime', {
        ms: 0.123
      });
      expect(calcTime).toContain('0.123');
      expect(calcTime).toMatch(/ms|milliseconds/);
    });
  });

  it('should handle pluralization correctly', () => {
    ['es', 'en'].forEach(lang => {
      i18n.changeLanguage(lang);

      // Test plurales para días
      const oneDay = t('common:time.days', { count: 1 });
      const manyDays = t('common:time.days', { count: 5 });

      if (lang === 'es') {
        expect(oneDay).toContain('día');
        expect(manyDays).toContain('días');
      } else {
        expect(oneDay).toContain('day');
        expect(manyDays).toContain('days');
      }
    });
  });
});
```

### 4. Tests de Performance

#### Test de Bundle Size
```typescript
// performance.test.ts
describe('i18n Performance', () => {
  it('should not significantly impact bundle size', async () => {
    const bundleWithoutI18n = await getBundleSize({ excludeI18n: true });
    const bundleWithI18n = await getBundleSize({ excludeI18n: false });

    const increase = (bundleWithI18n - bundleWithoutI18n) / bundleWithoutI18n;

    // No debe incrementar más del 5% el bundle
    expect(increase).toBeLessThan(0.05);
  });

  it('should lazy load translations efficiently', async () => {
    // Medir tiempo de carga inicial
    const startTime = performance.now();
    await i18n.loadLanguages(['es']);
    const initialLoad = performance.now() - startTime;

    // Medir tiempo de cambio de idioma
    const switchStart = performance.now();
    await i18n.changeLanguage('en');
    const switchTime = performance.now() - switchStart;

    // Cambio de idioma debe ser rápido
    expect(switchTime).toBeLessThan(100); // menos de 100ms
    expect(initialLoad).toBeLessThan(500); // menos de 500ms
  });
});
```

### 5. Tests de Integración con Maya Engine

#### Test de Precisión en Múltiples Idiomas
```typescript
// engine-integration.test.ts
describe('Maya Engine i18n Integration', () => {
  it('should maintain calculation precision across languages', () => {
    const testDate = new Date(2024, 0, 1);
    const languages = ['es', 'en'];

    languages.forEach(lang => {
      i18n.changeLanguage(lang);

      const result = mayaEngine.calculateMayaDate(testDate);

      // La precisión matemática no debe cambiar
      expect(result.result.tzolkin.tone).toBeGreaterThan(0);
      expect(result.result.tzolkin.tone).toBeLessThanOrEqual(13);
      expect(result.result.haab.day).toBeGreaterThanOrEqual(0);
      expect(result.result.haab.day).toBeLessThanOrEqual(19);

      // Los cálculos deben ser idénticos
      const referenceResult = mayaEngine.calculateMayaDate(testDate);
      expect(result.result.tzolkin.tone).toBe(referenceResult.result.tzolkin.tone);
      expect(result.result.tzolkin.nahual).toBe(referenceResult.result.tzolkin.nahual);
    });
  });

  it('should format results correctly per language', () => {
    const testDate = new Date(2012, 11, 21); // End of 13th Baktun

    i18n.changeLanguage('es');
    const esResult = formatMayaDate(mayaEngine.calculateMayaDate(testDate));

    i18n.changeLanguage('en');
    const enResult = formatMayaDate(mayaEngine.calculateMayaDate(testDate));

    // Ambos deben contener la misma información técnica
    expect(esResult).toContain('13.0.0.0.0');
    expect(enResult).toContain('13.0.0.0.0');
    expect(esResult).toContain('4 AJAW');
    expect(enResult).toContain('4 AJAW');

    // Pero diferentes textos descriptivos
    expect(esResult).toContain('Cuenta Larga');
    expect(enResult).toContain('Long Count');
  });
});
```

## 🔧 Herramientas de Testing

### Script de Validación Automática
```typescript
// scripts/validate-translations.ts
import { validateTranslations } from './translation-validator';

const main = async () => {
  console.log('🔍 Validating translations...');

  const results = await validateTranslations({
    languages: ['es', 'en', 'kaq'],
    namespaces: ['common', 'maya-calendar', 'calculations'],
    checkInterpolations: true,
    validateCulturalTerms: true,
    checkAcademicPrecision: true
  });

  if (results.errors.length > 0) {
    console.error('❌ Translation errors found:');
    results.errors.forEach(error => console.error(`  - ${error}`));
    process.exit(1);
  }

  if (results.warnings.length > 0) {
    console.warn('⚠️  Translation warnings:');
    results.warnings.forEach(warning => console.warn(`  - ${warning}`));
  }

  console.log('✅ All translations validated successfully!');
  console.log(`📊 Coverage: ${results.coverage}%`);
};
```

### Configuración CI/CD
```yaml
# .github/workflows/i18n-validation.yml
name: i18n Validation

on: [push, pull_request]

jobs:
  validate-translations:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'

      - name: Install dependencies
        run: pnpm install

      - name: Validate translations
        run: pnpm run validate:i18n

      - name: Test translation completeness
        run: pnpm run test:i18n:completeness

      - name: Test academic precision
        run: pnpm run test:i18n:academic

      - name: Test cultural integrity
        run: pnpm run test:i18n:cultural
```

## 📊 Métricas de Calidad

### KPIs de Testing
- **Cobertura de Traducciones**: >95% de claves traducidas
- **Precisión Académica**: 100% de términos técnicos validados
- **Integridad Cultural**: 100% de nombres maya verificados
- **Performance**: <5% impacto en bundle size
- **Tiempo de Carga**: <500ms carga inicial, <100ms cambio idioma

### Reportes Automáticos
```typescript
// Reporte semanal de calidad i18n
const generateI18nQualityReport = () => ({
  translationCompleteness: calculateCompleteness(),
  academicTermsValidated: validateAcademicTerms(),
  culturalIntegrity: validateCulturalTerms(),
  performanceMetrics: measurePerformance(),
  missingTranslations: findMissingKeys(),
  recommendations: generateRecommendations()
});
```

## 🚀 Implementación Gradual

### Fase 1: Testing Básico
- Tests de completitud de traducciones
- Validación de claves básicas
- Performance baseline

### Fase 2: Precisión Académica
- Tests de terminología técnica
- Validación de vectores canónicos
- Verificación de fórmulas

### Fase 3: Integridad Cultural
- Tests de nombres maya auténticos
- Validación de contexto cultural
- Verificación de disclaimers

### Fase 4: Testing Avanzado
- Tests de integración completa
- Validación de performance
- Tests de regresión

### Fase 5: Monitoreo Continuo
- CI/CD automation
- Reportes automáticos
- Alertas de calidad

---

**Herramientas Recomendadas**:
- **Jest** + **React Testing Library** para tests de componentes
- **i18next-parser** para extracción automática de claves
- **Bundle Analyzer** para métricas de performance
- **ESLint i18n rules** para validación en tiempo de desarrollo

**Estado**: 🧪 **Framework de Testing Completo** | ✅ **Validación Académica** | 🌍 **Integridad Cultural**
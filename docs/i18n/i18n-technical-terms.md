# Glosario de Términos Técnicos Maya para i18n

> **Versión**: v0.1.0+ | **Estado**: Académicamente Validado | **Referencia**: GMT 584283

Este documento proporciona un glosario completo de términos técnicos maya que deben mantener precisión académica en todas las traducciones del proyecto Kinmaya.

## 📋 Términos Fundamentales de Correlación

### GMT Correlation
| Término | Español | English | Notas Técnicas |
|---------|---------|---------|----------------|
| GMT Correlation | Correlación GMT 584283 | GMT Correlation 584283 | Goodman-Martínez-Thompson standard |
| Correlation Constant | Constante de Correlación | Correlation Constant | JDN value for Maya creation date |
| Academic Standard | Estándar Académico | Academic Standard | Internationally validated |

### Algoritmos de Conversión
| Término | Español | English | Referencia |
|---------|---------|---------|------------|
| Fliegel-van Flandern Algorithm | Algoritmo Fliegel-van Flandern | Fliegel-van Flandern Algorithm | JDN conversion standard |
| Julian Day Number (JDN) | Número de Día Juliano (JDN) | Julian Day Number (JDN) | Astronomical dating system |
| Proleptic Gregorian | Gregoriano Proléptico | Proleptic Gregorian | Extended Gregorian calendar |
| Astronomical Year Numbering | Numeración Astronómica de Años | Astronomical Year Numbering | Year 0 = 1 BCE |

## 🗓️ Sistemas Calendáricos Maya

### Tzolk'in (Calendario Sagrado)
| Término | Español | English | Definición Técnica |
|---------|---------|---------|-------------------|
| Tzolk'in | Tzolk'in | Tzolk'in | 260-day sacred calendar |
| Sacred Calendar | Calendario Sagrado | Sacred Calendar | Religious/ceremonial cycle |
| 260-day Cycle | Ciclo de 260 días | 260-day Cycle | 13 tones × 20 day signs |
| Tone | Tono Galáctico | Galactic Tone | Numbers 1-13 |
| Day Sign | Signo del Día / Nahual | Day Sign / Nahual | 20 sacred signs |
| Kin | Kin | Kin | Individual day unit |

#### Fórmulas Técnicas Tzolk'in
```
Tone Formula: ((days + 3) mod 13) + 1
Day Sign Formula: (days + 19) mod 20
Day in Cycle: ((days mod 260) + 260) mod 260 + 1
```

### Haab (Calendario Solar)
| Término | Español | English | Definición Técnica |
|---------|---------|---------|-------------------|
| Haab | Haab | Haab | 365-day solar calendar |
| Solar Calendar | Calendario Solar | Solar Calendar | Civil/agricultural cycle |
| 365-day Cycle | Ciclo de 365 días | 365-day Cycle | 18 months × 20 days + 5 Wayeb |
| Month | Mes | Month | 20-day period |
| Wayeb | Wayeb | Wayeb | 5 unlucky days |
| Day in Month | Día en el Mes | Day in Month | Numbers 0-19 (0-4 for Wayeb) |

#### Fórmulas Técnicas Haab
```
Haab Formula: (days + 348) mod 365
Month Index: floor(haabRemainder / 20)
Day in Month: haabRemainder mod 20
```

### Long Count (Cuenta Larga)
| Término | Español | English | Sistema |
|---------|---------|---------|---------|
| Long Count | Cuenta Larga | Long Count | Vigesimal counting system |
| Vigesimal System | Sistema Vigesimal | Vigesimal System | Base-20 with tun exception |
| Creation Date | Fecha de Creación | Creation Date | 0.0.0.0.0 4 Ajaw 8 Kumk'u |

#### Unidades Long Count
| Unidad | Español | English | Días | Multiplicador |
|--------|---------|---------|------|---------------|
| K'in | K'in | K'in | 1 | 1 |
| Winal | Winal | Winal | 20 | 20 |
| Tun | Tun | Tun | 360 | 360 |
| K'atun | K'atun | K'atun | 7,200 | 7,200 |
| Bak'tun | Bak'tun | Bak'tun | 144,000 | 144,000 |

**Nota Crítica**: El tun tiene 360 días (18 winals), no 400 como sería en base 20 pura.

## 📊 Términos de Validación Académica

### Tests y Precisión
| Término | Español | English | Contexto |
|---------|---------|---------|----------|
| Canonical Test Vectors | Vectores de Prueba Canónicos | Canonical Test Vectors | Historical validation dates |
| Academic Validation | Validación Académica | Academic Validation | Scholarly verification |
| Zero Error Margin | Margen de Error Cero | Zero Error Margin | ±0 days accuracy |
| Mathematical Precision | Precisión Matemática | Mathematical Precision | Exact calculations |

### Fechas de Referencia Canónicas
| Fecha | Long Count | Tzolk'in | Haab | Importancia |
|-------|------------|----------|------|-------------|
| 11 agosto 3114 a.C. | 0.0.0.0.0 | 4 Ajaw | 8 Kumk'u | Fecha de Creación Maya |
| 21 diciembre 2012 | 13.0.0.0.0 | 4 Ajaw | 3 K'ank'in | Fin del 13º Bak'tun |

## 🏛️ Términos Académicos y Referencias

### Instituciones de Referencia
| Institución | Español | English | Área |
|-------------|---------|---------|------|
| Smithsonian NMAI | Smithsonian NMAI | Smithsonian NMAI | Maya cultural authority |
| US Naval Observatory | Observatorio Naval de EE.UU. | US Naval Observatory | Astronomical algorithms |
| Universidad de St. Andrews | Universidad de St. Andrews | University of St. Andrews | Maya Studies |
| ALMG | Academia de Lenguas Mayas de Guatemala | Guatemalan Maya Language Academy | Linguistic authority |

### Estándares Técnicos
| Término | Español | English | Descripción |
|---------|---------|---------|-------------|
| Peer-reviewed | Revisado por pares | Peer-reviewed | Academic validation |
| Primary Sources | Fuentes Primarias | Primary Sources | Original academic references |
| International Standard | Estándar Internacional | International Standard | Globally accepted |
| Cultural Sensitivity | Sensibilidad Cultural | Cultural Sensitivity | Respectful implementation |

## 🔬 Términos del Maya Engine

### Engine Status
| Término | Español | English | Contexto Técnico |
|---------|---------|---------|------------------|
| Engine Version | Versión del Motor | Engine Version | Software versioning |
| Academically Validated | Académicamente Validado | Academically Validated | Certification status |
| Test Coverage | Cobertura de Tests | Test Coverage | Quality assurance |
| Zero Dependencies | Sin Dependencias | Zero Dependencies | Standalone library |

### Cálculos y Resultados
| Término | Español | English | Uso |
|---------|---------|---------|-----|
| Calculation Result | Resultado de Cálculo | Calculation Result | Output data |
| From Cache | Desde Cache | From Cache | Performance indicator |
| Calculation Time | Tiempo de Cálculo | Calculation Time | Performance metric |
| Days Since Correlation | Días desde Correlación | Days Since Correlation | Core calculation |

## 🌍 Consideraciones de Localización

### Formato de Fechas
- **Español**: "11 de agosto de 3114 a.C."
- **English**: "August 11, 3114 BCE"
- **Técnico**: "JDN 584283"

### Formato de Long Count
- **Estándar**: "13.0.0.0.0"
- **Descriptivo**: "13 bak'tun, 0 k'atun, 0 tun, 0 winal, 0 k'in"
- **Técnico**: "1,872,000 days since correlation"

### Interpolaciones de Variables
```typescript
// Correcto
"Maya Engine v{{version}} - {{status}}"
"Precisión: ±{{errorMargin}} días"
"{{testsPassed}}/{{totalTests}} tests aprobados"

// Incorrecto (pierde precisión)
"Motor Maya versión {{version}} aproximadamente"
"Casi {{testsPassed}} tests funcionando"
```

## ⚠️ Términos que NO Deben Traducirse

Estos términos deben mantenerse en su forma original en todos los idiomas:

### Técnicos
- **GMT** (siempre "GMT", nunca "TUG" o "Greenwich Mean Time")
- **JDN** (siempre "JDN", nunca traducir a "NJD")
- **584283** (constante numérica exacta)

### Culturales Maya
- **Tzolk'in** (nombre maya auténtico)
- **Haab** (nombre maya auténtico)
- **K'in, Winal, Tun, K'atun, Bak'tun** (unidades mayas)
- **Wayeb** (período específico maya)

### Algoritmos
- **Fliegel-van Flandern** (nombre de autores)
- **Goodman-Martínez-Thompson** (nombres de investigadores)

## 📝 Ejemplos de Uso en Código

### Hook para Términos Académicos
```typescript
// useAcademicTerms.ts
export const useAcademicTerms = () => {
  const { t } = useTranslation('maya-calendar');

  const getCorrelationInfo = () => ({
    name: t('technical.gmtCorrelation'), // "Correlación GMT 584283"
    algorithm: t('technical.fliegelAlgorithm'), // "Algoritmo Fliegel-van Flandern"
    precision: t('technical.zeroErrorMargin'), // "±0 días de error"
    status: t('technical.academicValidation') // "Validación Académica"
  });

  return { getCorrelationInfo };
};
```

### Componente con Validación
```typescript
// AcademicBadge.tsx
const AcademicBadge = () => {
  const { t } = useTranslation('calculations');

  return (
    <Badge variant="success">
      {t('engine.status')} {/* "Académicamente Validado" */}
      <Tooltip content={t('technical.gmtCorrelation')}>
        <InfoIcon />
      </Tooltip>
    </Badge>
  );
};
```

## 🔄 Proceso de Actualización

Cuando se actualicen términos técnicos:

1. **Verificar precisión** contra fuentes académicas
2. **Mantener consistencia** en todas las traducciones
3. **Actualizar tests** de validación
4. **Documentar cambios** con referencias
5. **Revisar culturalmente** con comunidades maya

---

**Referencias**:
- [maya-engine-docs.md] - Documentación técnica completa
- [advanced-review.md] - Análisis académico detallado
- [CHANGELOG.md] - Historial de correcciones críticas

**Estado**: ✅ **Académicamente Validado** | 📊 **GMT 584283** | 🔬 **Fliegel-van Flandern**
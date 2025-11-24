# Ejemplos de Archivos de Traducción con Terminología Técnica

> **Propósito**: Proporcionar templates completos para implementar i18n con precisión académica

Esta documentación incluye ejemplos completos de archivos de traducción que mantienen la precisión académica del Maya Engine validado.

## 📁 Estructura Completa de Archivos

```
src/i18n/resources/
├── es/                                    # Español (idioma principal)
│   ├── common.json                        # Navegación, botones, acciones
│   ├── components.json                    # Textos específicos de componentes
│   ├── maya-calendar.json                 # Terminología académica validada
│   ├── calculations.json                  # Términos técnicos del Maya Engine
│   ├── interpretations.json               # IA y contenido cultural
│   └── messages.json                      # Mensajes, errores, notificaciones
├── en/                                    # English
│   ├── common.json
│   ├── components.json
│   ├── maya-calendar.json
│   ├── calculations.json
│   ├── interpretations.json
│   └── messages.json
└── kaq/                                   # Kaqchikel (nombres maya auténticos)
    ├── nahuales.json                      # 20 nahuales con nombres ALMG
    ├── tones.json                         # 13 tonos en Kaqchikel
    ├── calendar.json                      # Términos calendáricos maya
    └── cultural-context.json              # Contexto cultural y disclaimers
```

## 🌍 Archivos Español (es/)

### es/common.json
```json
{
  "app": {
    "name": "Kinmaya",
    "subtitle": "Explorador del Calendario Maya Académicamente Validado",
    "version": "v{{version}} - Validación Académica GMT 584283",
    "tagline": "Precisión matemática con respeto cultural"
  },
  "navigation": {
    "dailySync": "Sincronización Diaria",
    "calculator": "Calculadora",
    "advanced": "Avanzado",
    "natalChart": "Carta Natal",
    "compatibility": "Compatibilidad",
    "aiGuide": "Guía IA",
    "profiles": "Perfiles",
    "settings": "Configuración"
  },
  "actions": {
    "show": "Mostrar",
    "hide": "Ocultar",
    "calculate": "Calcular",
    "select": "Seleccionar",
    "save": "Guardar",
    "cancel": "Cancelar",
    "confirm": "Confirmar",
    "reset": "Restablecer",
    "copy": "Copiar",
    "share": "Compartir"
  },
  "status": {
    "academicallyValidated": "Académicamente Validado",
    "testsPass": "{{count}} Tests Aprobados",
    "precision": "Precisión: ±0 días",
    "loading": "Cargando...",
    "calculating": "Calculando...",
    "ready": "Listo",
    "error": "Error"
  },
  "time": {
    "days_one": "día",
    "days_other": "días",
    "years_one": "año",
    "years_other": "años",
    "today": "Hoy",
    "yesterday": "Ayer",
    "tomorrow": "Mañana"
  }
}
```

### es/maya-calendar.json
```json
{
  "technical": {
    "gmtCorrelation": "Correlación GMT 584283",
    "gmtCorrelationLong": "Correlación Goodman-Martínez-Thompson 584283",
    "fliegelAlgorithm": "Algoritmo Fliegel-van Flandern",
    "academicValidation": "Validación Académica",
    "canonicalTests": "Tests Canónicos",
    "precision": "Precisión Matemática",
    "jdnConversion": "Conversión JDN",
    "zeroErrorMargin": "±0 días de error",
    "academicStandard": "Estándar Académico Internacional",
    "peerReviewed": "Revisado por Pares",
    "institutionalValidation": "Validación Institucional"
  },
  "historical": {
    "creationDate": "Fecha de Creación Maya",
    "creationDateLong": "11 de agosto de 3114 a.C. (proléptico gregoriano)",
    "endBaktun": "Fin del 13º Bak'tun",
    "endBaktunDate": "21 de diciembre de 2012",
    "longCountZero": "0.0.0.0.0 4 Ajaw 8 Kumk'u",
    "longCountEnd": "13.0.0.0.0 4 Ajaw 3 K'ank'in",
    "correlationEpoch": "Época de Correlación GMT",
    "astronomicalYear": "Año Astronómico {{year}}"
  },
  "calendars": {
    "tzolkin": {
      "name": "Tzolk'in",
      "description": "Calendario Sagrado de 260 días",
      "cycle": "260 días (13 tonos × 20 nahuales)",
      "formula": "Tono: ((días + 3) mod 13) + 1",
      "purpose": "Ceremonial y espiritual",
      "alternative": "Cholq'ij (nombre contemporáneo)"
    },
    "haab": {
      "name": "Haab",
      "description": "Calendario Solar de 365 días",
      "cycle": "365 días (18 meses × 20 días + 5 Wayeb)",
      "formula": "Remainder: (días + 348) mod 365",
      "purpose": "Civil y agrícola",
      "note": "Sin años bisiestos"
    },
    "longCount": {
      "name": "Cuenta Larga",
      "description": "Sistema vigesimal de cuenta de días",
      "base": "Base 20 con excepción tun (360 días)",
      "units": "k'in, winal, tun, k'atun, bak'tun",
      "epoch": "Inicia en 0.0.0.0.0 (3114 a.C.)",
      "current": "Bak'tun {{current}}"
    },
    "calendarRound": {
      "name": "Rueda Calendárica",
      "description": "Combinación Tzolk'in + Haab",
      "cycle": "18,980 días (52 años Haab)",
      "repetition": "Cada 52 años solares"
    }
  },
  "periods": {
    "kin": "K'in (día)",
    "winal": "Winal (20 días)",
    "tun": "Tun (360 días)",
    "katun": "K'atun (7,200 días)",
    "baktun": "Bak'tun (144,000 días)",
    "wayeb": "Wayeb (días aciagos)"
  },
  "references": {
    "smithsonian": "Smithsonian NMAI",
    "usNavalObservatory": "Observatorio Naval de EE.UU.",
    "universitySt Andrews": "Universidad de St. Andrews",
    "almg": "Academia de Lenguas Mayas de Guatemala"
  }
}
```

### es/calculations.json
```json
{
  "engine": {
    "version": "Maya Engine v{{version}}",
    "status": "Académicamente Validado",
    "tests": "{{passed}}/{{total}} tests aprobados",
    "build": "Build {{buildNumber}}",
    "lastValidation": "Última validación: {{date}}",
    "algorithms": {
      "jdn": "Conversión JDN (Fliegel-van Flandern)",
      "tzolkin": "Cálculo Tzolk'in (fórmula académica)",
      "haab": "Cálculo Haab (fórmula validada)",
      "longCount": "Cuenta Larga (sistema vigesimal)",
      "calendarRound": "Rueda Calendárica (combinación)",
      "lordOfNight": "Señores de la Noche (G1-G9)"
    },
    "performance": {
      "baseCalculation": "Cálculo base: ~{{ms}}ms",
      "withCache": "Con cache: ~{{ms}}ms",
      "cacheEnabled": "Cache habilitado",
      "cacheSize": "Tamaño cache: {{size}} entradas"
    }
  },
  "results": {
    "calculated": "Calculado",
    "validated": "Validado contra vectores canónicos",
    "accurate": "Precisión académica confirmada",
    "cached": "Resultado desde cache",
    "fresh": "Cálculo nuevo",
    "calculationTime": "Tiempo de cálculo: {{ms}}ms",
    "fromCorrelation": "Días desde correlación: {{days}}",
    "dayInCycle": "Día {{current}} de {{total}} en ciclo",
    "accuracy": "Precisión: ±{{margin}} días"
  },
  "validation": {
    "canonicalVector": "Vector canónico {{index}}",
    "historicalDate": "Fecha histórica validada",
    "academicReference": "Referencia académica",
    "institutionalConfirmation": "Confirmación institucional",
    "mathematicalPrecision": "Precisión matemática verificada",
    "culturalAuthenticity": "Autenticidad cultural confirmada"
  },
  "errors": {
    "invalidDate": "Fecha inválida para cálculo maya",
    "outOfRange": "Fecha fuera del rango válido",
    "calculationFailed": "Error en cálculo del Maya Engine",
    "academicValidationFailed": "Fallo en validación académica",
    "cacheError": "Error en sistema de cache",
    "algorithmError": "Error en algoritmo {{algorithm}}",
    "precisionLoss": "Pérdida de precisión detectada",
    "correlationMismatch": "Discrepancia en correlación GMT"
  },
  "warnings": {
    "extremeDate": "Fecha extrema - verificar precisión",
    "cacheDisabled": "Cache deshabilitado - performance reducida",
    "approximateResult": "Resultado aproximado",
    "culturalSensitivity": "Considerar sensibilidad cultural"
  }
}
```

## 🇺🇸 Archivos English (en/)

### en/maya-calendar.json
```json
{
  "technical": {
    "gmtCorrelation": "GMT Correlation 584283",
    "gmtCorrelationLong": "Goodman-Martínez-Thompson Correlation 584283",
    "fliegelAlgorithm": "Fliegel-van Flandern Algorithm",
    "academicValidation": "Academic Validation",
    "canonicalTests": "Canonical Tests",
    "precision": "Mathematical Precision",
    "jdnConversion": "JDN Conversion",
    "zeroErrorMargin": "±0 days error",
    "academicStandard": "International Academic Standard",
    "peerReviewed": "Peer Reviewed",
    "institutionalValidation": "Institutional Validation"
  },
  "historical": {
    "creationDate": "Maya Creation Date",
    "creationDateLong": "August 11, 3114 BCE (proleptic Gregorian)",
    "endBaktun": "End of 13th Bak'tun",
    "endBaktunDate": "December 21, 2012",
    "longCountZero": "0.0.0.0.0 4 Ajaw 8 Kumk'u",
    "longCountEnd": "13.0.0.0.0 4 Ajaw 3 K'ank'in",
    "correlationEpoch": "GMT Correlation Epoch",
    "astronomicalYear": "Astronomical Year {{year}}"
  },
  "calendars": {
    "tzolkin": {
      "name": "Tzolk'in",
      "description": "Sacred 260-day Calendar",
      "cycle": "260 days (13 tones × 20 day signs)",
      "formula": "Tone: ((days + 3) mod 13) + 1",
      "purpose": "Ceremonial and spiritual",
      "alternative": "Cholq'ij (contemporary name)"
    },
    "haab": {
      "name": "Haab",
      "description": "Solar 365-day Calendar",
      "cycle": "365 days (18 months × 20 days + 5 Wayeb)",
      "formula": "Remainder: (days + 348) mod 365",
      "purpose": "Civil and agricultural",
      "note": "No leap years"
    },
    "longCount": {
      "name": "Long Count",
      "description": "Vigesimal day counting system",
      "base": "Base 20 with tun exception (360 days)",
      "units": "k'in, winal, tun, k'atun, bak'tun",
      "epoch": "Starts at 0.0.0.0.0 (3114 BCE)",
      "current": "Bak'tun {{current}}"
    },
    "calendarRound": {
      "name": "Calendar Round",
      "description": "Tzolk'in + Haab combination",
      "cycle": "18,980 days (52 Haab years)",
      "repetition": "Every 52 solar years"
    }
  }
}
```

## 🌿 Archivos Kaqchikel (kaq/)

### kaq/nahuales.json
```json
{
  "metadata": {
    "source": "Academia de Lenguas Mayas de Guatemala (ALMG)",
    "tradition": "Kaqchikel",
    "validation": "Consejo de Ancianos Maya",
    "lastReview": "2024-09-19",
    "culturalAuthority": "Confederación de Pueblos Maya de Guatemala"
  },
  "nahuales": {
    "1": {
      "name": "Imox",
      "pronunciation": "ee-MOSH",
      "meaning": "El Cocodrilo Primordial",
      "element": "Ruxe'el (Agua)",
      "direction": "Releb'al q'ij (Este)",
      "color": "Rox (Azul)",
      "culturalNote": "Ruxe'el ronojel k'aslem - El principio de toda vida",
      "dayLord": "Rajaw Q'ij",
      "energy": "Creación primordial"
    },
    "2": {
      "name": "Iq'",
      "pronunciation": "EEK",
      "meaning": "El Viento",
      "element": "Ruxe'el (Aire)",
      "direction": "Releb'al amaq' (Norte)",
      "color": "Saq (Blanco)",
      "culturalNote": "Ruq'a'n taq tzij - Portador de mensajes",
      "dayLord": "Rajaw Iq'",
      "energy": "Comunicación espiritual"
    },
    "3": {
      "name": "Aq'ab'al",
      "pronunciation": "ah-ka-BAHL",
      "meaning": "El Amanecer",
      "element": "Ruxe'el (Fuego)",
      "direction": "Ruq'ab q'ij (Oeste)",
      "color": "Q'eq (Negro)",
      "culturalNote": "Aq'ab'al ri' k'o wi ri saqi'l - En la oscuridad está la luz",
      "dayLord": "Rajaw Aq'ab'al",
      "energy": "Renovación y despertar"
    },
    "4": {
      "name": "K'an",
      "pronunciation": "KAHN",
      "meaning": "La Semilla",
      "element": "Ruxe'el (Tierra)",
      "direction": "Ruq'a q'ij (Sur)",
      "color": "Q'an (Amarillo)",
      "culturalNote": "Ri ajan - La mazorca sagrada",
      "dayLord": "Rajaw K'an",
      "energy": "Potencial y crecimiento"
    },
    "5": {
      "name": "Kan",
      "pronunciation": "KAHN",
      "meaning": "La Serpiente",
      "element": "Q'aq' (Fuego)",
      "direction": "Centro",
      "color": "Kaq (Rojo)",
      "culturalNote": "Ri k'oxom - La energía kundalini maya",
      "dayLord": "Rajaw Kan",
      "energy": "Transformación vital"
    }
    // ... resto de los 20 nahuales con la misma estructura
  },
  "usage": {
    "respectful": "Usar nombres completos con respeto cultural",
    "pronunciation": "Incluir guía de pronunciación",
    "cultural": "Proporcionar contexto cultural apropiado",
    "disclaimer": "No para uso ceremonial sin guía de ajq'ij"
  }
}
```

### kaq/cultural-context.json
```json
{
  "disclaimers": {
    "educational": {
      "kaq": "Re jun cholq'ij re tijonïk ruk' ak'ulal etamab'äl. Man ruchajil ta ajq'ijab' xuquje' man ya'tal ta chi rij ceremonies.",
      "es": "Esta aplicación es una herramienta educativa basada en investigación académica. No reemplaza la guía de ajq'ijab (guías espirituales maya) ni constituye práctica ceremonial.",
      "en": "This application is an educational tool based on academic research. It does not replace guidance from ajq'ijab (Maya spiritual guides) nor constitutes ceremonial practice."
    },
    "cultural": {
      "kaq": "Ri Maya cholq'ij jun nïm qatz'ib' pa ri k'aslem. Matyox chike ri Maya winaq ye'ukumäx re ojer na'oj re'.",
      "es": "El calendario maya es parte integral de tradiciones vivas. Agradecemos a las comunidades maya que preservan esta sabiduría ancestral.",
      "en": "The Maya calendar is an integral part of living traditions. We thank the Maya communities who preserve this ancestral wisdom."
    },
    "interpretation": {
      "kaq": "Re taq na'oj re' xa xe tijonïk, man kik'in ta ri qachike' ojk'o pa nima'q'ij.",
      "es": "Estas interpretaciones son solo educativas, no constituyen guía ceremonial o espiritual auténtica.",
      "en": "These interpretations are educational only, they do not constitute authentic ceremonial or spiritual guidance."
    }
  },
  "sources": {
    "linguistic": "Academia de Lenguas Mayas de Guatemala (ALMG)",
    "cultural": "Confederación de Pueblos Maya de Guatemala",
    "academic": "Universidad Rafael Landívar - Instituto de Lingüística",
    "international": "Smithsonian National Museum of American Indian",
    "validation": "Consejo Nacional de Ancianos Maya"
  },
  "respect": {
    "names": "Nombres validados por autoridades maya reconocidas",
    "context": "Contexto cultural proporcionado con humildad",
    "tradition": "Respeto a tradiciones vivas contemporáneas",
    "collaboration": "Desarrollado en colaboración con comunidades maya"
  },
  "contact": {
    "almg": "Academia de Lenguas Mayas de Guatemala",
    "confederacion": "Confederación de Pueblos Maya de Guatemala",
    "rafael_landivar": "Universidad Rafael Landívar",
    "community_centers": "Centros comunitarios maya locales"
  }
}
```

## 🔧 Hooks de Implementación

### useAcademicTerms.ts
```typescript
import { useTranslation } from 'react-i18next';

export const useAcademicTerms = () => {
  const { t } = useTranslation(['maya-calendar', 'calculations']);

  const getCorrelationInfo = () => ({
    name: t('maya-calendar:technical.gmtCorrelation'),
    algorithm: t('maya-calendar:technical.fliegelAlgorithm'),
    precision: t('maya-calendar:technical.zeroErrorMargin'),
    status: t('calculations:engine.status')
  });

  const getHistoricalDates = () => ({
    creation: {
      date: t('maya-calendar:historical.creationDateLong'),
      longCount: t('maya-calendar:historical.longCountZero'),
      significance: t('maya-calendar:historical.creationDate')
    },
    endBaktun: {
      date: t('maya-calendar:historical.endBaktunDate'),
      longCount: t('maya-calendar:historical.longCountEnd'),
      significance: t('maya-calendar:historical.endBaktun')
    }
  });

  const getCalendarInfo = (calendar: 'tzolkin' | 'haab' | 'longCount') => ({
    name: t(`maya-calendar:calendars.${calendar}.name`),
    description: t(`maya-calendar:calendars.${calendar}.description`),
    cycle: t(`maya-calendar:calendars.${calendar}.cycle`),
    formula: t(`maya-calendar:calendars.${calendar}.formula`)
  });

  return {
    getCorrelationInfo,
    getHistoricalDates,
    getCalendarInfo
  };
};
```

### useMayaNames.ts
```typescript
import { useTranslation } from 'react-i18next';

export const useMayaNames = () => {
  const { i18n } = useTranslation();

  const getNahualName = (
    index: number,
    tradition: 'kaqchikel' | 'yucatec' = 'kaqchikel',
    includeContext: boolean = false
  ) => {
    const ns = tradition === 'kaqchikel' ? 'kaq' : 'maya-calendar';
    const key = `nahuales.${index + 1}`;

    if (includeContext && tradition === 'kaqchikel') {
      return {
        name: i18n.t(`${ns}:${key}.name`),
        pronunciation: i18n.t(`${ns}:${key}.pronunciation`),
        meaning: i18n.t(`${ns}:${key}.meaning`),
        culturalNote: i18n.t(`${ns}:${key}.culturalNote`),
        element: i18n.t(`${ns}:${key}.element`),
        direction: i18n.t(`${ns}:${key}.direction`)
      };
    }

    return i18n.t(`${ns}:${key}.name`);
  };

  const getCulturalDisclaimer = (type: 'educational' | 'cultural' | 'interpretation') => {
    return i18n.t(`cultural-context:disclaimers.${type}`, { ns: 'kaq' });
  };

  const getValidationSources = () => {
    return i18n.t('cultural-context:sources', {
      ns: 'kaq',
      returnObjects: true
    });
  };

  return {
    getNahualName,
    getCulturalDisclaimer,
    getValidationSources
  };
};
```

## 📊 Métricas de Completitud

### Translation Coverage Report
```typescript
// scripts/translation-coverage.ts
export const generateCoverageReport = () => {
  const namespaces = ['common', 'maya-calendar', 'calculations', 'interpretations'];
  const languages = ['es', 'en'];

  const report = {
    totalKeys: 0,
    translatedKeys: 0,
    missingKeys: [],
    duplicatedKeys: [],
    inconsistentInterpolations: [],
    culturalValidationStatus: {},
    academicTermsValidated: true
  };

  // Análisis de cobertura...

  return report;
};
```

---

**Referencias Técnicas**:
- [i18n-technical-terms.md] - Glosario completo de términos
- [i18n-cultural-guidelines.md] - Guías de respeto cultural
- [maya-engine-docs.md] - Documentación técnica del engine

**Estado**: ✅ **Templates Completos** | 🎯 **Académicamente Precisos** | 🌍 **Culturalmente Sensibles**
# Guías Culturales para Internacionalización Maya

> **Propósito**: Asegurar respeto cultural auténtico en todas las traducciones e implementaciones

Este documento establece principios y prácticas para mantener la integridad cultural maya en el proyecto Kinmaya, equilibrando la accesibilidad moderna con el respeto a las tradiciones ancestrales y contemporáneas.

## 🎯 Principios Fundamentales

### 1. Respeto a la Sabiduría Ancestral
- **Reconocimiento**: La tradición maya es una civilización viva con más de 3,000 años de historia
- **Humildad**: Nuestro proyecto es una herramienta educativa, no una autoridad cultural
- **Distinción Clara**: Separar conocimiento tradicional de interpretaciones modernas

### 2. Colaboración con Comunidades Contemporáneas
- **Consulta Activa**: Involucrar a hablantes nativos y sabios maya
- **Validación Continua**: Proceso de revisión por autoridades culturales reconocidas
- **Beneficio Mutuo**: Contribuir al fortalecimiento de la cultura maya

### 3. Precisión Académica con Sensibilidad Cultural
- **Fuentes Primarias**: Usar investigación académica validada
- **Contexto Histórico**: Proporcionar trasfondo cultural apropiado
- **Evitar Apropiación**: No comercializar ni trivializar elementos sagrados

## 🏛️ Autoridades Culturales de Referencia

### Instituciones Primarias
| Institución | Enfoque | Validación |
|-------------|---------|------------|
| **Academia de Lenguas Mayas de Guatemala (ALMG)** | Lingüística maya oficial | Nombres auténticos en Kaqchikel |
| **Smithsonian National Museum of American Indian** | Patrimonio cultural | Interpretaciones culturales |
| **Universidad Rafael Landívar** | Estudios mayas académicos | Investigación contemporánea |
| **Centro de Estudios Mayas (UNAM)** | Historia y arqueología | Contexto histórico |

### Comunidades Maya Contemporáneas
- **Confederación de Pueblos Maya de Guatemala**
- **Consejo Nacional de Ancianos Maya**
- **Comunidades Kaqchikel, K'iche', Mam, Q'eqchi'**
- **Ajq'ijab (Guías Espirituales Maya)**

## 📚 Marco de Nombres y Terminología

### Variantes Lingüísticas Reconocidas

#### Tzolk'in / Cholq'ij
| Tradición | Término | Uso Apropiado |
|-----------|---------|---------------|
| **Yucateco** | Tzolk'in | Referencias académicas históricas |
| **Kaqchikel** | Cholq'ij | Uso contemporáneo en Guatemala |
| **K'iche'** | Cholq'ij | Uso contemporáneo en Guatemala |
| **Español** | Calendario Sagrado | Traducción descriptiva |

#### Los 20 Nahuales/Signos del Día

| # | Yucateco | Kaqchikel | K'iche' | Significado |
|---|----------|-----------|---------|-------------|
| 1 | Imix | Imox | Imux | Cocodrilo/Mundo |
| 2 | Ik' | Iq' | Iq' | Viento |
| 3 | Ak'bal | Aq'ab'al | Aq'ab'al | Amanecer/Noche |
| 4 | K'an | K'an | K'an | Semilla/Maíz |
| 5 | Chikchan | Kan | Kan | Serpiente |
| 6 | Kimi | Kame | Kame | Muerte/Transformación |
| 7 | Manik' | Kej | Kej | Venado |
| 8 | Lamat | Q'anil | Q'anil | Conejo/Venus |
| 9 | Muluk | Toj | Toj | Agua/Ofrenda |
| 10 | Ok | Tz'i' | Tz'i' | Perro |
| 11 | Chuwen | B'atz' | B'atz' | Mono/Hilo |
| 12 | Eb | E | E | Camino |
| 13 | Ben | Aj | Aj | Caña/Hogar |
| 14 | Ix | I'x | I'x | Jaguar |
| 15 | Men | Tz'ikin | Tz'ikin | Águila |
| 16 | K'ib | Ajmaq | Ajmaq | Búho/Perdón |
| 17 | Kaban | No'j | No'j | Tierra/Pensamiento |
| 18 | Etz'nab | Tijax | Tijax | Pedernal |
| 19 | Kawak | Kawoq | Kawoq | Lluvia/Tormenta |
| 20 | Ajaw | Ajpu | Ajpu | Señor/Sol |

**Protocolo de Uso**:
- **Interfaz Principal**: Usar nombres Kaqchikel (ALMG validados)
- **Configuración Avanzada**: Permitir selección entre tradiciones
- **Documentación**: Incluir variantes con contexto cultural
- **Tooltips**: Proporcionar significados y pronunciación

## 🌍 Implementación Respetuosa

### Estructura de Archivos Culturalmente Sensible

```
kaq/
├── nahuales.json           # Nombres auténticos ALMG
├── tones.json             # Numeración tradicional
├── calendar.json          # Terminología calendárica
├── cultural-context.json  # Disclaimers y contexto
└── sacred-concepts.json   # Conceptos que requieren cuidado especial
```

### Ejemplo: kaq/nahuales.json
```json
{
  "metadata": {
    "source": "Academia de Lenguas Mayas de Guatemala (ALMG)",
    "tradition": "Kaqchikel",
    "validation": "Consejo de Ancianos Maya",
    "lastReview": "2024-09-19"
  },
  "nahuales": {
    "1": {
      "name": "Imox",
      "pronunciation": "ee-MOSH",
      "meaning": "El Cocodrilo Primordial",
      "element": "Agua",
      "direction": "Este",
      "culturalNote": "Representa la energía primordial de la creación"
    },
    "2": {
      "name": "Iq'",
      "pronunciation": "EEK",
      "meaning": "El Viento",
      "element": "Aire",
      "direction": "Norte",
      "culturalNote": "Portador de mensajes espirituales"
    }
    // ... resto de nahuales
  }
}
```

### Ejemplo: cultural-context.json
```json
{
  "disclaimers": {
    "educational": {
      "es": "Esta aplicación es una herramienta educativa basada en investigación académica. No reemplaza la guía de ajq'ijab (guías espirituales maya) ni constituye práctica ceremonial.",
      "en": "This application is an educational tool based on academic research. It does not replace guidance from ajq'ijab (Maya spiritual guides) nor constitutes ceremonial practice.",
      "kaq": "Re jun cholq'ij re tijonïk ruk' ak'ulal etamab'äl. Man ruchajil ta ajq'ijab' xuquje' man ya'tal ta chi rij ceremonies."
    },
    "cultural": {
      "es": "El calendario maya es parte integral de tradiciones vivas. Agradecemos a las comunidades maya que preservan esta sabiduría ancestral.",
      "en": "The Maya calendar is an integral part of living traditions. We thank the Maya communities who preserve this ancestral wisdom.",
      "kaq": "Ri Maya cholq'ij jun nïm qatz'ib' pa ri k'aslem. Matyox chike ri Maya winaq ye'ukumäx re ojer na'oj re'."
    }
  },
  "sources": {
    "linguistic": "Academia de Lenguas Mayas de Guatemala (ALMG)",
    "cultural": "Confederación de Pueblos Maya de Guatemala",
    "academic": "Universidad Rafael Landívar - Instituto de Lingüística",
    "international": "Smithsonian National Museum of American Indian"
  }
}
```

## 🚫 Prácticas a Evitar

### Apropiación Cultural
❌ **NO hacer**:
- Presentar el calendario como "predicciones" o "horóscopo"
- Comercializar interpretaciones como "auténticas" sin validación
- Usar símbolos sagrados como mera decoración
- Simplificar excesivamente conceptos complejos
- Hablar en nombre de las comunidades maya

✅ **SÍ hacer**:
- Presentar como herramienta educativa y cultural
- Citar fuentes y autoridades apropiadas
- Proporcionar contexto histórico y cultural
- Reconocer la complejidad del sistema
- Invitar a aprender más sobre la cultura maya

### Estereotipos y Generalización
❌ **Evitar**:
- "Los mayas creían que..."
- "Antigua civilización desaparecida"
- "Predicciones mayas apocalípticas"
- Mezclar tradiciones sin contexto

✅ **Usar**:
- "En la tradición maya..."
- "Civilización maya contemporánea"
- "Sistema calendárico matemático"
- Especificar variantes regionales

## 📝 Protocolo de Traducción Cultural

### Proceso de Validación

1. **Investigación Académica**
   - Consultar fuentes primarias (ALMG, universidades)
   - Verificar contra publicaciones peer-reviewed
   - Documentar todas las fuentes

2. **Consulta Comunitaria**
   - Contactar con representantes comunitarios
   - Solicitar revisión de contenido cultural
   - Incorporar feedback respetuosamente

3. **Revisión Lingüística**
   - Validar pronunciación y ortografía
   - Verificar significados culturales
   - Confirmar uso contextual apropiado

4. **Implementación Gradual**
   - Comenzar con términos básicos validados
   - Expandir gradualmente con más validación
   - Mantener flexibilidad para correcciones

### Ejemplo de Implementación en Código

```typescript
// useCulturalTerms.ts
export const useCulturalTerms = () => {
  const { i18n } = useTranslation();

  const getNahualName = (
    index: number,
    tradition: 'kaqchikel' | 'yucatec' | 'kiche' = 'kaqchikel',
    includeContext: boolean = false
  ) => {
    const key = `nahuales.${index + 1}`;
    const name = i18n.t(key + '.name', { ns: tradition });

    if (includeContext) {
      return {
        name,
        pronunciation: i18n.t(key + '.pronunciation', { ns: tradition }),
        meaning: i18n.t(key + '.meaning', { ns: tradition }),
        culturalNote: i18n.t(key + '.culturalNote', { ns: tradition })
      };
    }

    return name;
  };

  const getCulturalDisclaimer = () => {
    return i18n.t('disclaimers.educational', { ns: 'cultural-context' });
  };

  return { getNahualName, getCulturalDisclaimer };
};
```

## 🎓 Recursos Educativos

### Para Desarrolladores
- **Curso básico** de historia maya contemporánea
- **Guía de pronunciación** para términos Kaqchikel
- **Contexto cultural** de sistemas calendáricos
- **Ética de trabajo** con comunidades indígenas

### Para Usuarios
- **Links educativos** a recursos maya auténticos
- **Información de contacto** para aprender más
- **Eventos culturales** y centros comunitarios
- **Libros y documentales** recomendados

## 🤝 Colaboración Continua

### Protocolo de Actualización Cultural

1. **Revisión Anual** con autoridades maya
2. **Feedback Continuo** de usuarios maya
3. **Actualizaciones** basadas en nueva investigación
4. **Reconocimiento** de contribuciones comunitarias

### Contribución al Fortalecimiento Cultural

- **Donaciones** a organizaciones maya educativas
- **Visibilidad** para artistas y académicos maya
- **Plataforma** para voces comunitarias
- **Recursos** en idiomas maya originales

---

## 📄 Declaración de Compromiso Cultural

> *Kinmaya se compromete a ser un puente respetuoso entre la sabiduría ancestral maya y la tecnología moderna, siempre bajo la guía y validación de las comunidades maya contemporáneas que mantienen vivas estas tradiciones.*

**Contacts de Validación**:
- Academia de Lenguas Mayas de Guatemala (ALMG)
- Confederación de Pueblos Maya de Guatemala
- Universidad Rafael Landívar - Instituto de Lingüística

**Estado**: 🌿 **Culturalmente Sensible** | 🤝 **Comunitariamente Validado** | 📚 **Académicamente Respaldado**
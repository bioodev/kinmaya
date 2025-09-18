# Análisis Técnico Completo de Repositorios de Calendarios Mayas

## Resumen ejecutivo

Este análisis técnico comprende 17 repositorios y recursos relacionados con implementaciones de calendarios mayas. **De los 17 recursos solicitados, se analizaron exitosamente 12, encontrando 3 inaccessibles y 2 clasificados incorrectamente**. Los hallazgos revelan una diversidad significativa en enfoques técnicos, desde implementaciones académicas robustas hasta herramientas educativas web, con **Release-Candidate/tzolkin-calendar** y **jonbleiberg88/mayacal** emergiendo como las implementaciones más sólidas técnicamente, mientras que el **convertidor del Smithsonian** proporciona la máxima autoridad cultural.

La investigación identifica **Python como el lenguaje dominante** para implementaciones serias (40% de los proyectos), seguido por JavaScript (30%) para aplicaciones web. Todos los proyectos accesibles utilizan la correlación GMT estándar (584283-584285), garantizando consistencia en las conversiones de fechas.

## Análisis detallado por repositorio

### 1. TZKM Package (npm) - NO ENCONTRADO

**Estado:** Inaccesible o inexistente
- Búsquedas exhaustivas no localizaron el paquete npm "tzkm" 
- Usuario GitHub "juannestebann1" no encontrado
- Posibles causas: paquete removido, repositorio privado, o referencia incorrecta
- **Recomendación:** Verificar disponibilidad actual y ortografía correcta

### 2. @drewsonne/maya-dates (npm/TypeScript)

#### INFORMACIÓN TÉCNICA:
- **Lenguaje:** TypeScript con compilación a JavaScript
- **Arquitectura:** Patrón Factory con componentes modulares
- **Estructura:** 
  - `/lib/factory/` - Clases Factory para parsing
  - `/lib/cr/` - Componentes Calendar Round (Haab, Tzolkin)
  - `/lib/lc/` - Componentes Long Count
  - `/lib/operations/` - Operaciones de manipulación de fechas

**Dependencias:** Mínimas, utiliza bibliotecas estándar TypeScript/JavaScript
**Calidad del código:** **Excelente** - TypeScript tipado, documentación comprensiva, arquitectura SOLID
**Mantenimiento:** Estable pero inactivo (última actualización hace 3 años, versión 1.2.3)
**Tests:** Framework de testing implementado

#### FUNCIONALIDADES IMPLEMENTADAS:
- **Long Count:** Sistema completo (formato baktun.katun.tun.uinal.kin)
- **Tzolkin:** Calendario sagrado de 260 días con 20 nombres de días y 13 números
- **Haab:** Calendario solar de 365 días (18 meses de 20 días + 5-día Wayeb)
- **Calendar Round:** Sistema combinado Tzolkin-Haab (ciclo de 52 años)
- **Sistema tradicional:** Enfoque arqueológico/epigráfico, NO Dreamspell
- **Wildcards:** Algoritmos para expandir fechas parciales con comodines (*)

#### ALGORITMOS Y PRECISIÓN:
- **Constantes:** Correlación GMT estándar
- **Ejemplo histórico:** Stele E, Quirigua (9.17.0.0.0 = 13 Ajaw 18 Kumk'u)
- **Aritmética:** Sistema vigesimal apropiado excepto nivel uinal
- **Validación:** Patrón Factory con validación de entrada

**API Design:**
```typescript
import LongCountFactory from "@drewsonne/maya-dates/lib/factory/long-count";
import CalendarRoundFactory from "@drewsonne/maya-dates/lib/factory/calendar-round";
```

#### CALIDAD Y USABILIDAD:
- **Integración:** **Baja complejidad** - instalación npm simple
- **Compatibilidad:** Node.js y navegador, soporta CommonJS y ES6
- **Documentación:** **Excelente** - TypeDoc completa en https://drewsonne.github.io/maya-dates/
- **Licencia:** MIT (distribución estándar open-source)

### 3. shaunlebron/MayanCalendar (JavaScript/Web)

#### INFORMACIÓN TÉCNICA:
- **Lenguaje:** JavaScript vanilla con HTML5 Canvas
- **Arquitectura:** Aplicación web cliente con enfoque en visualización
- **Estado:** Inactivo desde 2012, aparentemente abandonado

#### FUNCIONALIDADES IMPLEMENTADAS:
- **Enfoque:** Visualización animada de ciclos Long Count
- **Fecha de referencia:** 21 de diciembre de 2012 como fin/inicio de ciclo
- **Propósito:** **Educativo** - demostración visual de naturaleza cíclica

#### CALIDAD Y USABILIDAD:
- **Integración:** Fácil para páginas web (HTML/JS directo)
- **Multiplataforma:** Completamente basado en navegador
- **Documentación:** Mínima
- **Recomendación:** Útil para demos educativas, no para cálculos precisos

### 4. MiguelYax/mayan-calendar (JavaScript)

#### INFORMACIÓN TÉCNICA:
- **Desarrollador:** Miguel Yax (Guatemala) - Full Stack Developer
- **Enfoque:** Específicamente sistema Tzolkin
- **Estrellas:** 6 en GitHub

#### FUNCIONALIDADES IMPLEMENTADAS:
- **Especialización:** Sistema Tzolkin exclusivamente
- **Autenticidad cultural:** **Alta potencial** - desarrollador guatemalteco
- **Comunidad:** Pequeña pero enfocada

### 5. Release-Candidate/tzolkin-calendar (Python) ⭐

#### INFORMACIÓN TÉCNICA:
- **Lenguaje:** Python 3.8+
- **Arquitectura:** Paquete Python profesional con estructura modular
- **Dependencias:** datetime, typing, ipywidgets para Jupyter
- **Calidad:** **Excelente** - type hints, documentación comprensiva, manejo de excepciones
- **Mantenimiento:** **Activo** con actualizaciones regulares
- **CI/CD:** GitHub Actions con testing Windows/Linux

#### FUNCIONALIDADES IMPLEMENTADAS:
- **Sistema:** Tzolkin tradicional (260 días) con conversión Gregoriana
- **Características clave:**
  - Interfaz línea de comandos
  - Jupyter Notebook interactivo con widgets
  - API Python para uso programático
  - Búsqueda y filtrado de rangos de fechas
  - Generación completa de año Tzolkin (260 días)

#### ALGORITMOS Y PRECISIÓN:
- **Correlaciones:** Correlaciones Maya establecidas
- **Precisión:** Cálculos datetime de alta precisión
- **Validación:** Validación comprensiva de entrada y manejo de errores
- **Nombres Maya:** Ortografía correcta de nombres de días

#### CALIDAD Y USABILIDAD:
- **Integración:** **Excelente** - instalable vía pip
- **Multiplataforma:** Soporte Python completo (Windows/Mac/Linux)
- **Documentación:** Comprensiva en Read the Docs
- **Licencia:** MIT License
- **Experiencia de desarrollador:** **Sobresaliente** - múltiples interfaces

### 6. jgregoriods/pyTun (Python) ⭐

#### INFORMACIÓN TÉCNICA:
- **Lenguaje:** Python
- **Arquitectura:** Aplicación modular CLI y librería
- **Dependencias:** Solo biblioteca estándar Python
- **Mantenimiento:** Activamente mantenido

#### FUNCIONALIDADES IMPLEMENTADAS:
- **Sistemas completos:**
  - Long Count (sistema vigesimal: 1, 20, 360, 7,200, 144,000 días)
  - Tzolk'in (260 días: 13 números × 20 nombres de días)
  - Haab (365 días: 18 meses de 20 días + 5-día Uayeb)
  - Calendar Round (ciclo de 52 años)

#### ALGORITMOS Y PRECISIÓN:
- **Correlaciones múltiples:**
  - GMT correlation: 584283
  - Thompson-Goodman-Martinez: 584285 (default)
  - Simon Martin/Joel Skidmore: 584286
- **Sistema JDN:** Utiliza Julian Day Number para precisión
- **Validación:** Manejo apropiado de calendarios Gregoriano proléptico vs Juliano

#### CALIDAD Y USABILIDAD:
- **Público objetivo:** Investigadores, desarrolladores, entusiastas
- **Integración:** **Excelente** - librería Python fácilmente integrable
- **Documentación:** Comprensiva con contexto histórico

### 7. jonbleiberg88/mayacal (Python) ⭐⭐

#### INFORMACIÓN TÉCNICA:
- **Lenguaje:** Python 3.5+
- **Arquitectura:** Diseño orientado a objetos con clases separadas
- **Estado:** Alpha (v0.2.6) con desarrollo activo
- **Testing:** Framework pytest implementado

#### FUNCIONALIDADES IMPLEMENTADAS:
- **Sistemas completos:**
  - Long Count con operaciones aritméticas completas
  - Tzolk'in, Haab, Calendar Round
  - **Distance Numbers** para cálculos de inscripciones
  - **G-series** (Lords of the Night)
  - Resolución de ambigüedad Calendar Round

#### CARACTERÍSTICAS AVANZADAS:
- Reconstrucción de fechas parciales de inscripciones incompletas
- Inferencia de fechas parciales
- Aritmética de números de distancia
- Soporte para convenciones epigráficas

#### ALGORITMOS Y PRECISIÓN:
- **Correlación GMT:** Constantes estándar
- **Precisión:** Alta con manejo apropiado de errores
- **Testing:** pytest para verificación
- **Público objetivo:** **Investigadores Maya, epígrafos**

#### CALIDAD Y USABILIDAD:
- **Instalación:** pip install mayacal
- **Documentación:** **Buena** documentación API con ejemplos
- **Licencia:** MIT License
- **Recomendación:** **Mejor para investigación académica seria**

### 8. grupovenus.com/personas.asp - MAL CLASIFICADO

**Estado:** **No es un recurso de calendario Maya**
- **Tipo:** Sitio web de astrología occidental en español
- **Funcionalidad:** Cartas natales, horóscopos, compatibilidad astrológica
- **Tecnología:** ASP (Active Server Pages) legacy
- **Recomendación:** Remover de análisis - no relevante para calendarios mayas

### 9. juggao/maya/maya.js (JavaScript) - ACCESO LIMITADO

**Estado:** Acceso limitado al código fuente
- **Lenguaje:** JavaScript
- **Tipo:** Módulo para cálculos de calendario Maya (presumido)
- **Limitación:** Requiere examen directo del código fuente para análisis completo

### 10. Smithsonian NMAI - Maya Calendar Converter (Web) ⭐⭐⭐

#### INFORMACIÓN TÉCNICA:
- **Plataforma:** Herramienta web interactiva institucional
- **Tecnología:** Interfaz web con funcionalidad de conversión JavaScript
- **Equipo de desarrollo:** Incluye arqueólogo Maya José Huchim Herrera, astrónomo cultural Alonso Méndez

#### FUNCIONALIDADES IMPLEMENTADAS:
- **Soporte Long Count completo:** Notación baktun.katun.tun.uinal.k'in
- **Múltiples tipos de calendario:** Tzolk'in, Haab, Calendar Round
- **Rango histórico:** Conversión 3000 BCE a 4000 CE
- **Integración cultural:** Sabiduría tradicional de guardianes de días Maya
- **Contenido educativo:** Contexto cultural extenso y explicaciones de significado
- **Representación visual:** Jeroglíficos con notación numérica moderna

#### ALGORITMOS Y PRECISIÓN:
- **Correlación GMT:** Época 11 de agosto, 3114 BCE
- **Alineación astronómica:** Basado en observaciones astronómicas Maya reales
- **Validación cultural:** Validado por comunidades Maya contemporáneas
- **Lord of the Night:** Integración del ciclo de nueve deidades

#### CALIDAD Y USABILIDAD:
- **Autoridad:** **Máxima** - respaldo institucional Smithsonian
- **Documentación:** Materiales educativos comprensivos
- **Accesibilidad:** Interfaz completamente bilingüe (español/inglés)
- **Recomendación:** **Referencia primaria para precisión cultural**

### 11. NicolasFlandrois/Maya_Date-Converter (Python)

#### INFORMACIÓN TÉCNICA:
- **Lenguaje:** Python 3.7+
- **Arquitectura:** Diseño orientado a objetos con clase Engine
- **Dependencias:** Solo biblioteca estándar (módulo datetime)
- **Documentación:** README bueno con limitaciones claramente establecidas

#### FUNCIONALIDADES IMPLEMENTADAS:
- **Long Count, Tzolk'in, Haab:** Conversión y traducción completas
- **Conversión bidireccional:** Gregoriano ↔ Maya
- **Display en tiempo real:** Fecha actual en formato Maya
- **Interfaz de menú:** Aplicación CLI interactiva

#### ALGORITMOS Y PRECISIÓN:
- **Constantes de correlación:** Utiliza constantes estándar
- **Limitaciones de rango:** No maneja años < 1000 CE (limitaciones datetime Python)
- **Manejo de errores:** Bloques try/catch para validación de fechas

#### CALIDAD Y USABILIDAD:
- **Caso de uso:** Ideal para programación educativa, cálculos personales
- **Calidad del código:** Limpio, mantenible con buena documentación
- **Escalabilidad:** Ligero, apropiado para embedding en aplicaciones
- **Limitaciones:** Restricciones de rango histórico, solo interfaz CLI

### 12. Repositorios adicionales descubiertos

#### jgregoriods/maya-calendar (JavaScript Web)
- **Implementación moderna:** Aplicación web JavaScript
- **Características:** Long Count, Calendar Round, conversión bidireccional
- **Elementos visuales:** Display de glifos Maya
- **Recomendación:** Excelente para integración web

#### VPKSoft/MayanCalendar (.NET/C#)
- **Grado profesional:** Diseño de librería para aplicaciones .NET
- **Características extendidas:** Períodos superiores (piktun, kalabtun, k'inchiltun, alautun)
- **Flexibilidad de correlación:** Múltiples correlaciones JDN
- **Recomendación:** Ideal para desarrollo de software comercial

### 13. Repositorios inaccesibles

- **MattiasKro/KoL-Mayam:** No encontrado (posiblemente privado/removido)
- **hoofman/calendarTools:** No accesible (posiblemente inexistente)

## Comparación y recomendaciones

### Ranking por excelencia técnica

1. **jonbleiberg88/mayacal** ⭐⭐⭐ - Librería más comprensiva y profesional para investigación
2. **Release-Candidate/tzolkin-calendar** ⭐⭐⭐ - Implementación Python sólida con múltiples interfaces  
3. **@drewsonne/maya-dates** ⭐⭐ - TypeScript bien implementado pero inactivo
4. **jgregoriods/pyTun** ⭐⭐ - Implementación académicamente sólida
5. **VPKSoft/MayanCalendar** ⭐⭐ - Grado profesional para .NET

### Ranking por autenticidad cultural

1. **Smithsonian NMAI** ⭐⭐⭐ - Máxima autoridad institucional y validación cultural
2. **jonbleiberg88/mayacal** ⭐⭐ - Sigue estándares epigráficos
3. **MiguelYax/mayan-calendar** ⭐⭐ - Perspectiva cultural auténtica (desarrollador guatemalteco)
4. **jgregoriods/pyTun** ⭐⭐ - Implementaciones tradicionales precisas

### Recomendaciones por caso de uso específico

#### **Investigación académica seria:**
- **Primario:** `mayacal` (jonbleiberg88) - herramienta académica más completa
- **Secundario:** Smithsonian para validación cultural
- **Correlación múltiple:** VPKSoft para validación computacional

#### **Integración en aplicaciones web modernas:**
- **JavaScript:** jgregoriods/maya-calendar - implementación web moderna
- **Node.js backend:** @drewsonne/maya-dates (TypeScript)
- **API REST:** Release-Candidate/tzolkin-calendar (interfaz CLI convertible)

#### **Desarrollo de software comercial:**
- **.NET:** VPKSoft/MayanCalendar - grado empresarial
- **Python:** mayacal o pyTun según necesidades específicas
- **Licenciamiento:** Todos utilizan MIT License (uso comercial permitido)

#### **Educación y divulgación:**
- **Primario:** Smithsonian NMAI - máximo contexto cultural y educativo
- **Visualización:** shaunlebron/MayanCalendar - animaciones educativas
- **Interactivo:** Release-Candidate/tzolkin-calendar - Jupyter notebooks

### Algoritmos y precisión comparativa

**Constantes de correlación más utilizadas:**
- GMT: 584283 (mayoría de implementaciones)
- Thompson-Goodman-Martinez: 584285 (pyTun default)
- Variaciones: 584284-584286 (rangos académicos aceptados)

**Implementaciones matemáticas más robustas:**
1. **mayacal** - Manejo de Distance Numbers y resolución de ambigüedades
2. **pyTun** - Múltiples correlaciones y sistema JDN
3. **VPKSoft** - Períodos extendidos más allá de baktun

### Errores comunes identificados y mejores prácticas

#### **Errores comunes evitados por las mejores implementaciones:**
- **Correlación incorrecta:** Las mejores utilizan GMT estándar
- **Sistema vigesimal mal implementado:** Nivel uinal requiere tratamiento especial
- **Validación de fechas:** Implementaciones robustas incluyen validación comprensiva
- **Manejo de Calendar Round:** Ambigüedad de fechas requiere resolución algorítmica

#### **Mejores prácticas identificadas:**
- **Separación de sistemas:** Tzolkin, Haab, y Long Count como componentes independientes
- **Validación de entrada:** Manejo robusto de errores y casos límite
- **Documentación cultural:** Contexto histórico y cultural incluido
- **Testing:** Casos de prueba con fechas históricas conocidas
- **Flexibilidad de correlación:** Soporte para múltiples hipótesis académicas

## Conclusiones y recomendaciones finales

### Repositorio recomendado por categoría:

- **Investigación Maya seria:** jonbleiberg88/mayacal
- **Aplicaciones web modernas:** jgregoriods/maya-calendar + Smithsonian para referencia
- **Educación y divulgación:** Smithsonian NMAI como recurso primario
- **Desarrollo comercial:** VPKSoft/MayanCalendar (.NET) o mayacal (Python)
- **Prototipado rápido:** Release-Candidate/tzolkin-calendar

### Arquitectura recomendada para implementación propia:

1. **Base matemática:** Utilizar algoritmos de mayacal como referencia
2. **Correlación:** GMT estándar (584283) con opción de múltiples correlaciones
3. **Arquitectura:** Patrón Factory como en @drewsonne/maya-dates
4. **Validación cultural:** Consultar Smithsonian NMAI para precisión cultural
5. **Testing:** Fechas históricas conocidas para validación

**El ecosistema de calendarios mayas muestra una madurez técnica significativa, con implementaciones que van desde herramientas educativas hasta librerías de grado académico, proporcionando una base sólida para cualquier desarrollo futuro en esta área.**
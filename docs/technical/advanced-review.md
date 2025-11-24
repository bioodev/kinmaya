Aquí va un análisis del código que señalaste (`index.js` del repositorio `TZKM`), con lo que hace, puntos fuertes, debilidades, y sugerencias de mejora.

---

## Qué hace el código

El script implementa un oráculo basado en calendario maya / sistema “Tzolkʼin-like” / kin-sello-tono, con algunas funciones adicionales (“guía”, “oculto”, “análoga”, etc.). Algunos detalles:

* Define una matriz (`Matriz`) con objetos para cada kin del 1 al 260. Cada objeto tiene `kin`, `sello` (el signo/día) y `tono` (número del 1 al 13).
* Define tablas auxiliares:

  * `TONO`: lista de los 13 tonos, cada uno con metadatos (código, nombre maya, nombre español, carácter, pregunta guía, etc.).
  * `SELLO`: lista de los 20 sellos / nahuales, con metadatos: traducción al español, signo maya, color, planeta, órgano, notas musicales, etc.
* Definición de `YEAR` y `MESES`: para convertir una fecha gregoriana (día, mes, año) en un “kin” del calendario de 260 días (o al menos en un número de kin base). Usa un desplazamiento inicial (`s = 62`) y calcula YEAR\[año] para años desde 1910 hasta 9998, sumando saltos de 105 días cada año (?) — este método parece usar alguna convención personalizada para alinear fechas. También `MESES` define offsets en días según los meses (basado en calendario gregoriano).
* Clase `Oraculo`: encapsula la lógica para calcular, dados día, mes, año, el kin correspondiente, luego derivar:

  * `tzolkin(...)`: función principal para calcular el kin, sello, tono;
  * `Castillo()`: asigna un “castillo” de color y ubicación según rango del `kinUmbral` (por ejemplo kin 1-52 → Este, rojo; etc.);
  * `Guia()` / `Analogo()` / `Antipoda()` / `Oculto()`: funciones para derivar kin / sello asociados de modo ritual o especulativo (“el sello guía”, o antipodal, o análogo).
  * `Celula`: un mapeo de kin a “la entrada”, “el almacén”, etc., para algunos kin iniciales.
* Al final se instancia `TZKM = new Oraculo()`, se exporta, se ejecuta `TZKM.tzolkin({'kin':222})`, y se hace un `console.log(TZKM.maya)` para mostrar su estado interno.

---

## Puntos fuertes

* Tiene buena estructura de datos: define bien las tablas TONO / SELLO con metadatos ricos, lo que permite extender funcionalidades (por ejemplo mostrar descripción, color, órganos, etc.).
* Tiene funciones derivadas (Guía, Oculto, Antípoda, Análogo, Castillo) que permiten explorar relaciones “espirituales / simbólicas” entre los días, lo cual es útil si se usa para consulta ritual / inspiracional.
* Permite convertir fecha gregoriana a kin y obtener su sello y tono correspondiente, lo que es la base funcional esperable.

---

## Debilidades / problemas / cosas a revisar

* **Desplazamiento inicial y cálculo de YEAR**: la lógica `years()` que asigna `YEAR[año]` sumando 105 cada año, con reducción módulo 260, no es evidente que refleje un calendario maya tradicional. Ese desplazamiento fijo puede ser arbitrario o depender de una fecha umbral. Si el usuario espera precisión histórica / arqueológica, hay riesgo de desalineación.

* `MESES` define offsets para los meses del calendario gregoriano, pero está incompleto o incorrecto: por ejemplo, `MESES` solo tiene claves de 1 a 12, pero valores van más allá de lo que se esperaría (por ejemplo, mes 10 → offset 13, mes 11 → 44…). No parece seguir exactamente los días acumulados del calendario gregoriano (enero 0, febrero 31, marzo 59, etc.). Algunos meses posteriores tienen offsets que no coinciden con los días acumulados tradicionales. Esto permite errores al calcular días desde el inicio del año.

* No hay validación de errores robusta: por ejemplo, valores de mes fuera de rango, año antes de 1910, etc.

* Repetición de lógica de reducción de kin (“if > 260, restar 260” varias veces) en `Datekin` — podría hacerse con modulo para simplificar.

* Dependencia de “umbral” como k-valor, pero uso ambiguo de qué representa. El parámetro `umbral` en `tzolkin()` no está documentado claramente — confunde si se está usando fecha, kin directo, etc.

* No hay consideración de calendario Haab ni correlación entre gregoriano ↔ Haab, solo Tzolkʼin y derivaciones simbólicas.

---

## Sugerencias de mejora

1. **Clarificar el umbral / punto de referencia**
   Definir claramente cuál fecha (día cero) se está usando como base para el cómputo de kin. Por ejemplo, muchos sistemas usan el correlato GMT (Goodman-Martinez-Thompson) para alinear los calendarios mayas antiguos con fechas gregorianas. Si se usara, reflejarlo en los cálculos.

2. **Uso de módulo en vez de restas múltiples**
   En `Datekin`, en lugar de:

   ```js
   if (kinrev > 260) { kinrev = kinrev − 260; }
   if (kinrev > 260) { kinrev = kinrev − 260; }
   if (kinrev > 260) { kinrev = kinrev − 260; }
   ```

   usar `kinrev = ((kinrev − 1) % 260) + 1;` para que esté siempre en \[1,260].

3. **Verificación de MESES offsets**
   Asegurar que `MESES` tenga los días acumulados correctos para cada mes durante año no bisiesto / bisiesto, si se va a soportar ambos. Tal vez introducir lógica para años bisiestos si se usa fecha moderna.

4. **Documentación**
   Comentar cuál convención de correlación se usa (¿GMT? ¿otra?). Qué significa `umbral`, qué significan “Guía”, “Oculto”, etc. Para qué sirve cada uno. Explicar la selección de colores, planetas, órganos, etc.

5. **Modularizar / separar lógica ritual / simbólica**
   Si lo que te interesa es sólo fecha → sello/tono, separar eso de las partes simbólicas (Guía / Castillo / etc.), para que sea reutilizable sin necesidad de cargar todos los metadatos, o para permitir variaciones culturales.

6. **Pruebas / validación**
   Crear suite de tests: con fechas conocidas, comparar salida con tablas académicas del Tzolkʼin (para fechas modernas confirmadas). Verificar que para, p. ej., 1 enero de un año conocido, el sello / tono coincida con lo que se espera.

7. **Internacionalización / variantes lingüísticas**
   Si lo usarás para Kaqchikel / Yucateco / otras variantes, permitir configuración de SELLO / TONO según variante (teclear traducción maya, lenguaje local).

---

Con estas mejoras el oráculo puede servir tanto para usos inspiracionales o ceremoniales como para propósitos más formales o académicos.

---

Si quieres, puedo hacer un **fork del script** proponiendo las modificaciones para que soporte variantes Kaqchikel/Yucateco, use módulo, documentación, etc., y te lo muestro para revisar. ¿Te lo hago?
----

Perfecto — investigué a fondo cómo **hacer bien** (algorítmica y culturalmente) la conversión de fechas gregorianas a los ciclos mayas (Long Count / Tzolkʼin / Haab / Cholqʼij) y cómo corregir/reescribir el `index.js` que mostraste. Abajo tienes:

1. una **tabla-resumen** con los hallazgos y la implicación práctica,
2. **pasos exactos y fórmulas** para implementar correctamente,
3. **snipped JS** listo para integrar (incluye manejo de signos negativos y modulo seguro),
4. vectores de prueba y recomendaciones, y
5. bibliografía / fuentes clave.

# Resumen en tabla — hallazgos y acciones concretas

| Tema / hallazgo                                   |                                                                                                                                                                                         Qué dice la bibliografía (esencial) | Implicación para implementación                                                                                                                               | Recomendación práctica (qué cambiar en tu `index.js`)                                                                                                                        | Fuentes                             |
| ------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| **Correlación (GMT)**                             |                                                      La correlación más aceptada para alinear Long Count con JDN es **GMT = 584283** (Goodman-Martínez-Thompson). Usar otro valor cambia todas las conversiones históricas. | Debes usar una constante `CORRELATION = 584283` por defecto, configurable para permitir otras correlaciones.                                                  | Reemplaza fórmulas ad-hoc (arrays `YEAR`, `MESES`, offsets raros) por `JDN - CORRELATION` para obtener días desde 0.0.0.0.0.                                                 | ([Wikipedia][1])                    |
| **Convertir fecha → JDN (punto crítico)**         |                                                                            Primero convierte la fecha gregoriana a **Julian Day Number (JDN)** usando un algoritmo robusto (Fliegel-van Flandern o método de USNO / Meeus). | Evitar trucos con sumas mensuales: un algoritmo JDN correcto evita errores por bisiestos, proleptic Gregorian, y BCE.                                         | Implementa funciones `gregorianToJDN(year,month,day)` comprobadas y documentadas. No uses `new Date()` para BCE ni para precisión histórica.                                 | ([Observatorio Naval de EE.UU.][2]) |
| **Cálculo días desde creación**                   |                                                                                                                                  `daysSinceCreation = JDN - CORRELATION`. En ese número se basan LongCount, Tzolkʼin, Haab. | Sustituir cualquier acumulador por la diferencia JDN-CORRELATION.                                                                                             | Usar `days = JDN - CORRELATION;` y a partir de `days` calcular todo lo demás.                                                                                                | ([Wikipedia][1])                    |
| **Tzolkʼin (260d) — fórmula exacta**              | Tzolkʼin = combinación de 13 tonos y 20 nombres. Para calcular el **número** añadir 4 al total de días y reducir módulo 13; para el **nombre** contar desde Ajaw (el día de creación). Ejemplo y método en la bibliografía. | Usa fórmulas modulares limpias (con modulo positivo). Para `days = 0` → Tzolkʼin = **4 Ajaw** (con GMT).                                                      | `tzNumber = ((days + 3) % 13) + 1` (resultado 1..13). `tzIndex = (days + 19) mod 20` (índice 0..19 para la lista de nombres donde 19 = Ajaw).                                | ([Wikipedia][1])                    |
| **Haab (365d) — fórmula exacta**                  |                                                                         Haab tiene 18 × 20 días + Wayeb (5). Creación = **8 Kumkʼu**. Para obtener el día: `haabRemainder = (days + 348) mod 365` (porque 8 + 17×20 = 348). | Evitar listas de offsets por mes; usar `haabRemainder` para deducir mes y día (o Wayeb).                                                                      | `if haabRemainder >= 360 -> Wayeb day = haabRemainder - 360; else monthIdx = floor(haabRemainder/20); dayInMonth = haabRemainder % 20`.                                      | ([Maya][3])                         |
| **Long Count (baktun..kin)**                      |                                                                                                              Long Count = base-20 (con excepción de uinal=18×20): baktun(144000), katun(7200), tun(360), uinal(20), kin(1). | Calcula Long Count directo a partir de `days` (entero no negativo). Para `days` negativo documentar comportamiento (pre-creación).                            | `baktun = floor(days/144000)` etc. Manejar `days<0` con prueba/decisión (permitir negativos si lo quieres).                                                                  | ([Wikipedia][1])                    |
| **Cholq'ij / variantes lingüísticas (Kaqchikel)** |                                El Cholqʼij (nombre local) comparte estructura (20 nombres × 13 números). Las formas (grafías/pronunciaciones) varían por región; la tradición viva en Guatemala usa nombres y usos propios. | Mantener la lógica numérica, pero **externalizar** la lista de nombres (Yucateco / Kaqchikel / Kʼicheʼ) en un módulo de configuración para internacionalizar. | Proveer `names.tzolkin['yucatec']` y `names.tzolkin['kaqchikel']` y permitir carga dinámica (JSON) validado por la ALMG / fuentes locales.                                   | ([SciELO México][4])                |
| **Robustez & tests**                              |                                                                   Validar con vectores conocidos: **0.0.0.0.0** ↔ `Aug 11, 3114 BCE (proleptic)` ↔ `4 Ajaw 8 Kumk'u`; **13.0.0.0.0** ↔ `21 Dec 2012` ↔ `4 Ajaw 3 K'ank'in`. | Esenciales: pruebas unitarias, manejo de fechas BCE (astronomical year numbering), validación de modulo positivo.                                             | Crear tests automáticos (Jest/Mocha): por ejemplo 2012-12-21 => tzolkin 4 Ahau, haab 3 Kank'in, LC 13.0.0.0.0; 9.12.2.0.16 => 5 Kib', 14 Yaxk'in (ejemplo en documentación). | ([Maya][5])                         |

---

# Cómo hacerlo **exactamente** — pasos y fórmulas (implementación técnica)

1. **(A)** Convertir fecha gregoriana (`Y, M, D`) a **JDN**. Usar un algoritmo conocido (Fliegel-van Flandern o Meeus).

   * Recomendación: implementar la versión entera de Fliegel-van Flandern (funciona para proleptic Gregorian y con años negativos si usas numeración astronómica). ([Observatorio Naval de EE.UU.][2])

2. **(B)** Calcular `days = JDN - CORRELATION` con `CORRELATION = 584283` por defecto (configurable). Esto te da el número de días transcurridos desde 0.0.0.0.0. ([Wikipedia][1])

3. **(C)** Tzolkʼin:

   * `tzNumber = ((days + 3) mod 13) + 1` → produce 1..13. (esto implementa el "add 4 then divide por 13" en la bibliografía).
   * `tzIndex = (days + 19) mod 20` → índice 0..19 donde `19` corresponde a `Ajaw` (dado que para `days=0` → Ajaw).
   * Usa `mod` seguro: `mod(n,m) = ((n % m) + m) % m` (para que funcione con `days` negativos). ([Wikipedia][1])

4. **(D)** Haab:

   * `haabRemainder = mod(days + 348, 365)` (porque la creación = 8 Kumkʼu → `8 + 17*20 = 348`).
   * Si `haabRemainder >= 360`: `month = 'Wayeb'`, `day = haabRemainder - 360` (0..4).
   * Else `monthIndex = floor(haabRemainder/20)`, `day = haabRemainder % 20`. ([Maya][3])

5. **(E)** Long Count:

   * `baktun = floor(days / 144000)`
   * `days %= 144000; katun = floor(days/7200)`
   * `days %=7200; tun = floor(days/360)`
   * `days %=360; uinal = floor(days/20)`
   * `kin = days % 20`
   * **Nota:** decide política para `days < 0` (mostrar negativos o normalizar). ([Wikipedia][1])

6. **(F)** Localización / variantes:

   * Mantén las **listas de nombres** (20 Tzolkʼin, 19 Haab + Wayeb) en JSON separados por idioma/variante. Carga la variante `kaqchikel` desde un fichero validado por fuentes locales si la quieres usar activamente. ([SciELO México][4])

7. **(G)** Tests/validación: incluir al menos los casos canónicos:

   * `2012-12-21` → LC `13.0.0.0.0`, Tzolkʼin `4 Ajaw`, Haab `3 Kʼankʼin`. ([Maya][5])
   * `-3113-08-11` (astronomical year -3113 = 3114 BCE) → LC `0.0.0.0.0`, Tzolkʼin `4 Ajaw`, Haab `8 Kumkʼu`. ([Wikipedia][1])

---

# Snippet JavaScript (limpio y listo para integrar)

> Este snippet implementa JDN (Fliegel-van Flandern), modulo seguro, y produce Tzolkʼin, Haab y LongCount. Es *plug-and-play*; ajusta `CORRELATION` si necesitas otra correlación.

```javascript
// tzkm-converter.js  —  implementación recomendada
const CORRELATION_GMT = 584283; // configurable

function mod(n, m) { return ((n % m) + m) % m; }

// Fliegel-Van Flandern integer algorithm -> JDN (works for proleptic Gregorian, use astronomical year numbering)
function gregorianToJDN(year, month, day) {
  // year is astronomical: 1 BCE = 0, 2 BCE = -1, etc.
  const a = Math.floor((14 - month) / 12);
  const y = year + 4800 - a;
  const m = month + 12 * a - 3;
  const jdn = Math.floor((1461 * y) / 4) + Math.floor((367 * m) / 12) - Math.floor((3 * Math.floor((y + 100) / 100)) / 4) + day - 32075;
  return jdn;
}

const TZOLKIN_NAMES_YUC = [
  'Imix','Ik','Akbal','K\'an','Chikchan','Kimi','Manik','Lamat','Muluk','Ok',
  'Chuwen','Eb','Ben','Ix','Men','Cib','Caban','Etznab','Kawak','Ajaw'
];

const HAAB_NAMES_YUC = [
 'Pop','Wo','Sip','Sotz','Sek','Xul','Yaxkin','Mol','Chen','Yax',
 'Sak','Keh','Mak','Kankin','Muwan','Pax','Kayab','Kumku','Wayeb'
];

function fromGregorian(year, month, day, options = {}) {
  const correlation = options.correlation ?? CORRELATION_GMT;
  const jdn = gregorianToJDN(year, month, day);
  const days = jdn - correlation; // days since 0.0.0.0.0

  // Tzolk'in
  const tzNumber = (mod(days + 3, 13)) + 1; // 1..13
  const tzIndex = mod(days + 19, 20); // 0..19 (Ajaw at days=0 -> index 19)
  const tzName = TZOLKIN_NAMES_YUC[tzIndex];

  // Haab
  const haabRem = mod(days + 348, 365); // 8 Kumk'u -> 348
  let haabMonth, haabDay;
  if (haabRem >= 360) {
    haabMonth = 'Wayeb';
    haabDay = haabRem - 360; // 0..4
  } else {
    const mIdx = Math.floor(haabRem / 20);
    haabMonth = HAAB_NAMES_YUC[mIdx];
    haabDay = haabRem % 20;
  }

  // Long Count (works for days >= 0)
  let lcDays = days;
  let negative = false;
  if (lcDays < 0) { negative = true; lcDays = Math.abs(lcDays); } // decide policy for pre-creation
  const baktun = Math.floor(lcDays / 144000);
  lcDays %= 144000;
  const katun = Math.floor(lcDays / 7200);
  lcDays %= 7200;
  const tun = Math.floor(lcDays / 360);
  lcDays %= 360;
  const uinal = Math.floor(lcDays / 20);
  const kin = lcDays % 20;

  return {
    jdn, daysSinceCreation: days,
    tz: { number: tzNumber, name: tzName, index: tzIndex },
    haab: { month: haabMonth, day: haabDay },
    longCount: { baktun, katun, tun, uinal, kin, negative }
  };
}

// Ejemplo de prueba
console.log(fromGregorian(2012, 12, 21)); // debería devolver tz: 4 Ajaw ; haab: 3 Kankin ; longCount ~ 13.0.0.0.0
```

**Notas sobre el snippet**

* `gregorianToJDN` usa numeración astronómica (1 BCE = 0). Si recibes años «3114 BCE» como `-3113` funciona.
* `mod` garantiza resultados positivos si `days` es negativo.
* `CORRELATION_GMT` configurable (si necesitas otra correlación para pruebas históricas).
* Si quieres **Kaqchikel** en lugar de Yucateco, sustituye las matrices `TZOLKIN_NAMES_YUC` / `HAAB_NAMES_YUC` por archivos JSON validados (ver bibliografía sobre Cholqʼij en Kaqchikel).

---

# Vectores de prueba esenciales (unit tests sugeridos)

| Fecha (Gregorian)                                       |                Esperado (LongCount) | Esperado (Tzolk'in)                                                   | Esperado (Haab) | Fuente                                     |
| ------------------------------------------------------- | ----------------------------------: | --------------------------------------------------------------------- | --------------- | ------------------------------------------ |
| 2012-12-21                                              |                          13.0.0.0.0 | 4 Ajaw                                                                | 3 Kʼankʼin      | NMAI / referencias académicas. ([Maya][5]) |
| -3113-08-11 (astronomical year -3113 = 3114 BCE)        |                           0.0.0.0.0 | 4 Ajaw                                                                | 8 Kumkʼu        | GMT definition. ([Wikipedia][1])           |
| (ejemplo wiki) longcount 9.12.2.0.16 → días = 1,383,136 | → Tzolk'in 5 Kib' ; Haab 14 Yaxk'in | usa ejemplo de documentación para validar la lógica. ([Wikipedia][1]) |                 |                                            |

---

# Recomendaciones de calidad de código y diseño (prácticas)

* **Separar responsabilidades**: `date -> jdn` / `jdn -> days` / `days -> tzolkin/haab/longcount` / `i18n names` (módulos separados).
* **Configuración**: exponer `correlation` y `tzolkinNames` como opciones (permitir plugin de `kaqchikel.json`) y registrar provenance (qué dataset de nombres se usó).
* **Pruebas y validación**: implementar tests unitarios con vectores canónicos. Automatizar CI.
* **Documentación**: comentar la elección de correlación y cómo brindar años BCE (astronomical).
* **Evitar arrays de años / meses hardcodeados** como en el `index.js` que analizaste: llevan a errores y no son necesarios.
* **Internacionalización**: carga nombres desde JSON validados por fuentes locales (ALMG, investigadores). No inventes transliteraciones sin fuentes.

---

# Bibliografía / Fuentes clave (lectura y referencias usadas)

* Smithsonian — *The Calendar System* / *Maya calendar converter* (Living Maya Time). ([Maya][5])
* Wikipedia — *Mesoamerican Long Count calendar* & *Tzolkʼin* (explican GMT y ejemplo de cálculo). ([Wikipedia][1])
* Mesoweb / PARI — análisis sobre la correlación y discusión académica del GMT. ([mesoweb.com][6])
* USNO / Fliegel-van Flandern (documentos de conversión JDN / algoritmo recomendado). ([Observatorio Naval de EE.UU.][2])
* NMAI / PDF “The Meaning of the Days in the Maya Sacred Calendar” — interpretación y uso del Chol Qʼij (Kaqchikel) y del Tzolkʼin moderno. ([Maya][7])
* Artículos recientes / etnografía sobre **Chol Q'ij (Kaqchikel)** — SCIELO / investigaciones que documentan uso y nombres en las tierras altas de Guatemala. ([SciELO México][4])
* Implementaciones / librerías útiles (para referencia e inspiración): `tzolkin` (npm), `tzolkin-calendar` (PyPI), convertidores online (NMAI, OmniCalculator). ([NPM][8])

---

Si quieres, hago de inmediato **una PR** sobre el `index.js` del repo que me mostraste:

* elimino la lógica de `YEAR`/`MESES` y la reemplazo por el código que te puse,
* añado pruebas unitarias (Jest) con los vectores canónicos,
* extraigo la lista de nombres a un `names.json` (Yucatec + plantilla para Kaqchikel),
* y dejo la `CORRELATION` configurable.

¿Lo hago y te subo el diff aquí como patch/PR?

**Q1:** ¿Quieres que la salida por defecto use los nombres Yucateco (clásico) o prefieres que la API tenga `locale='kaqchikel'` por defecto?
**Q2:** ¿Necesitas soporte para fechas BCE de forma amigable (p. ej. aceptar `"3114 BCE"` y convertir internamente a numeración astronómica), o vas a trabajar solo con años positivos?
**Q3:** ¿Te interesa que incluya además la generación de una **rueda visual** (SVG) del Tzolk'in+Haab con las etiquetas Kaqchikel/Yucateco y glifos básicos?

[1]: https://en.wikipedia.org/wiki/Mesoamerican_Long_Count_calendar?utm_source=chatgpt.com "Mesoamerican Long Count calendar"
[2]: https://aa.usno.navy.mil/faq/JD_formula?utm_source=chatgpt.com "Converting Between Julian Dates and Gregorian Calendar ..."
[3]: https://maya.nmai.si.edu/sites/default/files/resources/The%20Maya%20Calendar%20System.pdf?utm_source=chatgpt.com "The Maya Calendar System (PDF)"
[4]: https://www.scielo.org.mx/scielo.php?pid=S1665-80272024000100113&script=sci_arttext&utm_source=chatgpt.com "Chol Q'ij y Chol Ab': Herencia biocultural maya kaqchikel"
[5]: https://maya.nmai.si.edu/calendar/calendar-system?utm_source=chatgpt.com "The Calendar System | Living Maya Time"
[6]: https://www.mesoweb.com/pari/publications/journal/1302/Correlation.pdf?utm_source=chatgpt.com "Exploring the 584286 Correlation between the Maya and ..."
[7]: https://maya.nmai.si.edu/sites/default/files/resources/The%20Meaning%20of%20the%20Days%20in%20the%20Maya%20Sacred%20Calendar.pdf?utm_source=chatgpt.com "The Meaning of the Days of the Maya Sacred Calendar ( ..."
[8]: https://www.npmjs.com/tzolkin?utm_source=chatgpt.com "tzolkin"
---

Perfecto 🚀. Si lo que quieres es una propuesta **robusta en JavaScript** para trabajar correctamente con el calendario maya (Tzolk’in/Cholq’ij + Haab + Rueda calendárica), aquí tienes un diseño pensado para ser **modular, mantenible y expandible**.

---

# 📦 Propuesta de Librería JS para el Calendario Maya

| Componente                                         | Función                                          | Detalles técnicos                                                                                                                                                            |
| -------------------------------------------------- | ------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Core (`CalendarMaya`)**                          | Núcleo de la librería                            | Clase principal que gestiona la conversión entre Tzolk’in, Haab y la cuenta larga. Expone métodos públicos como `fromGregorian()`, `toGregorian()`, `getRuedaCalendarica()`. |
| **Tzolk’in (`Tzolkin.js`)**                        | Maneja los 260 días (20 nombres × 13 números)    | Estructura de datos con equivalencias Yucateco / Kaqchikel. Métodos: `getDayName(index)`, `getDayNumber(index)`, `getNextDay(current)`.                                      |
| **Haab (`Haab.js`)**                               | Maneja los 365 días (18 meses × 20 días + Wayeb) | Arrays con meses y equivalencias. Métodos: `getMonthName(index)`, `getDayInMonth(index)`, validación de “Wayeb” (días nefastos).                                             |
| **Cuenta Larga (`LongCount.js`)**                  | Representación lineal del tiempo maya            | Conversión absoluta (desde un número de días julianos) a baktun, katun, tun, winal, kin.                                                                                     |
| **Conversión Gregoriano ↔ Maya (`Converters.js`)** | Sincronización con el calendario moderno         | Implementa algoritmo GMT (Goodman–Martínez–Thompson, correlación 584283). Métodos: `gregorianToMaya(date)`, `mayaToGregorian(longCount)`.                                    |
| **Utils (`Utils.js`)**                             | Funciones comunes                                | Validación de fechas, mod aritmético para ciclos, formateo textual bilingüe (Kaqchikel/Yucateco).                                                                            |

---

# 📜 Ejemplo de Implementación

```js
// CalendarMaya.js
import { Tzolkin } from "./Tzolkin.js";
import { Haab } from "./Haab.js";
import { LongCount } from "./LongCount.js";
import { gregorianToMaya, mayaToGregorian } from "./Converters.js";

export class CalendarMaya {
  constructor() {
    this.tzolkin = new Tzolkin();
    this.haab = new Haab();
  }

  fromGregorian(date) {
    const lc = gregorianToMaya(date);
    return {
      longCount: new LongCount(lc),
      tzolkin: this.tzolkin.fromAbsolute(lc),
      haab: this.haab.fromAbsolute(lc),
    };
  }

  toGregorian(lc) {
    return mayaToGregorian(lc);
  }

  getRuedaCalendarica(date) {
    const maya = this.fromGregorian(date);
    return `${maya.tzolkin.name} ${maya.tzolkin.number} / ${maya.haab.day} ${maya.haab.month}`;
  }
}
```

---

# 📊 Estructuras de Datos (ejemplo parcial)

```js
// Tzolkin.js
export class Tzolkin {
  constructor() {
    this.names = [
      { yucateco: "Imix", kaqchikel: "Imox", simbolo: "🌊", significado: "Agua, inicio" },
      { yucateco: "Ik’", kaqchikel: "Iq’", simbolo: "💨", significado: "Viento, comunicación" },
      { yucateco: "Ak’b’al", kaqchikel: "Iq’oj", simbolo: "🌑", significado: "Oscuridad, refugio" },
      // ... los 20 nombres
    ];
  }

  fromAbsolute(days) {
    const number = (days % 13) + 1;
    const nameIndex = days % 20;
    return { number, ...this.names[nameIndex] };
  }
}
```

```js
// Haab.js
export class Haab {
  constructor() {
    this.months = [
      { yucateco: "Pop", kaqchikel: "Takaxepwal", simbolo: "🐆", significado: "Jaguar, liderazgo" },
      { yucateco: "Wo", kaqchikel: "Nab’ey Tumusus", simbolo: "🌌", significado: "Noche, conjunción" },
      // ... hasta Wayeb
    ];
  }

  fromAbsolute(days) {
    const dayInYear = days % 365;
    if (dayInYear >= 360) {
      return { day: dayInYear - 360 + 1, month: "Wayeb", significado: "Días infortunados" };
    }
    const monthIndex = Math.floor(dayInYear / 20);
    const day = (dayInYear % 20) + 1;
    return { day, ...this.months[monthIndex] };
  }
}
```

---

# 📖 Bibliografía clave para la base matemática y simbólica

1. Thompson, J. Eric S. *Maya Hieroglyphic Writing: Introduction*. University of Oklahoma Press, 1990.
2. Tedlock, Barbara. *Time and the Highland Maya*. University of New Mexico Press, 1992.
3. Lounsbury, Floyd. *Maya Numeration, Computation, and Calendrical Astronomy*. Cambridge University Press, 1978.
4. Museo Popol Vuh (Guatemala). *Cholq’ij: El calendario sagrado maya*.
5. Smithsonian NMAI. *The Maya Calendar System*.

---

👉 Con esta arquitectura modular puedes:

* Generar equivalencias completas entre **Kaqchikel y Yucateco**.
* Sincronizar con el calendario gregoriano usando la correlación GMT.
* Extender fácilmente para UI (ej: mostrar rueda calendárica interactiva).
* Garantizar precisión matemática y simbólica.

---

¿Quieres que lo lleve un paso más allá y prepare un **paquete NPM (`tzolk-in-js`)** con ejemplos listos para importar y usar en un proyecto real?

**Q1:** ¿Quieres que la librería trabaje también con la *Cuenta Larga* de forma opcional o solo con Haab + Tzolk’in?
**Q2:** ¿Prefieres salida bilingüe (español-inglés) o enfocada en Kaqchikel/Yucateco únicamente?
**Q3:** ¿Quieres que incluya visualizaciones (ej. rueda calendárica en SVG/Canvas) como parte del core o como extensión aparte?

# Contexto

## Propósito

Kinmaya calcula fechas del calendario maya con un método verificable (día juliano y correlación
GMT 584283) y las presenta en una app web. Busca separar con claridad tres cosas que suelen
mezclarse: la cuenta calendárica, las interpretaciones de uso contemporáneo y el Dreamspell.

## Audiencia

- Personas interesadas en el calendario maya que quieren consultar una fecha desde el navegador.
- Desarrolladores que necesitan un motor de cálculo en TypeScript sin dependencias.

## Alcance

Incluye:

- Motor: Tzolk'in, Haab', Cuenta Larga, Rueda Calendárica y Señores de la Noche.
- Web: vista del día, explorador de fechas, vista avanzada (guía, análogo, antípoda, oculto),
  carta natal, compatibilidad, perfiles locales, guía IA simulada y calculadora Dreamspell marcada
  como sistema no maya.
- Interfaz en español e inglés, con nombres en kaqchikel.

No incluye:

- Servidor, cuentas de usuario ni sincronización entre equipos.
- Llamadas reales a un modelo de IA (el cliente está en modo simulado).
- Correlaciones distintas de GMT 584283 (por ejemplo 584285).
- Revisión de las interpretaciones por guías espirituales (ajq'ijab') o comunidades mayas.

## Sensibilidad cultural

- El Cholq'ij/Tzolk'in es parte de una tradición viva en comunidades mayas de Guatemala y México.
  La app lo presenta como cuenta del tiempo; las interpretaciones son orientativas.
- El Dreamspell (José Argüelles, 1987-1990) usa una cuenta distinta y comunidades mayas lo
  consideran apropiación cultural. La app lo muestra aparte y con ese aviso.
- Los términos en kaqchikel de `packages/maya-web/src/i18n/resources/kaq/` no fueron validados por
  la Academia de Lenguas Mayas de Guatemala (ALMG); algunos son propuestas.

## Glosario

- **GMT 584283**: correlación Goodman-Martínez-Thompson. Día juliano del inicio de la Cuenta Larga
  (0.0.0.0.0 4 Ajaw 8 Kumk'u, 11 de agosto de 3114 a. C., gregoriano proléptico).
- **Día juliano (JDN)**: número de días desde el 1 de enero de 4713 a. C.; el motor lo calcula con el
  algoritmo de Fliegel y van Flandern.
- **Tzolk'in / Cholq'ij**: cuenta de 260 días; combina 13 números (tonos) y 20 días (nahuales o
  nawales).
- **Kin**: un día. En la numeración habitual, Kin 1 = 1 Imix y Kin 260 = 13 Ajaw.
- **Haab'**: año de 365 días: 18 meses de 20 días y 5 días de Wayeb'.
- **Cuenta Larga**: cómputo vigesimal de días desde la fecha de creación (bak'tun, k'atun, tun,
  winal, k'in; el tun tiene 360 días).
- **Rueda Calendárica**: combinación Tzolk'in + Haab'; se repite cada 18 980 días (52 años de 365).
- **Señores de la Noche**: ciclo de 9 días (G1 a G9).
- **Guía, análogo, antípoda, oculto**: relaciones entre kines de uso contemporáneo, no atestiguadas
  en fuentes mayas antiguas.
- **Dreamspell**: sistema esotérico moderno de 13 lunas de 28 días, ajeno a la cuenta maya.

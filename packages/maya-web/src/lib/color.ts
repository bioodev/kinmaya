// Utilidades de contraste (WCAG 2.x). Los colores de los sellos/kin son contenido y no se
// cambian: lo que se ajusta es el color del texto que se pinta con ellos o sobre ellos.

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace('#', '')
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h
  const n = parseInt(full, 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

function rgbToHex([r, g, b]: [number, number, number]): string {
  return '#' + [r, g, b].map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')
}

function luminance([r, g, b]: [number, number, number]): number {
  const [R, G, B] = [r, g, b].map((v) => {
    const c = v / 255
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
  })
  return 0.2126 * R + 0.7152 * G + 0.0722 * B
}

export function contrastRatio(a: string, b: string): number {
  const la = luminance(hexToRgb(a))
  const lb = luminance(hexToRgb(b))
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05)
}

/** Texto negro o blanco, el que mejor contraste dé sobre `background`. */
export function onColor(background: string): '#000000' | '#ffffff' {
  return contrastRatio(background, '#000000') >= contrastRatio(background, '#ffffff')
    ? '#000000'
    : '#ffffff'
}

// Fondo de las tarjetas (--card) en cada tema
const CARD_BG = { dark: '#19202e', light: '#ffffff' } as const

/**
 * Devuelve `color` o, si no alcanza `min`:1 sobre el fondo de tarjeta del tema, el color
 * mezclado hacia blanco (oscuro) o negro (claro) hasta lograrlo.
 */
export function readableOnCard(color: string, theme: 'dark' | 'light', min = 4.5): string {
  const bg = CARD_BG[theme]
  if (contrastRatio(color, bg) >= min) return color
  const target: [number, number, number] = theme === 'dark' ? [255, 255, 255] : [0, 0, 0]
  const base = hexToRgb(color)
  for (let t = 0.05; t <= 1; t += 0.05) {
    const mixed = base.map((v, i) => v + (target[i] - v) * t) as [number, number, number]
    const hex = rgbToHex(mixed)
    if (contrastRatio(hex, bg) >= min) return hex
  }
  return rgbToHex(target)
}

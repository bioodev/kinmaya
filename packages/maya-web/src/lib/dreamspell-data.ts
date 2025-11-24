/**
 * @fileoverview Dreamspell data constants
 * @description Base data for Dreamspell system (NOT authentic Maya calendar)
 * WARNING: This is José Argüelles' 1990 invention, not traditional Maya calendar
 */

import type {
  DreamspellSeal,
  DreamspellTone,
  DreamspellEducation
} from '../types/dreamspell';

// 20 Sellos Solares del Dreamspell (NO MAYA AUTÉNTICO)
export const DREAMSPELL_SEALS: DreamspellSeal[] = [
  {
    id: 1,
    name: "Dragón Rojo",
    originalName: "Red Dragon",
    color: "rojo",
    meaning: "Nacimiento",
    description: "Energía primordial, fuerza vital, inicio, nacimiento",
    element: "Fuego",
    archetype: "El iniciador"
  },
  {
    id: 2,
    name: "Viento Blanco",
    originalName: "White Wind",
    color: "blanco",
    meaning: "Espíritu",
    description: "Comunicación, espíritu, respiración, cambio",
    element: "Aire",
    archetype: "El comunicador"
  },
  {
    id: 3,
    name: "Noche Azul",
    originalName: "Blue Night",
    color: "azul",
    meaning: "Abundancia",
    description: "Sueños, intuición, misterio, lo oculto",
    element: "Agua",
    archetype: "El soñador"
  },
  {
    id: 4,
    name: "Semilla Amarilla",
    originalName: "Yellow Seed",
    color: "amarillo",
    meaning: "Florecimiento",
    description: "Fertilidad, crecimiento, potencial, nuevas ideas",
    element: "Tierra",
    archetype: "El germinador"
  },
  {
    id: 5,
    name: "Serpiente Roja",
    originalName: "Red Serpent",
    color: "rojo",
    meaning: "Fuerza Vital",
    description: "Energía vital, instinto, supervivencia, transformación",
    element: "Fuego",
    archetype: "El superviviente"
  },
  {
    id: 6,
    name: "Enlazador de Mundos Blanco",
    originalName: "White World-Bridger",
    color: "blanco",
    meaning: "Muerte",
    description: "Equilibrio, ritmo, patrones, tejido de la vida",
    element: "Aire",
    archetype: "El ecualizador"
  },
  {
    id: 7,
    name: "Mano Azul",
    originalName: "Blue Hand",
    color: "azul",
    meaning: "Realización",
    description: "Destino, acción, creación, habilidad manual",
    element: "Agua",
    archetype: "El sanador"
  },
  {
    id: 8,
    name: "Estrella Amarilla",
    originalName: "Yellow Star",
    color: "amarillo",
    meaning: "Elegancia",
    description: "Luz, belleza, arte, inspiración",
    element: "Tierra",
    archetype: "El artista"
  },
  {
    id: 9,
    name: "Luna Roja",
    originalName: "Red Moon",
    color: "rojo",
    meaning: "Purificación",
    description: "Emoción, fluidez, purificación, ciclos lunares",
    element: "Fuego",
    archetype: "El purificador"
  },
  {
    id: 10,
    name: "Perro Blanco",
    originalName: "White Dog",
    color: "blanco",
    meaning: "Amor",
    description: "Lealtad, amor incondicional, guía, protección",
    element: "Aire",
    archetype: "El compañero"
  },
  {
    id: 11,
    name: "Mono Azul",
    originalName: "Blue Monkey",
    color: "azul",
    meaning: "Magia",
    description: "Jugueteo, curiosidad, aprendizaje, evolución",
    element: "Agua",
    archetype: "El mago"
  },
  {
    id: 12,
    name: "Humano Amarillo",
    originalName: "Yellow Human",
    color: "amarillo",
    meaning: "Libre Albedrío",
    description: "Sabiduría, inteligencia, libre albedrío, influencia",
    element: "Tierra",
    archetype: "El sabio"
  },
  {
    id: 13,
    name: "Caminante del Cielo Rojo",
    originalName: "Red Skywalker",
    color: "rojo",
    meaning: "Espacio",
    description: "Exploración, aventura, descubrimiento, expansión",
    element: "Fuego",
    archetype: "El explorador"
  },
  {
    id: 14,
    name: "Mago Blanco",
    originalName: "White Wizard",
    color: "blanco",
    meaning: "Atemporalidad",
    description: "Magia, poder, transformación, manifestación",
    element: "Aire",
    archetype: "El encantador"
  },
  {
    id: 15,
    name: "Águila Azul",
    originalName: "Blue Eagle",
    color: "azul",
    meaning: "Visión",
    description: "Visión, libertad, perspectiva, elevación",
    element: "Agua",
    archetype: "El visionario"
  },
  {
    id: 16,
    name: "Guerrero Amarillo",
    originalName: "Yellow Warrior",
    color: "amarillo",
    meaning: "Inteligencia",
    description: "Fuerza, coraje, lucha, determinación",
    element: "Tierra",
    archetype: "El guerrero"
  },
  {
    id: 17,
    name: "Tierra Roja",
    originalName: "Red Earth",
    color: "rojo",
    meaning: "Navegación",
    description: "Estabilidad, fertilidad, abundancia, conexión con la naturaleza",
    element: "Fuego",
    archetype: "El navegador"
  },
  {
    id: 18,
    name: "Espejo Blanco",
    originalName: "White Mirror",
    color: "blanco",
    meaning: "Infinidad",
    description: "Reflejo, verdad, claridad, autoconocimiento",
    element: "Aire",
    archetype: "El reflector"
  },
  {
    id: 19,
    name: "Tormenta Azul",
    originalName: "Blue Storm",
    color: "azul",
    meaning: "Autogeneración",
    description: "Energía, poder, purificación, renovación",
    element: "Agua",
    archetype: "El catalizador"
  },
  {
    id: 20,
    name: "Sol Amarillo",
    originalName: "Yellow Sun",
    color: "amarillo",
    meaning: "Fuego Universal",
    description: "Luz, vida, energía solar, vitalidad",
    element: "Tierra",
    archetype: "El iluminador"
  }
];

// 13 Tonos Galácticos del Dreamspell (NO MAYA AUTÉNTICO)
export const DREAMSPELL_TONES: DreamspellTone[] = [
  {
    id: 1,
    name: "Magnético",
    originalName: "Magnetic",
    meaning: "Propósito",
    description: "Unificar, atraer, propósito",
    function: "Unificar",
    question: "¿Cuál es mi propósito?"
  },
  {
    id: 2,
    name: "Lunar",
    originalName: "Lunar",
    meaning: "Desafío",
    description: "Polarizar, estabilizar, desafío",
    function: "Polarizar",
    question: "¿Cuál es mi desafío?"
  },
  {
    id: 3,
    name: "Eléctrico",
    originalName: "Electric",
    meaning: "Servicio",
    description: "Activar, vincular, servicio",
    function: "Activar",
    question: "¿Cómo sirvo mejor?"
  },
  {
    id: 4,
    name: "Autoexistente",
    originalName: "Self-Existing",
    meaning: "Forma",
    description: "Definir, medir, forma",
    function: "Definir",
    question: "¿Cuál es mi forma?"
  },
  {
    id: 5,
    name: "Entonado",
    originalName: "Overtone",
    meaning: "Radiancia",
    description: "Empoderar, comandar, radiancia",
    function: "Empoderar",
    question: "¿Cómo me empodero?"
  },
  {
    id: 6,
    name: "Rítmico",
    originalName: "Rhythmic",
    meaning: "Igualdad",
    description: "Organizar, equilibrar, igualdad",
    function: "Organizar",
    question: "¿Cómo organizo para equilibrar?"
  },
  {
    id: 7,
    name: "Resonante",
    originalName: "Resonant",
    meaning: "Sintonización",
    description: "Canalizar, inspirar, sintonización",
    function: "Canalizar",
    question: "¿Cómo sintonizo?"
  },
  {
    id: 8,
    name: "Galáctico",
    originalName: "Galactic",
    meaning: "Integridad",
    description: "Armonizar, modelar, integridad",
    function: "Armonizar",
    question: "¿Vivo lo que creo?"
  },
  {
    id: 9,
    name: "Solar",
    originalName: "Solar",
    meaning: "Intención",
    description: "Pulsar, realizar, intención",
    function: "Pulsar",
    question: "¿Cómo alcanzo mi propósito?"
  },
  {
    id: 10,
    name: "Planetario",
    originalName: "Planetary",
    meaning: "Manifestación",
    description: "Perfeccionar, producir, manifestación",
    function: "Perfeccionar",
    question: "¿Cómo perfecciono lo que hago?"
  },
  {
    id: 11,
    name: "Espectral",
    originalName: "Spectral",
    meaning: "Liberación",
    description: "Disolver, liberar, liberación",
    function: "Disolver",
    question: "¿Cómo libero y dejo ir?"
  },
  {
    id: 12,
    name: "Cristal",
    originalName: "Crystal",
    meaning: "Cooperación",
    description: "Dedicar, universalizar, cooperación",
    function: "Dedicar",
    question: "¿Cómo me dedico al todo?"
  },
  {
    id: 13,
    name: "Cósmico",
    originalName: "Cosmic",
    meaning: "Presencia",
    description: "Trascender, perdurar, presencia",
    function: "Trascender",
    question: "¿Cómo trasciedo?"
  }
];

// Información educativa simplificada sobre el Dreamspell
export const DREAMSPELL_EDUCATION: DreamspellEducation = {
  warnings: [
    "NO es calendario maya auténtico",
    "Inventado por José Argüelles en 1990",
    "Rechazado por comunidades mayas",
    "Apropiación cultural sin base histórica"
  ],
  history: {
    creator: "José Argüelles (no maya)",
    year: 1990,
    context: "Movimiento New Age",
    inspiration: "Reinterpretación libre de símbolos mayas"
  },
  differences: [
    {
      aspect: "Origen",
      maya: "Ancestral (2000+ años)",
      dreamspell: "Inventado en 1990",
      impact: "Sin autenticidad cultural"
    },
    {
      aspect: "Validación",
      maya: "GMT 584,283 académica",
      dreamspell: "Sin base científica",
      impact: "Resultados diferentes"
    },
    {
      aspect: "Uso",
      maya: "Ceremonial vigente",
      dreamspell: "Comercial New Age",
      impact: "Trivialización"
    }
  ],
  criticisms: [
    {
      category: "cultural",
      title: "Apropiación Cultural",
      description: "Usa símbolos sagrados mayas sin comprensión cultural",
      source: "Comunidades mayas"
    },
    {
      category: "academic",
      title: "Sin Validación",
      description: "No tiene base arqueológica ni astronómica",
      source: "Mayanistas académicos"
    }
  ],
  authenticity: {
    isAuthentic: false,
    reasons: [
      "Creado por no maya en 1990",
      "No respeta tradición cultural",
      "Sin validación científica",
      "Rechazado por mayas contemporáneos"
    ],
    culturalImpact: "Confunde sobre el verdadero calendario maya y comercializa espiritualidad indígena"
  }
};

// Punto de referencia para cálculos Dreamspell
// Nota: Este es el sistema inventado por Argüelles, NO correlación maya auténtica
export const DREAMSPELL_REFERENCE_DATE = new Date(1987, 6, 26); // 26 de julio de 1987
export const DREAMSPELL_REFERENCE_KIN = 34; // Mago Blanco Galáctico según Argüelles

// Función para obtener sello por ID
export function getDreamspellSeal(id: number): DreamspellSeal | undefined {
  return DREAMSPELL_SEALS.find(seal => seal.id === id);
}

// Función para obtener tono por ID
export function getDreamspellTone(id: number): DreamspellTone | undefined {
  return DREAMSPELL_TONES.find(tone => tone.id === id);
}
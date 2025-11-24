import { MayaEngine } from '@kinmaya/maya-engine'

export interface NatalChartData {
  centralKin: MayaDate
  guideKin: MayaDate
  challengeKin: MayaDate
  hiddenKin: MayaDate
  supportKin: MayaDate
  birthdayDate: Date
  kinNumber: number
}

interface MayaDate {
  tzolkin: {
    tone: number
    nahual: string
    dayInCycle: number
    color: string
    direction: string
    element: string
  }
  haab: {
    day: number
    month: string
    dayInYear: number
    isWayeb: boolean
  }
  longCount: any
  lordOfNight: any
}

export class MayaNatalChartCalculator {
  private engine: MayaEngine

  constructor() {
    this.engine = new MayaEngine({ enableCache: true })
  }

  /**
   * Calculate complete natal chart for a birth date
   */
  calculateNatalChart(birthDate: Date): NatalChartData {
    const centralMaya = this.engine.calculateMayaDate(birthDate)
    const central = centralMaya.result
    
    // Calculate Kin number (1-260 based on Tzolk'in position)
    const kinNumber = central.tzolkin.dayInCycle

    // Calculate guide kin (tone + 1, same nahual, wrapping at 13)
    const guideTone = central.tzolkin.tone === 13 ? 1 : central.tzolkin.tone + 1
    const guideKin = this.findKinByToneAndNahual(guideTone, central.tzolkin.nahual)

    // Calculate challenge kin (tone - 1, same nahual, wrapping at 1)
    const challengeTone = central.tzolkin.tone === 1 ? 13 : central.tzolkin.tone - 1
    const challengeKin = this.findKinByToneAndNahual(challengeTone, central.tzolkin.nahual)

    // Calculate hidden kin (14 - tone, opposite nahual)
    const hiddenTone = 14 - central.tzolkin.tone
    const hiddenNahualIndex = (central.tzolkin.nahualIndex + 10) % 20 // Opposite position
    const hiddenNahual = this.getNahualByIndex(hiddenNahualIndex)
    const hiddenKin = this.findKinByToneAndNahual(hiddenTone, hiddenNahual)

    // Calculate support kin (antipode - opposite in Tzolk'in wheel)
    const supportDayInCycle = ((central.tzolkin.dayInCycle + 130 - 1) % 260) + 1
    const supportKin = this.findKinByDayInCycle(supportDayInCycle)

    return {
      centralKin: central,
      guideKin: guideKin.result,
      challengeKin: challengeKin.result,
      hiddenKin: hiddenKin.result,
      supportKin: supportKin.result,
      birthdayDate: birthDate,
      kinNumber
    }
  }

  /**
   * Find Kin by tone and nahual combination
   */
  private findKinByToneAndNahual(tone: number, nahual: string): { result: MayaDate } {
    // Find the day in cycle that corresponds to this tone and nahual
    const nahualIndex = this.getNahualIndex(nahual)
    
    // Calculate the day in cycle using Tzolk'in math
    // Day in cycle = ((tone - 1) * 20 + nahualIndex) % 260 + 1
    let dayInCycle = 1
    for (let day = 1; day <= 260; day++) {
      const testTone = ((day - 1) % 13) + 1
      const testNahualIndex = (day - 1) % 20
      
      if (testTone === tone && testNahualIndex === nahualIndex) {
        dayInCycle = day
        break
      }
    }

    return this.findKinByDayInCycle(dayInCycle)
  }

  /**
   * Find Kin by day in Tzolk'in cycle (1-260)
   */
  private findKinByDayInCycle(dayInCycle: number): { result: MayaDate } {
    // We need to find a date that results in this Tzolk'in position
    // Using today as base and adjusting
    const today = new Date()
    const todayMaya = this.engine.calculateMayaDate(today)
    const todayDayInCycle = todayMaya.result.tzolkin.dayInCycle
    
    // Calculate offset needed
    let offset = dayInCycle - todayDayInCycle
    if (offset <= 0) {
      offset += 260 // Go to next occurrence
    }
    
    // Calculate target date
    const targetDate = new Date(today)
    targetDate.setDate(targetDate.getDate() + offset)
    
    return this.engine.calculateMayaDate(targetDate)
  }

  /**
   * Get nahual name by index (0-19)
   */
  private getNahualByIndex(index: number): string {
    const nahuales = [
      'IMIX', 'IK', 'AKBAL', 'KAN', 'CHICCHAN', 'KIMI', 'MANIK', 'LAMAT',
      'MULUC', 'OK', 'CHUEN', 'EB', 'BEN', 'IX', 'MEN', 'KIB',
      'KABAN', 'ETZNAB', 'KAWAK', 'AJAW'
    ]
    return nahuales[index] || 'IMIX'
  }

  /**
   * Get nahual index by name
   */
  private getNahualIndex(nahual: string): number {
    const nahuales = [
      'IMIX', 'IK', 'AKBAL', 'KAN', 'CHICCHAN', 'KIMI', 'MANIK', 'LAMAT',
      'MULUC', 'OK', 'CHUEN', 'EB', 'BEN', 'IX', 'MEN', 'KIB',
      'KABAN', 'ETZNAB', 'KAWAK', 'AJAW'
    ]
    return nahuales.indexOf(nahual)
  }

  /**
   * Get traditional meaning for a Kin
   */
  getKinMeaning(mayaDate: MayaDate): {
    nahualMeaning: string
    toneMeaning: string
    combinedMeaning: string
    lifeGuidance: string
  } {
    const nahualMeanings: Record<string, string> = {
      'IMIX': 'Crocodile - Primordial waters, creation, nurturing mother energy',
      'IK': 'Wind - Communication, spirit, divine breath',
      'AKBAL': 'Night - Introspection, mystery, inner knowledge',
      'KAN': 'Seed - Potential, fertility, new beginnings',
      'CHICCHAN': 'Serpent - Life force, kundalini, transformation',
      'KIMI': 'Death - Transformation, renewal, letting go',
      'MANIK': 'Deer - Leadership, nobility, grace',
      'LAMAT': 'Rabbit/Venus - Abundance, art, beauty',
      'MULUC': 'Water - Emotions, purification, flow',
      'OK': 'Dog - Loyalty, spiritual guide, protection',
      'CHUEN': 'Monkey - Art, creativity, playfulness',
      'EB': 'Road - Destiny, responsibility, path',
      'BEN': 'Reed - Home, authority, stability',
      'IX': 'Jaguar - Shamanism, magic, night power',
      'MEN': 'Eagle - Vision, spirituality, higher perspective',
      'KIB': 'Owl - Wisdom, forgiveness, patience',
      'KABAN': 'Earth - Thought, synchronicity, grounding',
      'ETZNAB': 'Flint - Truth, cutting illusions, clarity',
      'KAWAK': 'Storm - Purification, change, cleansing',
      'AJAW': 'Lord/Sun - Illumination, mastery, leadership'
    }

    const toneMeanings: Record<number, string> = {
      1: 'Unity - Initiation, new beginnings, purpose',
      2: 'Duality - Polarization, choice, balance',
      3: 'Rhythm - Service, bonding, cooperation',
      4: 'Measure - Definition, form, stability',
      5: 'Radiance - Center, core, empowerment',
      6: 'Flow - Rhythm, balance, equality',
      7: 'Resonance - Attunement, channel, mystical',
      8: 'Galactic - Harmony, model, integrity',
      9: 'Solar - Intention, completion, patience',
      10: 'Planetary - Manifestation, production, perfection',
      11: 'Spectral - Liberation, dissolution, release',
      12: 'Crystal - Dedication, cooperation, universalization',
      13: 'Cosmic - Transcendence, presence, endurance'
    }

    const nahualMeaning = nahualMeanings[mayaDate.tzolkin.nahual] || 'Unknown energy'
    const toneMeaning = toneMeanings[mayaDate.tzolkin.tone] || 'Unknown tone'
    
    const combinedMeaning = `${toneMeaning.split(' - ')[0]} ${mayaDate.tzolkin.nahual} brings the energy of ${nahualMeaning.split(' - ')[1]}`
    
    const lifeGuidance = this.generateLifeGuidance(mayaDate.tzolkin.nahual, mayaDate.tzolkin.tone)

    return {
      nahualMeaning,
      toneMeaning,
      combinedMeaning,
      lifeGuidance
    }
  }

  /**
   * Generate personalized life guidance based on Kin
   */
  private generateLifeGuidance(nahual: string, tone: number): string {
    const guidance: Record<string, string[]> = {
      'IMIX': [
        'Nurture your creative potential and trust your intuition',
        'Be the source of support and nourishment for others',
        'Connect with the primordial waters of creation within you'
      ],
      'IK': [
        'Develop your communication skills and share your wisdom',
        'Be a bridge between the spiritual and material worlds',
        'Trust in the power of your words and breath'
      ],
      'AKBAL': [
        'Embrace introspection and inner knowledge',
        'Find wisdom in solitude and meditation',
        'Trust the mysteries that unfold in darkness'
      ],
      // Add more guidance for other nahuales...
    }

    const nahualGuidance = guidance[nahual] || ['Follow your inner wisdom']
    const toneIndex = Math.min(tone - 1, nahualGuidance.length - 1)
    
    return nahualGuidance[toneIndex] || nahualGuidance[0]
  }
}
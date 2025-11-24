import { MayaEngine } from '@kinmaya/maya-engine'

export interface CompatibilityResult {
  score: number // 0-100
  category: 'Excellent' | 'Very Good' | 'Good' | 'Moderate' | 'Challenging'
  description: string
  strengths: string[]
  challenges: string[]
  advice: string
  harmonic: number
  kinRelationship: string
}

export interface KinData {
  tone: number
  nahual: string
  nahualIndex: number
  kinNumber: number
  color: string
  direction: string
  element: string
}

export class MayaCompatibilityCalculator {
  private engine: MayaEngine

  constructor() {
    this.engine = new MayaEngine({ enableCache: true })
  }

  /**
   * Calculate compatibility between two birth dates
   */
  calculateCompatibility(birthDate1: string, birthDate2: string): CompatibilityResult {
    const maya1 = this.engine.calculateMayaDate(new Date(birthDate1))
    const maya2 = this.engine.calculateMayaDate(new Date(birthDate2))

    const kin1: KinData = {
      tone: maya1.result.tzolkin.tone,
      nahual: maya1.result.tzolkin.nahual,
      nahualIndex: maya1.result.tzolkin.nahualIndex,
      kinNumber: maya1.result.tzolkin.dayInCycle,
      color: maya1.result.tzolkin.color,
      direction: maya1.result.tzolkin.direction,
      element: maya1.result.tzolkin.element
    }

    const kin2: KinData = {
      tone: maya2.result.tzolkin.tone,
      nahual: maya2.result.tzolkin.nahual,
      nahualIndex: maya2.result.tzolkin.nahualIndex,
      kinNumber: maya2.result.tzolkin.dayInCycle,
      color: maya2.result.tzolkin.color,
      direction: maya2.result.tzolkin.direction,
      element: maya2.result.tzolkin.element
    }

    return this.analyzeCompatibility(kin1, kin2)
  }

  /**
   * Analyze compatibility between two Kin energies
   */
  private analyzeCompatibility(kin1: KinData, kin2: KinData): CompatibilityResult {
    // Calculate various compatibility factors
    const toneHarmony = this.calculateToneHarmony(kin1.tone, kin2.tone)
    const nahualHarmony = this.calculateNahualHarmony(kin1.nahualIndex, kin2.nahualIndex)
    const colorHarmony = this.calculateColorHarmony(kin1.color, kin2.color)
    const elementHarmony = this.calculateElementHarmony(kin1.element, kin2.element)
    const kinDistance = this.calculateKinDistance(kin1.kinNumber, kin2.kinNumber)

    // Weight the different factors
    const baseScore = (
      toneHarmony * 0.25 +
      nahualHarmony * 0.30 +
      colorHarmony * 0.20 +
      elementHarmony * 0.15 +
      kinDistance * 0.10
    )

    // Apply special relationship bonuses
    const relationshipBonus = this.getRelationshipBonus(kin1.kinNumber, kin2.kinNumber)
    const finalScore = Math.min(100, Math.max(0, baseScore + relationshipBonus))

    const category = this.getCompatibilityCategory(finalScore)
    const kinRelationship = this.getKinRelationship(kin1.kinNumber, kin2.kinNumber)
    const harmonic = this.calculateHarmonic(kin1.kinNumber, kin2.kinNumber)

    return {
      score: Math.round(finalScore),
      category,
      description: this.generateDescription(category, kin1, kin2),
      strengths: this.generateStrengths(kin1, kin2, finalScore),
      challenges: this.generateChallenges(kin1, kin2, finalScore),
      advice: this.generateAdvice(category, kin1, kin2),
      harmonic,
      kinRelationship
    }
  }

  private calculateToneHarmony(tone1: number, tone2: number): number {
    const toneDiff = Math.abs(tone1 - tone2)
    
    // Same tone = high harmony
    if (toneDiff === 0) return 95
    
    // Complementary tones (sum to 14)
    if (tone1 + tone2 === 14) return 90
    
    // Harmonic intervals
    if (toneDiff === 1 || toneDiff === 12) return 75 // Adjacent
    if (toneDiff === 2 || toneDiff === 11) return 70 // Second
    if (toneDiff === 3 || toneDiff === 10) return 65 // Third
    if (toneDiff === 4 || toneDiff === 9) return 60  // Fourth
    if (toneDiff === 5 || toneDiff === 8) return 55  // Fifth
    if (toneDiff === 6 || toneDiff === 7) return 50  // Sixth/Seventh

    return 50
  }

  private calculateNahualHarmony(nahual1: number, nahual2: number): number {
    const nahualDiff = Math.abs(nahual1 - nahual2)
    
    // Same nahual = very high harmony
    if (nahualDiff === 0) return 100
    
    // Opposite nahuales (10 positions apart)
    if (nahualDiff === 10) return 85
    
    // Harmonic nahuales
    if (nahualDiff === 5 || nahualDiff === 15) return 80 // Quintile
    if (nahualDiff === 4 || nahualDiff === 16) return 75 // Square
    if (nahualDiff === 3 || nahualDiff === 17) return 70 // Trine
    if (nahualDiff === 2 || nahualDiff === 18) return 65 // Sextile
    if (nahualDiff === 1 || nahualDiff === 19) return 60 // Adjacent

    return 50
  }

  private calculateColorHarmony(color1: string, color2: string): number {
    const colorCompatibility: Record<string, Record<string, number>> = {
      'RED': { 'RED': 90, 'WHITE': 75, 'BLUE': 60, 'YELLOW': 85 },
      'WHITE': { 'RED': 75, 'WHITE': 90, 'BLUE': 85, 'YELLOW': 60 },
      'BLUE': { 'RED': 60, 'WHITE': 85, 'BLUE': 90, 'YELLOW': 75 },
      'YELLOW': { 'RED': 85, 'WHITE': 60, 'BLUE': 75, 'YELLOW': 90 }
    }

    return colorCompatibility[color1]?.[color2] || 50
  }

  private calculateElementHarmony(element1: string, element2: string): number {
    const elementCompatibility: Record<string, Record<string, number>> = {
      'FIRE': { 'FIRE': 85, 'AIR': 90, 'WATER': 40, 'EARTH': 60 },
      'AIR': { 'FIRE': 90, 'AIR': 85, 'WATER': 60, 'EARTH': 40 },
      'WATER': { 'FIRE': 40, 'AIR': 60, 'WATER': 85, 'EARTH': 90 },
      'EARTH': { 'FIRE': 60, 'AIR': 40, 'WATER': 90, 'EARTH': 85 }
    }

    return elementCompatibility[element1]?.[element2] || 50
  }

  private calculateKinDistance(kin1: number, kin2: number): number {
    const distance = Math.abs(kin1 - kin2)
    const circularDistance = Math.min(distance, 260 - distance)
    
    // Closer Kins have higher harmony
    return Math.max(0, 100 - (circularDistance / 130) * 50)
  }

  private getRelationshipBonus(kin1: number, kin2: number): number {
    const distance = Math.abs(kin1 - kin2)
    
    // Special relationships get bonuses
    if (distance === 0) return 10 // Same Kin
    if (distance === 130 || distance === 130) return 15 // Antipode/Polar
    if (distance === 65 || distance === 195) return 10 // Occult/Hidden
    if (distance === 52 || distance === 208) return 8  // Guide
    if (distance === 104 || distance === 156) return 8 // Analog
    
    return 0
  }

  private getCompatibilityCategory(score: number): 'Excellent' | 'Very Good' | 'Good' | 'Moderate' | 'Challenging' {
    if (score >= 85) return 'Excellent'
    if (score >= 70) return 'Very Good'
    if (score >= 55) return 'Good'
    if (score >= 40) return 'Moderate'
    return 'Challenging'
  }

  private getKinRelationship(kin1: number, kin2: number): string {
    const distance = Math.abs(kin1 - kin2)
    
    if (distance === 0) return 'Identical Kin'
    if (distance === 130) return 'Antipode/Polar Kin'
    if (distance === 65 || distance === 195) return 'Occult/Hidden Kin'
    if (distance === 52 || distance === 208) return 'Guide Kin'
    if (distance === 104 || distance === 156) return 'Analog Kin'
    
    const circularDistance = Math.min(distance, 260 - distance)
    if (circularDistance <= 13) return 'Adjacent Kin'
    if (circularDistance <= 26) return 'Nearby Kin'
    if (circularDistance <= 52) return 'Harmonic Kin'
    
    return 'Distant Kin'
  }

  private calculateHarmonic(kin1: number, kin2: number): number {
    // Simplified harmonic calculation based on mathematical relationship
    const gcd = (a: number, b: number): number => b === 0 ? a : gcd(b, a % b)
    return gcd(kin1, kin2)
  }

  private generateDescription(category: string, kin1: KinData, kin2: KinData): string {
    const descriptions: Record<string, string> = {
      'Excellent': `This is an exceptional energetic match! ${kin1.tone} ${kin1.nahual} and ${kin2.tone} ${kin2.nahual} create a powerful synergy that supports mutual growth and understanding.`,
      'Very Good': `This is a very harmonious pairing. ${kin1.tone} ${kin1.nahual} and ${kin2.tone} ${kin2.nahual} complement each other well and can build a strong, supportive relationship.`,
      'Good': `This pairing shows good potential. ${kin1.tone} ${kin1.nahual} and ${kin2.tone} ${kin2.nahual} have complementary energies that can work well together with mutual understanding.`,
      'Moderate': `This relationship requires conscious effort. ${kin1.tone} ${kin1.nahual} and ${kin2.tone} ${kin2.nahual} have different approaches that can either create balance or tension.`,
      'Challenging': `This pairing presents significant learning opportunities. ${kin1.tone} ${kin1.nahual} and ${kin2.tone} ${kin2.nahual} have contrasting energies that require patience and understanding.`
    }

    return descriptions[category] || descriptions['Moderate']
  }

  private generateStrengths(kin1: KinData, kin2: KinData, score: number): string[] {
    const strengths: string[] = []

    if (kin1.color === kin2.color) {
      strengths.push('Shared directional energy creates natural understanding')
    }

    if (kin1.tone === kin2.tone) {
      strengths.push('Identical tone creates rhythmic harmony')
    }

    if (Math.abs(kin1.tone - kin2.tone) === 1) {
      strengths.push('Adjacent tones provide complementary support')
    }

    if (kin1.element === kin2.element) {
      strengths.push('Same elemental energy fosters deep connection')
    }

    if (score >= 80) {
      strengths.push('Natural telepathic connection and intuitive understanding')
      strengths.push('Mutual empowerment and spiritual growth')
    }

    if (score >= 60) {
      strengths.push('Good communication and emotional resonance')
      strengths.push('Ability to inspire and motivate each other')
    }

    return strengths
  }

  private generateChallenges(kin1: KinData, kin2: KinData, score: number): string[] {
    const challenges: string[] = []

    if (score < 40) {
      challenges.push('May require extra effort to understand each other\'s perspectives')
      challenges.push('Different approaches to life may create initial friction')
    }

    if (score < 60) {
      challenges.push('Need for patience and open communication')
      challenges.push('Potential for misunderstandings without conscious effort')
    }

    if (kin1.color !== kin2.color) {
      challenges.push('Different directional energies require balance and respect')
    }

    const toneDiff = Math.abs(kin1.tone - kin2.tone)
    if (toneDiff >= 6) {
      challenges.push('Contrasting rhythmic patterns may require adjustment')
    }

    return challenges
  }

  private generateAdvice(category: string, kin1: KinData, kin2: KinData): string {
    const adviceByCategory: Record<string, string> = {
      'Excellent': 'Embrace this natural harmony while remaining conscious of each other\'s individual growth paths. Use your strong connection to support shared goals and spiritual development.',
      
      'Very Good': 'Nurture this positive connection through regular communication and shared experiences. Honor each other\'s unique gifts while building on your natural compatibility.',
      
      'Good': 'Focus on building trust and understanding. Take time to appreciate each other\'s different perspectives and find common ground for mutual growth.',
      
      'Moderate': 'Practice patience and active listening. Look for ways to bridge your differences and create balance. Focus on learning from each other\'s contrasting approaches.',
      
      'Challenging': 'Approach this relationship as a powerful learning opportunity. Embrace the growth that comes from working with contrasting energies. Communicate openly about your needs and perspectives.'
    }

    return adviceByCategory[category] || adviceByCategory['Moderate']
  }
}
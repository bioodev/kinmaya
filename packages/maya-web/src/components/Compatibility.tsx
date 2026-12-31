import { useState } from 'react'
import { MayaCompatibilityCalculator, CompatibilityResult } from '@/lib/maya-compatibility'
import { useKinCalculations } from '@/hooks/useDatabase'
import { Heart, Users, TrendingUp, AlertTriangle, CheckCircle } from 'lucide-react'
import { formatDate } from '@/lib/utils'
import { BirthDatePicker } from '@/components/ui/birth-date-picker'

export function Compatibility() {
  const [calculator] = useState(() => new MayaCompatibilityCalculator())
  const { calculations } = useKinCalculations()
  
  const [selectedDate1, setSelectedDate1] = useState<Date | undefined>(undefined)
  const [selectedDate2, setSelectedDate2] = useState<Date | undefined>(undefined)
  const [selectedProfile1, setSelectedProfile1] = useState('')
  const [selectedProfile2, setSelectedProfile2] = useState('')
  const [result, setResult] = useState<CompatibilityResult | null>(null)
  const [loading, setLoading] = useState(false)

  const calculateCompatibility = async () => {
    const date1 = selectedProfile1 || (selectedDate1 ? selectedDate1.toISOString().split('T')[0] : '')
    const date2 = selectedProfile2 || (selectedDate2 ? selectedDate2.toISOString().split('T')[0] : '')
    
    if (!date1 || !date2) return

    setLoading(true)
    try {
      const compatibility = calculator.calculateCompatibility(date1, date2)
      setResult(compatibility)
    } catch (error) {
      console.error('Error calculating compatibility:', error)
    } finally {
      setLoading(false)
    }
  }

  const getScoreColor = (score: number): string => {
    if (score >= 85) return 'text-green-600'
    if (score >= 70) return 'text-blue-600'
    if (score >= 55) return 'text-yellow-600'
    if (score >= 40) return 'text-orange-600'
    return 'text-red-600'
  }

  const getScoreIcon = (score: number) => {
    if (score >= 70) return <CheckCircle className="w-5 h-5 text-green-600" />
    if (score >= 40) return <TrendingUp className="w-5 h-5 text-yellow-600" />
    return <AlertTriangle className="w-5 h-5 text-red-600" />
  }

  const getCategoryDescription = (category: string): string => {
    const descriptions = {
      'Excellent': 'A truly exceptional match with natural harmony and deep understanding.',
      'Very Good': 'A strong, supportive connection with great potential for growth.',
      'Good': 'A positive pairing with good compatibility and mutual respect.',
      'Moderate': 'A balanced relationship that requires conscious effort and understanding.',
      'Challenging': 'A relationship that offers significant learning and growth opportunities.'
    }
    return descriptions[category as keyof typeof descriptions] || ''
  }

  return (
    <div id="compatibility-container" className="maya-container-wide" lang="en">
      <div id="compatibility-header" className="text-center">
        <h1 id="compatibility-title" className="page-title mb-3">
          Maya Compatibility Analysis
        </h1>
        <p id="compatibility-subtitle" className="page-subtitle">
          Discover the energetic harmony between two birth dates
        </p>
      </div>

      {/* Input Section */}
      <div id="compatibility-input-section" className="maya-card p-6">
        <div id="compatibility-input-header" className="flex items-center gap-2 mb-6">
          <Heart className="w-5 h-5 text-primary" />
          <h2 className="section-title">Select Two Dates to Compare</h2>
        </div>

        <div id="compatibility-input-grid" className="maya-two-column">
          {/* Person 1 */}
          <div id="compatibility-person1" className="space-y-4">
            <h3 className="font-medium text-foreground">Person 1</h3>

            {calculations.length > 0 && (
              <div id="compatibility-person1-profile-selector">
                <label htmlFor="compatibility-profile1-select" className="block text-sm font-medium text-foreground mb-1">
                  Select from saved profiles
                </label>
                <select
                  id="compatibility-profile1-select"
                  value={selectedProfile1}
                  onChange={(e) => {
                    setSelectedProfile1(e.target.value)
                    if (e.target.value) setSelectedDate1(undefined)
                  }}
                  className="maya-input"
                  aria-label="Select profile for person 1"
                >
                  <option value="">Choose a profile...</option>
                  {calculations.map((calc) => (
                    <option key={calc.id} value={calc.birthDate}>
                      {calc.toneNumber} {calc.sealName} - {formatDate(new Date(calc.birthDate))}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div id="compatibility-person1-date-picker">
              <BirthDatePicker
                value={selectedDate1}
                onChange={(date) => {
                  setSelectedDate1(date || undefined)
                  if (date) setSelectedProfile1('')
                }}
                label="O ingresa fecha de nacimiento"
                placeholder="Selecciona fecha de nacimiento"
                className={!!selectedProfile1 ? 'opacity-50 pointer-events-none' : ''}
              />
            </div>
          </div>

          {/* Person 2 */}
          <div id="compatibility-person2" className="space-y-4">
            <h3 className="font-medium text-foreground">Person 2</h3>

            {calculations.length > 0 && (
              <div id="compatibility-person2-profile-selector">
                <label htmlFor="compatibility-profile2-select" className="block text-sm font-medium text-foreground mb-1">
                  Select from saved profiles
                </label>
                <select
                  id="compatibility-profile2-select"
                  value={selectedProfile2}
                  onChange={(e) => {
                    setSelectedProfile2(e.target.value)
                    if (e.target.value) setSelectedDate2(undefined)
                  }}
                  className="maya-input"
                  aria-label="Select profile for person 2"
                >
                  <option value="">Choose a profile...</option>
                  {calculations.map((calc) => (
                    <option key={calc.id} value={calc.birthDate}>
                      {calc.toneNumber} {calc.sealName} - {formatDate(new Date(calc.birthDate))}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div id="compatibility-person2-date-picker">
              <BirthDatePicker
                value={selectedDate2}
                onChange={(date) => {
                  setSelectedDate2(date || undefined)
                  if (date) setSelectedProfile2('')
                }}
                label="O ingresa fecha de nacimiento"
                placeholder="Selecciona fecha de nacimiento"
                className={!!selectedProfile2 ? 'opacity-50 pointer-events-none' : ''}
              />
            </div>
          </div>
        </div>

        <div className="mt-6 text-center">
          <button
            id="compatibility-calculate-button"
            onClick={calculateCompatibility}
            disabled={loading || (!selectedDate1 && !selectedProfile1) || (!selectedDate2 && !selectedProfile2)}
            className="maya-button-primary disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label={loading ? "Calculating compatibility" : "Calculate compatibility"}
          >
            {loading ? 'Calculating...' : 'Calculate Compatibility'}
          </button>
        </div>
      </div>

      {/* Results */}
      {result && (
        <div id="compatibility-results" className="space-y-6">
          {/* Compatibility Score */}
          <div id="compatibility-score-card" className="maya-card p-8 text-center bg-gradient-to-br from-primary/10 to-primary/5 border-primary/30">
            <div id="compatibility-score-header" className="flex items-center justify-center gap-3 mb-4">
              {getScoreIcon(result.score)}
              <h2 className="text-2xl font-bold">Compatibility Analysis</h2>
            </div>

            <div id="compatibility-score-display" className="mb-6">
              <div id="compatibility-score-percentage" className={`text-6xl font-bold mb-2 ${getScoreColor(result.score)}`} role="status" aria-live="polite">
                {result.score}%
              </div>
              <div id="compatibility-score-category" className="text-xl font-semibold text-foreground mb-2">
                {result.category}
              </div>
              <div id="compatibility-score-description" className="text-muted-foreground max-w-2xl mx-auto">
                {getCategoryDescription(result.category)}
              </div>
            </div>

            <div id="compatibility-score-details" className="grid md:grid-cols-2 gap-4 text-sm">
              <div id="compatibility-relationship-type" className="bg-white/50 rounded-lg p-3">
                <div className="font-medium text-foreground">Relationship Type</div>
                <div className="text-primary">{result.kinRelationship}</div>
              </div>
              <div id="compatibility-harmonic-number" className="bg-white/50 rounded-lg p-3">
                <div className="font-medium text-foreground">Harmonic Number</div>
                <div className="text-primary">{result.harmonic}</div>
              </div>
            </div>
          </div>

          {/* Description */}
          <div id="compatibility-overview" className="maya-card p-6">
            <h3 className="text-xl font-semibold mb-4">Overview</h3>
            <p id="compatibility-overview-text" className="text-foreground leading-relaxed">
              {result.description}
            </p>
          </div>

          <div id="compatibility-strengths-challenges" className="grid md:grid-cols-2 gap-6">
            {/* Strengths */}
            <div id="compatibility-strengths" className="maya-card p-6">
              <div className="flex items-center gap-2 mb-4">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <h3 className="text-xl font-semibold">Strengths</h3>
              </div>
              <ul id="compatibility-strengths-list" className="space-y-2">
                {result.strengths.map((strength, index) => (
                  <li key={index} className="flex items-start gap-2 text-foreground">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0" aria-hidden="true"></div>
                    <span>{strength}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Challenges */}
            <div id="compatibility-challenges" className="maya-card p-6">
              <div className="flex items-center gap-2 mb-4">
                <AlertTriangle className="w-5 h-5 text-yellow-600" />
                <h3 className="text-xl font-semibold">Growth Areas</h3>
              </div>
              <ul id="compatibility-challenges-list" className="space-y-2">
                {result.challenges.length > 0 ? (
                  result.challenges.map((challenge, index) => (
                    <li key={index} className="flex items-start gap-2 text-foreground">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2 flex-shrink-0" aria-hidden="true"></div>
                      <span>{challenge}</span>
                    </li>
                  ))
                ) : (
                  <li className="text-muted-foreground italic">
                    No specific challenges identified - this is a naturally harmonious pairing!
                  </li>
                )}
              </ul>
            </div>
          </div>

          {/* Advice */}
          <div id="compatibility-advice" className="maya-card p-6">
            <div className="flex items-center gap-2 mb-4">
              <Users className="w-5 h-5 text-primary" />
              <h3 className="text-xl font-semibold">Relationship Guidance</h3>
            </div>
            <div id="compatibility-advice-content" className="bg-primary/10 rounded-lg p-4">
              <p className="text-foreground leading-relaxed">
                {result.advice}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Quick Tips */}
      <div id="compatibility-tips" className="maya-card p-6">
        <h3 className="text-lg font-semibold mb-4">Understanding Maya Compatibility</h3>
        <div id="compatibility-tips-grid" className="grid md:grid-cols-2 gap-4 text-sm text-muted-foreground">
          <div id="compatibility-score-ranges">
            <h4 className="font-medium text-foreground mb-2">Score Ranges:</h4>
            <ul className="space-y-1">
              <li><span className="text-green-600">85-100:</span> Exceptional harmony</li>
              <li><span className="text-blue-600">70-84:</span> Very compatible</li>
              <li><span className="text-yellow-600">55-69:</span> Good potential</li>
              <li><span className="text-orange-600">40-54:</span> Requires effort</li>
              <li><span className="text-red-600">Below 40:</span> Learning opportunity</li>
            </ul>
          </div>
          <div id="compatibility-factors">
            <h4 className="font-medium text-foreground mb-2">Factors Considered:</h4>
            <ul className="space-y-1">
              <li>• Tone harmony and rhythm</li>
              <li>• Nahual energy compatibility</li>
              <li>• Directional color alignment</li>
              <li>• Elemental balance</li>
              <li>• Sacred geometric relationships</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
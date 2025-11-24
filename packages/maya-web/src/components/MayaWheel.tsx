import React, { useState, useEffect } from 'react'
import { MayaEngine } from '@kinmaya/maya-engine'

interface MayaWheelProps {
  selectedDate?: Date
  highlightKin?: number
  size?: number
  id?: string
}

const NAHUAL_NAMES = [
  'IMIX', 'IK', 'AKBAL', 'KAN', 'CHICCHAN', 'KIMI', 'MANIK', 'LAMAT',
  'MULUC', 'OK', 'CHUEN', 'EB', 'BEN', 'IX', 'MEN', 'KIB',
  'KABAN', 'ETZNAB', 'KAWAK', 'AJAW'
]

const NAHUAL_COLORS = {
  0: '#DC2626',   // IMIX - Red
  1: '#FFFFFF',   // IK - White  
  2: '#1F2937',   // AKBAL - Black
  3: '#F59E0B',   // KAN - Yellow
  4: '#DC2626',   // CHICCHAN - Red
  5: '#FFFFFF',   // KIMI - White
  6: '#1F2937',   // MANIK - Black
  7: '#F59E0B',   // LAMAT - Yellow
  8: '#DC2626',   // MULUC - Red
  9: '#FFFFFF',   // OK - White
  10: '#1F2937',  // CHUEN - Black
  11: '#F59E0B',  // EB - Yellow
  12: '#DC2626',  // BEN - Red
  13: '#FFFFFF',  // IX - White
  14: '#1F2937',  // MEN - Black
  15: '#F59E0B',  // KIB - Yellow
  16: '#DC2626',  // KABAN - Red
  17: '#FFFFFF',  // ETZNAB - White
  18: '#1F2937',  // KAWAK - Black
  19: '#F59E0B',  // AJAW - Yellow
}

export function MayaWheel({ selectedDate = new Date(), highlightKin, size = 400, id: customId }: MayaWheelProps) {
  const [engine] = useState(() => new MayaEngine({ enableCache: true }))
  const [currentKin, setCurrentKin] = useState<any>(null)
  const [hoveredKin, setHoveredKin] = useState<number | null>(null)

  // Generate unique IDs
  const baseId = customId || 'maya-wheel'
  const wheelId = `${baseId}`
  const svgId = `${baseId}-svg`
  const centerId = `${baseId}-center`
  const tooltipId = `${baseId}-tooltip`

  useEffect(() => {
    const result = engine.calculateMayaDate(selectedDate)
    setCurrentKin(result.result)
  }, [selectedDate, engine])

  const centerX = size / 2
  const centerY = size / 2
  const outerRadius = (size / 2) - 40
  const innerRadius = outerRadius - 60
  const toneRadius = outerRadius - 30

  // Generate all 260 Kin positions
  const generateKinPositions = () => {
    const positions = []
    for (let kin = 1; kin <= 260; kin++) {
      const tone = ((kin - 1) % 13) + 1
      const nahualIndex = (kin - 1) % 20
      const angle = (nahualIndex / 20) * 2 * Math.PI - Math.PI / 2
      
      // Position based on tone (inner to outer)
      const radius = innerRadius + ((tone - 1) / 12) * (outerRadius - innerRadius)
      
      const x = centerX + Math.cos(angle) * radius
      const y = centerY + Math.sin(angle) * radius
      
      positions.push({
        kin,
        tone,
        nahual: NAHUAL_NAMES[nahualIndex],
        nahualIndex,
        x,
        y,
        angle,
        radius,
        color: NAHUAL_COLORS[nahualIndex as keyof typeof NAHUAL_COLORS]
      })
    }
    return positions
  }

  const kinPositions = generateKinPositions()

  // Generate nahual markers around the wheel
  const generateNahualMarkers = () => {
    return NAHUAL_NAMES.map((nahual, index) => {
      const angle = (index / 20) * 2 * Math.PI - Math.PI / 2
      const x = centerX + Math.cos(angle) * (outerRadius + 20)
      const y = centerY + Math.sin(angle) * (outerRadius + 20)
      
      return {
        nahual,
        index,
        x,
        y,
        angle,
        color: NAHUAL_COLORS[index as keyof typeof NAHUAL_COLORS]
      }
    })
  }

  const nahualMarkers = generateNahualMarkers()

  // Generate tone circles
  const generateToneCircles = () => {
    const circles = []
    for (let tone = 1; tone <= 13; tone++) {
      const radius = innerRadius + ((tone - 1) / 12) * (outerRadius - innerRadius)
      circles.push({ tone, radius })
    }
    return circles
  }

  const toneCircles = generateToneCircles()

  const getKinAtPosition = (kin: number) => {
    return kinPositions.find(pos => pos.kin === kin)
  }

  const currentKinPosition = currentKin ? getKinAtPosition(currentKin.tzolkin.dayInCycle) : null
  const highlightPosition = highlightKin ? getKinAtPosition(highlightKin) : null

  return (
    <div id={wheelId} className="flex flex-col items-center space-y-4" role="img" aria-label="Maya Tzolk'in calendar wheel - 260-day sacred count with 20 nahuales and 13 tones">
      <div className="maya-card p-6">
        <div id={`${baseId}-header`} className="text-center mb-4">
          <h3 id={`${baseId}-title`} className="text-xl font-semibold">Tzolk'in Sacred Calendar Wheel</h3>
          <p id={`${baseId}-description`} className="text-gray-600">260-day sacred count with 20 nahuales and 13 tones</p>
          {currentKin && (
            <div id={`${baseId}-current-kin`} className="mt-2" role="status" aria-live="polite">
              <span className="text-lg font-bold text-primary-700">
                Current: {currentKin.tzolkin.tone} {currentKin.tzolkin.nahual}
              </span>
              <span className="text-sm text-gray-600 ml-2">
                (Kin {currentKin.tzolkin.dayInCycle})
              </span>
            </div>
          )}
        </div>

        <div id={`${baseId}-svg-container`} className="relative">
          <svg
            id={svgId}
            width={size}
            height={size}
            className="drop-shadow-lg"
            viewBox={`0 0 ${size} ${size}`}
            role="img"
            aria-label="Interactive Maya calendar wheel showing 260 days arranged in circular pattern"
          >
            {/* Background circle */}
            <circle
              id={`${baseId}-outer-circle`}
              cx={centerX}
              cy={centerY}
              r={outerRadius + 10}
              fill="#f9fafb"
              stroke="#e5e7eb"
              strokeWidth="2"
            />

            {/* Tone circles */}
            {toneCircles.map(({ tone, radius }) => (
              <circle
                key={tone}
                cx={centerX}
                cy={centerY}
                r={radius}
                fill="none"
                stroke="#e5e7eb"
                strokeWidth="1"
                opacity="0.5"
              />
            ))}

            {/* Nahual division lines */}
            {nahualMarkers.map(({ angle, index }) => (
              <line
                key={index}
                x1={centerX + Math.cos(angle) * innerRadius}
                y1={centerY + Math.sin(angle) * innerRadius}
                x2={centerX + Math.cos(angle) * outerRadius}
                y2={centerY + Math.sin(angle) * outerRadius}
                stroke="#e5e7eb"
                strokeWidth="1"
                opacity="0.3"
              />
            ))}

            {/* All Kin dots */}
            {kinPositions.map((pos) => {
              const isCurrentKin = currentKinPosition && pos.kin === currentKinPosition.kin
              const isHighlighted = highlightPosition && pos.kin === highlightPosition.kin
              const isHovered = hoveredKin === pos.kin
              
              return (
                <circle
                  key={pos.kin}
                  cx={pos.x}
                  cy={pos.y}
                  r={isCurrentKin || isHighlighted ? 6 : isHovered ? 4 : 2}
                  fill={isCurrentKin ? '#dc2626' : isHighlighted ? '#059669' : pos.color}
                  stroke={isCurrentKin || isHighlighted ? '#ffffff' : 'none'}
                  strokeWidth={isCurrentKin || isHighlighted ? 2 : 0}
                  opacity={isCurrentKin || isHighlighted || isHovered ? 1 : 0.7}
                  className="cursor-pointer transition-all duration-200"
                  onMouseEnter={() => setHoveredKin(pos.kin)}
                  onMouseLeave={() => setHoveredKin(null)}
                />
              )
            })}

            {/* Nahual labels */}
            {nahualMarkers.map(({ nahual, x, y, index, color }) => (
              <g key={nahual}>
                <circle
                  cx={x}
                  cy={y}
                  r="12"
                  fill={color}
                  stroke="#374151"
                  strokeWidth="1"
                />
                <text
                  x={x}
                  y={y + 1}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  className="text-xs font-medium"
                  fill={color === '#FFFFFF' || color === '#F59E0B' ? '#000000' : '#FFFFFF'}
                >
                  {index + 1}
                </text>
              </g>
            ))}

            {/* Center information */}
            <circle
              cx={centerX}
              cy={centerY}
              r={innerRadius - 20}
              fill="#ffffff"
              stroke="#e5e7eb"
              strokeWidth="2"
            />
            
            {currentKin && (
              <g>
                <text
                  x={centerX}
                  y={centerY - 15}
                  textAnchor="middle"
                  className="text-sm font-semibold"
                  fill="#374151"
                >
                  {currentKin.tzolkin.tone}
                </text>
                <text
                  x={centerX}
                  y={centerY}
                  textAnchor="middle"
                  className="text-xs"
                  fill="#6b7280"
                >
                  {currentKin.tzolkin.nahual}
                </text>
                <text
                  x={centerX}
                  y={centerY + 15}
                  textAnchor="middle"
                  className="text-xs"
                  fill="#6b7280"
                >
                  Kin {currentKin.tzolkin.dayInCycle}
                </text>
              </g>
            )}
          </svg>

          {/* Hover tooltip */}
          {hoveredKin && (
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white px-3 py-2 rounded-lg text-sm">
              {(() => {
                const pos = kinPositions.find(p => p.kin === hoveredKin)
                return pos ? `${pos.tone} ${pos.nahual} (Kin ${pos.kin})` : ''
              })()}
            </div>
          )}
        </div>
      </div>

      {/* Legend */}
      <div className="maya-card p-4 max-w-md">
        <h4 className="font-medium mb-3">Maya Calendar Colors</h4>
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-600 rounded"></div>
            <span>Red - East</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-white border border-gray-300 rounded"></div>
            <span>White - North</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-gray-800 rounded"></div>
            <span>Black - West</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-yellow-500 rounded"></div>
            <span>Yellow - South</span>
          </div>
        </div>
        
        <div className="mt-4 pt-3 border-t border-gray-200">
          <div className="flex items-center gap-2 text-sm">
            <div className="w-4 h-4 bg-red-600 rounded-full border-2 border-white"></div>
            <span>Current Kin</span>
          </div>
          {highlightKin && (
            <div className="flex items-center gap-2 text-sm mt-1">
              <div className="w-4 h-4 bg-green-600 rounded-full border-2 border-white"></div>
              <span>Highlighted Kin</span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
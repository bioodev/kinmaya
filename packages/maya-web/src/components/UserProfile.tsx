import { useState, useEffect } from 'react'
import { useUserSettings, useKinCalculations, useNatalCharts } from '@/hooks/useDatabase'
import { MayaEngine } from '@kinmaya/maya-engine'
import { MayaNatalChartCalculator } from '@/lib/maya-natal-chart'
import { User, Calendar, Save, Plus, Edit3 } from 'lucide-react'
import { formatDate } from '@/lib/utils'
import { BirthDatePicker } from '@/components/ui/birth-date-picker'
import { KinDisplay } from '@/components/ui/kin-display'
import useKinIcons from '@/hooks/useKinIcons'

interface UserProfileData {
  id: string
  name: string
  birthDate: string
  kinData?: any
  natalChart?: any
  notes?: string
  createdAt: number
}

export function UserProfile() {
  const { settings, updateSettings, loading: settingsLoading } = useUserSettings()
  const { calculations, saveCalculation } = useKinCalculations()
  const { charts, saveChart } = useNatalCharts()

  const [engine] = useState(() => new MayaEngine({ enableCache: true }))
  const [natalCalculator] = useState(() => new MayaNatalChartCalculator())
  const { createKinData } = useKinIcons()
  
  const [profiles, setProfiles] = useState<UserProfileData[]>([])
  const [activeProfile, setActiveProfile] = useState<UserProfileData | null>(null)
  const [isEditing, setIsEditing] = useState(false)
  const [editForm, setEditForm] = useState({
    name: '',
    birthDate: undefined as Date | undefined,
    notes: ''
  })

  useEffect(() => {
    loadProfiles()
  }, [calculations, charts])

  const loadProfiles = async () => {
    // Combine calculations and charts to create user profiles
    const profileMap = new Map<string, UserProfileData>()

    // Add profiles from calculations
    calculations.forEach(calc => {
      const profile: UserProfileData = {
        id: calc.birthDate,
        name: `Profile ${calc.birthDate}`,
        birthDate: calc.birthDate,
        kinData: calc,
        createdAt: calc.createdAt
      }
      profileMap.set(calc.birthDate, profile)
    })

    // Add natal chart data to existing profiles
    charts.forEach(chart => {
      if (profileMap.has(chart.birthDate)) {
        const profile = profileMap.get(chart.birthDate)!
        profile.natalChart = chart
      } else {
        const profile: UserProfileData = {
          id: chart.birthDate,
          name: `Profile ${chart.birthDate}`,
          birthDate: chart.birthDate,
          natalChart: chart,
          createdAt: chart.createdAt
        }
        profileMap.set(chart.birthDate, profile)
      }
    })

    const profilesList = Array.from(profileMap.values()).sort((a, b) => b.createdAt - a.createdAt)
    setProfiles(profilesList)

    // Set active profile to most recent if none selected
    if (!activeProfile && profilesList.length > 0) {
      setActiveProfile(profilesList[0])
    }
  }

  const handleCreateProfile = async () => {
    if (!editForm.name || !editForm.birthDate) return

    try {
      const date = editForm.birthDate
      
      // Calculate Maya data
      const mayaResult = engine.calculateMayaDate(date)
      const kinData = {
        birthDate: date.toISOString().split('T')[0],
        kinNumber: mayaResult.result.tzolkin.kin,
        sealName: mayaResult.result.tzolkin.nahual,
        toneNumber: mayaResult.result.tzolkin.tone,
        longCount: `${mayaResult.result.longCount.baktun}.${mayaResult.result.longCount.katun}.${mayaResult.result.longCount.tun}.${mayaResult.result.longCount.winal}.${mayaResult.result.longCount.kin}`,
        calculationData: mayaResult.result
      }

      // Calculate natal chart
      const natalChart = natalCalculator.calculateNatalChart(date)
      const chartData = {
        birthDate: date.toISOString().split('T')[0],
        centralKin: natalChart.kinNumber,
        guideKin: natalChart.guideKin.tzolkin.kin,
        challengeKin: natalChart.challengeKin.tzolkin.kin,
        hiddenKin: natalChart.hiddenKin.tzolkin.kin,
        supportKin: natalChart.supportKin.tzolkin.kin,
        chartData: natalChart
      }

      // Save to database
      await Promise.all([
        saveCalculation(kinData),
        saveChart(chartData)
      ])

      // Reset form
      setEditForm({ name: '', birthDate: undefined, notes: '' })
      setIsEditing(false)
      
      // Reload profiles
      loadProfiles()
    } catch (error) {
      console.error('Error creating profile:', error)
    }
  }

  const ProfileCard = ({ profile }: { profile: UserProfileData }) => {
    const isActive = activeProfile?.id === profile.id
    const kinData = profile.kinData?.calculationData || profile.natalChart?.chartData?.centralKin

    return (
      <button
        type="button"
        className={`maya-card block w-full p-4 text-left cursor-pointer ${
          isActive ? 'ring-2 ring-primary bg-primary/10' : 'hover:shadow-md'
        }`}
        onClick={() => setActiveProfile(profile)}
        aria-pressed={isActive}
      >
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <User className="w-4 h-4 text-muted-foreground" />
              <h3 className="font-semibold text-foreground">{profile.name}</h3>
            </div>
            
            <div className="space-y-1 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Calendar className="w-3 h-3" />
                <span>{formatDate(new Date(profile.birthDate))}</span>
              </div>
              
              {kinData && (
                <KinDisplay
                  kinData={createKinData(
                    kinData.tzolkin?.tone || profile.kinData?.toneNumber,
                    kinData.tzolkin?.nahualIndex ? kinData.tzolkin.nahualIndex + 1 : profile.kinData?.sealName,
                    kinData.tzolkin?.toneName,
                    kinData.tzolkin?.nahualName,
                    profile.kinData?.kinNumber || profile.natalChart?.centralKin
                  )}
                  variant="minimal"
                  size="xs"
                />
              )}
            </div>
          </div>
          
          <div className="text-xs text-muted-foreground">
            Kin {profile.kinData?.kinNumber || profile.natalChart?.centralKin}
          </div>
        </div>
      </button>
    )
  }

  if (settingsLoading) {
    return (
      <div className="maya-container-wide" lang="en">
        <div className="text-center">
          <div className="motion-safe:animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading profile...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="maya-container-wide" lang="en">
      <div className="text-center">
        <h1 className="page-title mb-3">
          User Profiles
        </h1>
        <p className="page-subtitle">
          Manage Maya calendar profiles and calculations
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Profiles List */}
        <div className="lg:col-span-1">
          <div className="maya-card p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Profiles</h2>
              <button
                onClick={() => setIsEditing(true)}
                className="flex items-center gap-2 px-3 py-2 text-sm bg-primary text-primary-foreground rounded-md hover:bg-primary/90"
              >
                <Plus className="w-4 h-4" />
                New
              </button>
            </div>

            {/* Add Profile Form */}
            {isEditing && (
              <div className="mb-4 p-4 bg-muted/50 rounded-lg">
                <h3 className="font-medium mb-3">Create New Profile</h3>
                <div className="space-y-3">
                  <input
                    type="text"
                    placeholder="Profile name"
                    value={editForm.name}
                    onChange={(e) => setEditForm(prev => ({ ...prev, name: e.target.value }))}
                    className="maya-input text-sm"
                  />
                  <BirthDatePicker
                    value={editForm.birthDate}
                    onChange={(date) => setEditForm(prev => ({ ...prev, birthDate: date || undefined }))}
                    label="Fecha de Nacimiento"
                    placeholder="Selecciona fecha de nacimiento"
                    className="text-sm"
                  />
                  <textarea
                    placeholder="Notes (optional)"
                    value={editForm.notes}
                    onChange={(e) => setEditForm(prev => ({ ...prev, notes: e.target.value }))}
                    className="maya-input text-sm resize-none"
                    rows={2}
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={handleCreateProfile}
                      className="flex-1 flex items-center justify-center gap-2 px-3 py-2 text-sm bg-primary text-primary-foreground rounded-md hover:bg-primary/90"
                    >
                      <Save className="w-4 h-4" />
                      Save
                    </button>
                    <button
                      onClick={() => {
                        setIsEditing(false)
                        setEditForm({ name: '', birthDate: undefined, notes: '' })
                      }}
                      className="px-3 py-2 text-sm border border-border rounded-md hover:bg-accent"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            )}

            <div className="space-y-3">
              {profiles.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <User className="w-12 h-12 mx-auto mb-2 opacity-50" />
                  <p>No profiles yet</p>
                  <p className="text-sm">Create one to get started</p>
                </div>
              ) : (
                profiles.map((profile) => (
                  <ProfileCard key={profile.id} profile={profile} />
                ))
              )}
            </div>
          </div>
        </div>

        {/* Profile Details */}
        <div className="lg:col-span-2">
          {activeProfile ? (
            <div className="space-y-6">
              {/* Profile Header */}
              <div className="maya-card p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h2 className="text-2xl font-bold text-foreground">{activeProfile.name}</h2>
                    <p className="text-muted-foreground">{formatDate(new Date(activeProfile.birthDate))}</p>
                  </div>
                  <button
                    type="button"
                    className="p-2.5 text-muted-foreground hover:text-foreground"
                    aria-label="Editar perfil"
                  >
                    <Edit3 className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>

                {activeProfile.kinData && (
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <h3 className="font-medium text-foreground mb-2">Maya Kin</h3>
                      <div className="text-2xl font-bold text-primary">
                        {activeProfile.kinData.toneNumber} {activeProfile.kinData.sealName}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Kin {activeProfile.kinData.kinNumber}
                      </div>
                    </div>
                    <div>
                      <h3 className="font-medium text-foreground mb-2">Long Count</h3>
                      <div className="text-lg font-mono text-blue-700">
                        {activeProfile.kinData.longCount}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Natal Chart Summary */}
              {activeProfile.natalChart && (
                <div className="maya-card p-6">
                  <h3 className="text-xl font-semibold mb-4">Natal Chart Summary</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-medium text-foreground mb-2">Central Kin</h4>
                      <div className="text-lg font-semibold text-primary">
                        Kin {activeProfile.natalChart.centralKin}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground mb-2">Supporting Kins</h4>
                      <div className="text-sm space-y-1 text-muted-foreground">
                        <div>Guide: Kin {activeProfile.natalChart.guideKin}</div>
                        <div>Challenge: Kin {activeProfile.natalChart.challengeKin}</div>
                        <div>Hidden: Kin {activeProfile.natalChart.hiddenKin}</div>
                        <div>Support: Kin {activeProfile.natalChart.supportKin}</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Profile Statistics */}
              <div className="maya-card p-6">
                <h3 className="text-xl font-semibold mb-4">Profile Statistics</h3>
                <div className="grid md:grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-primary">
                      {Math.floor((Date.now() - new Date(activeProfile.birthDate).getTime()) / (1000 * 60 * 60 * 24))}
                    </div>
                    <div className="text-sm text-muted-foreground">Days Lived</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-600">
                      {Math.floor((Date.now() - new Date(activeProfile.birthDate).getTime()) / (1000 * 60 * 60 * 24 * 260))}
                    </div>
                    <div className="text-sm text-muted-foreground">Tzolk'in Cycles</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-blue-600">
                      {new Date().getFullYear() - new Date(activeProfile.birthDate).getFullYear()}
                    </div>
                    <div className="text-sm text-muted-foreground">Solar Years</div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="maya-card p-12 text-center">
              <User className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-xl font-semibold text-muted-foreground mb-2">No Profile Selected</h3>
              <p className="text-muted-foreground">Select a profile from the list to view details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
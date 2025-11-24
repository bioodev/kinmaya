import { openDB, DBSchema, IDBPDatabase } from 'idb'
import { nanoid } from 'nanoid'

// Database schema interfaces
export interface UserSettings {
  id: string
  birthDate?: string
  preferredCorrelation: 'GMT' | 'MODIFIED_THOMPSON'
  theme: 'maya' | 'modern' | 'dark'
  language: 'es' | 'en'
  createdAt: number
  updatedAt: number
}

export interface KinCalculation {
  id: string
  birthDate: string
  kinNumber: number
  sealName: string
  toneNumber: number
  longCount: string
  calculationData: any
  createdAt: number
}

export interface NatalChart {
  id: string
  birthDate: string
  centralKin: number
  guideKin?: number
  challengeKin?: number
  hiddenKin?: number
  supportKin?: number
  chartData: any
  aiInterpretation?: string
  createdAt: number
}

// Database schema
interface KinmayaDB extends DBSchema {
  userSettings: {
    key: string
    value: UserSettings
  }
  kinCalculations: {
    key: string
    value: KinCalculation
    indexes: {
      'by-birth-date': string
      'by-kin-number': number
    }
  }
  natalCharts: {
    key: string
    value: NatalChart
    indexes: {
      'by-birth-date': string
      'by-central-kin': number
    }
  }
}

let dbPromise: Promise<IDBPDatabase<KinmayaDB>>

export function initDatabase() {
  if (!dbPromise) {
    dbPromise = openDB<KinmayaDB>('kinmaya-db', 1, {
      upgrade(db) {
        // User settings store
        const userSettingsStore = db.createObjectStore('userSettings', {
          keyPath: 'id'
        })

        // Kin calculations store
        const kinCalculationsStore = db.createObjectStore('kinCalculations', {
          keyPath: 'id'
        })
        kinCalculationsStore.createIndex('by-birth-date', 'birthDate')
        kinCalculationsStore.createIndex('by-kin-number', 'kinNumber')

        // Natal charts store
        const natalChartsStore = db.createObjectStore('natalCharts', {
          keyPath: 'id'
        })
        natalChartsStore.createIndex('by-birth-date', 'birthDate')
        natalChartsStore.createIndex('by-central-kin', 'centralKin')
      }
    })
  }
  return dbPromise
}

// User Settings API
export class UserSettingsAPI {
  static async get(): Promise<UserSettings | null> {
    const db = await initDatabase()
    return (await db.get('userSettings', 'singleton')) || null
  }

  static async set(settings: Partial<Omit<UserSettings, 'id' | 'createdAt' | 'updatedAt'>>): Promise<UserSettings> {
    const db = await initDatabase()
    const existing = await this.get()
    const now = Date.now()
    
    const userSettings: UserSettings = {
      id: 'singleton',
      preferredCorrelation: 'GMT',
      theme: 'maya',
      language: 'es',
      createdAt: existing?.createdAt || now,
      updatedAt: now,
      ...existing,
      ...settings
    }

    await db.put('userSettings', userSettings)
    return userSettings
  }
}

// Kin Calculations API
export class KinCalculationsAPI {
  static async save(data: Omit<KinCalculation, 'id' | 'createdAt'>): Promise<KinCalculation> {
    const db = await initDatabase()
    const calculation: KinCalculation = {
      id: nanoid(),
      createdAt: Date.now(),
      ...data
    }
    
    await db.put('kinCalculations', calculation)
    return calculation
  }

  static async getByBirthDate(birthDate: string): Promise<KinCalculation | null> {
    const db = await initDatabase()
    const calculations = await db.getAllFromIndex('kinCalculations', 'by-birth-date', birthDate)
    return calculations[0] || null
  }

  static async getByKinNumber(kinNumber: number): Promise<KinCalculation[]> {
    const db = await initDatabase()
    return await db.getAllFromIndex('kinCalculations', 'by-kin-number', kinNumber)
  }

  static async getAll(): Promise<KinCalculation[]> {
    const db = await initDatabase()
    return await db.getAll('kinCalculations')
  }

  static async delete(id: string): Promise<void> {
    const db = await initDatabase()
    await db.delete('kinCalculations', id)
  }
}

// Natal Charts API
export class NatalChartsAPI {
  static async save(data: Omit<NatalChart, 'id' | 'createdAt'>): Promise<NatalChart> {
    const db = await initDatabase()
    const chart: NatalChart = {
      id: nanoid(),
      createdAt: Date.now(),
      ...data
    }
    
    await db.put('natalCharts', chart)
    return chart
  }

  static async getByBirthDate(birthDate: string): Promise<NatalChart | null> {
    const db = await initDatabase()
    const charts = await db.getAllFromIndex('natalCharts', 'by-birth-date', birthDate)
    return charts[0] || null
  }

  static async getByCentralKin(centralKin: number): Promise<NatalChart[]> {
    const db = await initDatabase()
    return await db.getAllFromIndex('natalCharts', 'by-central-kin', centralKin)
  }

  static async getAll(): Promise<NatalChart[]> {
    const db = await initDatabase()
    return await db.getAll('natalCharts')
  }

  static async delete(id: string): Promise<void> {
    const db = await initDatabase()
    await db.delete('natalCharts', id)
  }
}

// Initialize database on module load
initDatabase().catch(console.error)
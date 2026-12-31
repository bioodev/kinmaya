/**
 * @fileoverview Dreamspell Calculator Component
 * @description Calculator for José Argüelles' Dreamspell system (NOT authentic Maya calendar)
 */

import { useState, useEffect } from 'react';
import { Calendar, AlertTriangle, BookOpen, Sparkles, Users, ChevronDown, ChevronUp } from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

import { calculateDreamspell, compareDreamspellWithMaya } from '../lib/dreamspell-calculations';
import { DreamspellEducation } from './DreamspellEducation';
import { MayaWheel } from './MayaWheel';
import type { DreamspellResult } from '../types/dreamspell';

interface DreamspellCalculatorProps {
  mayaEngine?: any; // Optional Maya engine for comparison
  className?: string;
}

type ActiveTab = 'calculator' | 'education';

export function DreamspellCalculator({ mayaEngine, className = '' }: DreamspellCalculatorProps) {
  const [birthDate, setBirthDate] = useState<string>('');
  const [result, setResult] = useState<DreamspellResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string>('');
  const [activeTab, setActiveTab] = useState<ActiveTab>('calculator');
  const [showComparison] = useState(true);
  const [showWheel, setShowWheel] = useState(true);

  // Calculate Dreamspell when date changes
  useEffect(() => {
    if (birthDate && birthDate.length === 10) { // YYYY-MM-DD format
      calculateDreamspellKin();
    }
  }, [birthDate]);

  const calculateDreamspellKin = async () => {
    if (!birthDate) return;

    setIsLoading(true);
    setError('');

    try {
      const date = new Date(birthDate + 'T12:00:00'); // Noon to avoid timezone issues

      if (isNaN(date.getTime())) {
        throw new Error('Fecha inválida');
      }

      // Calculate Dreamspell
      let dreamspellResult = calculateDreamspell({
        birthDate: date,
        includeOracle: true,
        includeInterpretation: true,
        compareMaya: !!mayaEngine
      });

      // Add Maya comparison if engine is available
      if (mayaEngine && showComparison) {
        dreamspellResult = await compareDreamspellWithMaya(dreamspellResult, mayaEngine);
      }

      setResult(dreamspellResult);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error en el cálculo');
      setResult(null);
    } finally {
      setIsLoading(false);
    }
  };

  const handleToday = () => {
    const today = new Date();
    setBirthDate(format(today, 'yyyy-MM-dd'));
  };

  const formatBirthDate = (date: Date) => {
    return format(date, "d 'de' MMMM 'de' yyyy", { locale: es });
  };

  const getColorClass = (color: string): string => {
    switch (color) {
      case 'rojo': return 'text-red-600 bg-red-50 border-red-200 dark:text-red-400 dark:bg-red-900/20 dark:border-red-800';
      case 'blanco': return 'text-muted-foreground bg-muted/50 border-border dark:text-gray-300 dark:bg-gray-800 dark:border-gray-700';
      case 'azul': return 'text-blue-600 bg-blue-500/10 border-blue-200 dark:text-blue-400 dark:bg-blue-900/20 dark:border-blue-800';
      case 'amarillo': return 'text-yellow-600 bg-yellow-50 border-yellow-200 dark:text-yellow-400 dark:bg-yellow-900/20 dark:border-yellow-800';
      default: return 'text-muted-foreground bg-muted/50 border-border';
    }
  };

  return (
    <div className={`maya-container ${className}`}>
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Explorador del Dreamspell</h1>
          <p className="text-sm text-muted-foreground">Descubre tu Kin y las energías diarias</p>
        </div>

        <div className="flex items-center gap-2 bg-card p-2 rounded-lg border border-border shadow-sm">
          <label htmlFor="dreamspell-birth-date" className="sr-only">Fecha de nacimiento</label>
          <input
            id="dreamspell-birth-date"
            name="birthDate"
            autoComplete="bday"
            type="date"
            value={birthDate}
            onChange={(e) => setBirthDate(e.target.value)}
            className="px-3 py-1.5 text-sm border border-input rounded-md focus:ring-2 focus:ring-primary focus:border-transparent bg-background text-foreground"
            max={format(new Date(), 'yyyy-MM-dd')}
          />
          <button
            onClick={handleToday}
            className="px-3 py-2.5 text-sm font-medium bg-secondary text-secondary-foreground hover:bg-secondary/80 rounded-md transition-colors"
          >
            Hoy
          </button>
          <button
            onClick={() => setShowWheel(!showWheel)}
            className={`p-2.5 rounded-md transition-colors ${showWheel ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-accent'}`}
            title={showWheel ? "Ocultar Rueda" : "Mostrar Rueda"}
            aria-label={showWheel ? "Ocultar rueda" : "Mostrar rueda"}
            aria-expanded={showWheel}
          >
            {showWheel ? <ChevronUp className="w-4 h-4" aria-hidden="true" /> : <ChevronDown className="w-4 h-4" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="border-b border-border mb-6">
        <nav className="flex space-x-8" aria-label="Secciones del Dreamspell">
          <button
            onClick={() => setActiveTab('calculator')}
            aria-current={activeTab === 'calculator' ? 'page' : undefined}
            className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors ${activeTab === 'calculator'
              ? 'border-primary text-primary'
              : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
          >
            <span className="flex items-center gap-2">
              <Sparkles className="h-4 w-4" />
              Explorador
            </span>
          </button>
          <button
            onClick={() => setActiveTab('education')}
            aria-current={activeTab === 'education' ? 'page' : undefined}
            className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors ${activeTab === 'education'
              ? 'border-primary text-primary'
              : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
          >
            <span className="flex items-center gap-2">
              <BookOpen className="h-4 w-4" />
              Educación
            </span>
          </button>
        </nav>
      </div>

      {/* Tab Content */}
      {activeTab === 'education' && (
        <DreamspellEducation />
      )}

      {activeTab === 'calculator' && (
        <div className="space-y-6">
          {error && (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-3">
              <p className="text-red-600 dark:text-red-400 text-sm">{error}</p>
            </div>
          )}

          {/* Wheel Section - Always visible if toggled */}
          {showWheel && (
            <div className="flex justify-center mb-8 animate-in fade-in slide-in-from-top-4 duration-500">
              <MayaWheel
                selectedDate={birthDate ? new Date(birthDate + 'T12:00:00') : new Date()}
                highlightKin={result?.kin.number}
                size={350}
              />
            </div>
          )}

          {/* Results Grid */}
          {isLoading && (
            <div className="bg-card rounded-lg shadow-sm p-12 text-center" role="status">
              <div aria-hidden="true" className="motion-safe:animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
              <p className="mt-4 text-muted-foreground">Calculando energías...</p>
            </div>
          )}

          {result && !isLoading && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Column 1: Kin Info */}
              <div className="space-y-4">
                <div className="maya-card p-6 border-l-4 border-primary">
                  <div className="mb-4">
                    <h3 className="text-xl font-bold text-foreground">
                      Kin {result.kin.number}
                    </h3>
                    <p className="text-lg text-primary font-medium">
                      {result.kin.description}
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">
                      {formatBirthDate(result.birthDate)}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div className={`p-3 rounded-lg border ${getColorClass(result.kin.seal.color)}`}>
                      <h4 className="font-medium text-sm mb-1">Sello: {result.kin.seal.name}</h4>
                      <p className="text-xs opacity-90">{result.kin.seal.meaning}</p>
                    </div>

                    <div className="p-3 bg-muted/50 rounded-lg border border-border">
                      <h4 className="font-medium text-sm text-foreground mb-1">
                        Tono: {result.kin.tone.name}
                      </h4>
                      <p className="text-xs text-muted-foreground">{result.kin.tone.function}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Column 2: Oracle & Wave */}
              <div className="space-y-4">
                <div className="maya-card p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Users className="h-5 w-5 text-primary" />
                    <h3 className="font-semibold text-foreground">Oráculo</h3>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="text-center p-2 bg-green-50 dark:bg-green-900/20 rounded border border-green-100 dark:border-green-800">
                      <h5 className="text-[10px] font-medium text-green-800 dark:text-green-200 uppercase tracking-wider">Guía</h5>
                      <p className="text-xs font-medium text-green-700 dark:text-green-300">{result.oracle.guide.seal.name}</p>
                    </div>
                    <div className="text-center p-2 bg-blue-500/10 dark:bg-blue-900/20 rounded border border-blue-100 dark:border-blue-800">
                      <h5 className="text-[10px] font-medium text-blue-800 dark:text-blue-200 uppercase tracking-wider">Análogo</h5>
                      <p className="text-xs font-medium text-blue-700 dark:text-blue-300">{result.oracle.analog.seal.name}</p>
                    </div>
                    <div className="text-center p-2 bg-red-50 dark:bg-red-900/20 rounded border border-red-100 dark:border-red-800">
                      <h5 className="text-[10px] font-medium text-red-800 dark:text-red-200 uppercase tracking-wider">Antípoda</h5>
                      <p className="text-xs font-medium text-red-700 dark:text-red-300">{result.oracle.antipode.seal.name}</p>
                    </div>
                    <div className="text-center p-2 bg-purple-50 dark:bg-purple-900/20 rounded border border-purple-100 dark:border-purple-800">
                      <h5 className="text-[10px] font-medium text-purple-800 dark:text-purple-200 uppercase tracking-wider">Oculto</h5>
                      <p className="text-xs font-medium text-purple-700 dark:text-purple-300">{result.oracle.occult.seal.name}</p>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-border">
                    <div className="flex justify-between text-sm">
                      <div>
                        <span className="text-muted-foreground block text-xs">Onda Encantada</span>
                        <span className="font-medium text-foreground">{result.wave.name}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-muted-foreground block text-xs">Castillo</span>
                        <span className="font-medium text-foreground">{result.castle.name}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Column 3: Comparison & Info */}
              <div className="space-y-4">
                {/* Maya Comparison */}
                {result.mayaComparison && (
                  <div className="maya-card p-6 bg-accent/20 border-accent">
                    <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      Comparación
                    </h3>
                    <div className="space-y-3">
                      <div className="bg-background p-3 rounded border border-border">
                        <h4 className="text-xs font-bold text-green-600 dark:text-green-400 uppercase mb-1">Maya Real (Cuenta Larga)</h4>
                        <p className="text-sm font-medium">
                          {result.mayaComparison.mayaTzolkin}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {result.mayaComparison.mayaHaab}
                        </p>
                      </div>
                      <div className="bg-background p-3 rounded border border-border">
                        <h4 className="text-xs font-bold text-purple-600 dark:text-purple-400 uppercase mb-1">Dreamspell (Argüelles)</h4>
                        <p className="text-sm font-medium">
                          Kin {result.kin.number}: {result.kin.description}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Warning / Info */}
                <div className="maya-card p-4 bg-yellow-50 dark:bg-yellow-900/10 border-yellow-200 dark:border-yellow-800">
                  <div className="flex gap-3">
                    <AlertTriangle className="h-5 w-5 text-yellow-600 dark:text-yellow-500 flex-shrink-0" />
                    <div className="text-xs text-yellow-800 dark:text-yellow-200">
                      <p className="font-medium mb-1">Nota sobre sistemas</p>
                      <p>
                        El Dreamspell es una interpretación moderna (1990). Para ceremonias y astrología tradicional, usa la cuenta Maya Real.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default DreamspellCalculator;
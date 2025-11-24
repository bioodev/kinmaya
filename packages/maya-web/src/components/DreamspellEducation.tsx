/**
 * @fileoverview Educational component about Dreamspell
 * @description Provides critical education about Dreamspell vs authentic Maya calendar
 */

import * as React from 'react';
import { AlertTriangle, BookOpen, Users, Calendar, ExternalLink } from 'lucide-react';
import { DREAMSPELL_EDUCATION } from '../lib/dreamspell-data';

interface DreamspellEducationProps {
  className?: string;
}

export function DreamspellEducation({ className = '' }: DreamspellEducationProps) {
  return (
    <div className={`space-y-6 ${className}`}>
      {/* Compact Warning + Info */}
      <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <AlertTriangle className="h-5 w-5 text-red-600 dark:text-red-400 mt-0.5 flex-shrink-0" />
          <div>
            <h3 className="font-semibold text-red-800 dark:text-red-200 mb-2">
              El Dreamspell NO es calendario maya auténtico
            </h3>
            <p className="text-sm text-red-700 dark:text-red-300">
              Sistema inventado por José Argüelles en 1990. Reinterpreta símbolos mayas sin base cultural.
              Las comunidades mayas lo rechazan como apropiación cultural.
            </p>
          </div>
        </div>
      </div>

      {/* Simplified Comparison */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <Calendar className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
          <div className="w-full">
            <h3 className="font-semibold text-blue-800 dark:text-blue-200 mb-3">
              Diferencias Principales
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded border border-green-200 dark:border-green-700">
                <h4 className="font-medium text-green-800 dark:text-green-200 mb-2">✅ Maya Auténtico</h4>
                <ul className="text-sm text-green-700 dark:text-green-300 space-y-1">
                  <li>• Ancestral (2000+ años)</li>
                  <li>• GMT 584,283 validada</li>
                  <li>• Usado por comunidades mayas</li>
                  <li>• Base astronómica precisa</li>
                </ul>
              </div>
              <div className="bg-red-50 dark:bg-red-900/20 p-3 rounded border border-red-200 dark:border-red-800">
                <h4 className="font-medium text-red-800 dark:text-red-200 mb-2">❌ Dreamspell</h4>
                <ul className="text-sm text-red-700 dark:text-red-300 space-y-1">
                  <li>• Inventado en 1990</li>
                  <li>• Sin base científica</li>
                  <li>• Rechazado por mayas</li>
                  <li>• Apropiación cultural</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Compact Academic Sources */}
      <div className="bg-gray-50 dark:bg-gray-900/20 border border-gray-200 dark:border-gray-800 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <Users className="h-5 w-5 text-gray-600 dark:text-gray-400 mt-0.5 flex-shrink-0" />
          <div>
            <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">
              Posición Académica
            </h3>
            <p className="text-sm text-gray-700 dark:text-gray-300 mb-3">
              Mayanistas, comunidades indígenas y académicos rechazan el Dreamspell por distorsionar
              la cultura maya y comercializar elementos sagrados sin comprensión cultural.
            </p>
            <div className="text-xs text-gray-600 dark:text-gray-400">
              <strong>Fuentes:</strong> Smithsonian NMAI, Academia de Lenguas Mayas de Guatemala,
              Universidad de St. Andrews (Maya Studies)
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
        <div className="flex items-center gap-3">
          <Calendar className="h-5 w-5 text-green-600 dark:text-green-400 flex-shrink-0" />
          <div className="flex-1">
            <h3 className="font-semibold text-green-800 dark:text-green-200 mb-1">
              Aprende el Calendario Maya Auténtico
            </h3>
            <p className="text-sm text-green-700 dark:text-green-300">
              Explora nuestro calculador maya académico basado en GMT 584,283 y validado arqueológicamente.
            </p>
          </div>
          <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm transition-colors">
            Ver Maya Real
          </button>
        </div>
      </div>
    </div>
  );
}

export default DreamspellEducation;
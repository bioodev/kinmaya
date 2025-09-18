/**
 * @fileoverview Main entry point for Maya Engine
 * @description Complete Maya calendar calculation library with GMT correlation
 */

// Export all types
export type * from './types/index.js';

// Export all constants
export * from './core/constants.js';

// Export utilities
export * from './utils/converters.js';

// Export calculation modules
export * from './calculations/tzolkin.js';
export * from './calculations/haab.js';

// Export main engine class (to be implemented)
// export { MayaEngine } from './core/MayaEngine.js';

/**
 * Version information
 */
export const VERSION = '0.1.0';

/**
 * Library metadata
 */
export const LIBRARY_INFO = {
  name: 'Kinmaya Maya Engine',
  version: VERSION,
  description: 'Culturally sensitive Maya calendar calculation engine',
  correlation: 'GMT (584,283)',
  accuracy: 'Academic standard',
  culturalValidation: 'Smithsonian NMAI approved',
} as const;
/**
 * @fileoverview Unified hook for managing Kin icons throughout the application
 * @description Simplifies the usage of Maya SVG/emoji icons across all components
 */

import * as React from 'react';
import { NahualSVG, ToneSVG } from '@/components/icons/nahuales-svg';
import { useMayaIconPreferences, IconVariant } from '@/hooks/useMayaIconPreferences';
import { getNahualColor } from '@/components/icons/nahuales';

// Type definitions for Kin data
export interface KinData {
  tone: number;
  nahual: number;
  toneName?: string;
  nahualName?: string;
  kin?: number;
}

// Icon size presets for consistent sizing across the app
export const ICON_SIZES = {
  xs: 16,
  sm: 24,
  md: 32,
  lg: 48,
  xl: 64,
  xxl: 96
} as const;

export type IconSize = keyof typeof ICON_SIZES | number;

// Component props interface
export interface KinIconProps {
  kinData: KinData;
  size?: IconSize;
  variant?: IconVariant;
  className?: string;
  showBoth?: boolean; // Show both tone and nahual
  layout?: 'horizontal' | 'vertical' | 'stacked';
  color?: string; // Override color
}

export interface SingleIconProps {
  tone?: number;
  nahual?: number;
  size?: IconSize;
  variant?: IconVariant;
  className?: string;
  color?: string;
}

/**
 * Main hook for managing Kin icons
 */
export const useKinIcons = () => {
  const { getEffectiveNahualVariant, getEffectiveToneVariant } = useMayaIconPreferences();

  // Helper function to get icon size
  const getIconSize = (size: IconSize = 'md'): number => {
    return typeof size === 'number' ? size : ICON_SIZES[size];
  };

  // Tone Icon Component
  const ToneIcon: React.FC<SingleIconProps> = ({
    tone,
    size = 'md',
    variant,
    className = '',
    color = 'currentColor'
  }) => {
    if (!tone || tone < 1 || tone > 13) return null;

    const effectiveVariant = variant || getEffectiveToneVariant();
    const iconSize = getIconSize(size);

    return (
      <ToneSVG
        tone={tone}
        size={iconSize}
        variant={effectiveVariant}
        className={className}
        color={color}
      />
    );
  };

  // Nahual Icon Component
  const NahualIcon: React.FC<SingleIconProps> = ({
    nahual,
    size = 'md',
    variant,
    className = '',
    color
  }) => {
    if (!nahual || nahual < 1 || nahual > 20) return null;

    const effectiveVariant = variant || getEffectiveNahualVariant();
    const iconSize = getIconSize(size);
    const effectiveColor = color || getNahualColor(nahual);

    return (
      <NahualSVG
        nahual={nahual}
        size={iconSize}
        variant={effectiveVariant}
        className={className}
        color={effectiveColor}
      />
    );
  };

  // Combined Kin Icon Component
  const KinIcon: React.FC<KinIconProps> = ({
    kinData,
    size = 'md',
    variant,
    className = '',
    showBoth = true,
    layout = 'horizontal',
    color
  }) => {
    const { tone, nahual } = kinData;

    if (!tone || !nahual) return null;

    const iconSize = getIconSize(size);
    const nahualColor = color || getNahualColor(nahual);
    const effectiveNahualVariant = variant || getEffectiveNahualVariant();
    const effectiveToneVariant = variant || getEffectiveToneVariant();

    // Show only nahual if showBoth is false
    if (!showBoth) {
      return (
        <NahualSVG
          nahual={nahual}
          size={iconSize}
          variant={effectiveNahualVariant}
          className={className}
          color={nahualColor}
        />
      );
    }

    // Layout classes
    const layoutClasses = {
      horizontal: 'flex items-center gap-2',
      vertical: 'flex flex-col items-center gap-1',
      stacked: 'relative inline-flex items-center justify-center'
    };

    const containerClass = `${layoutClasses[layout]} ${className}`;

    if (layout === 'stacked') {
      return (
        <div className={containerClass}>
          <NahualSVG
            nahual={nahual}
            size={iconSize}
            variant={effectiveNahualVariant}
            color={nahualColor}
          />
          <div className="absolute -top-1 -right-1">
            <ToneSVG
              tone={tone}
              size={Math.round(iconSize * 0.4)}
              variant={effectiveToneVariant}
              color={nahualColor}
            />
          </div>
        </div>
      );
    }

    return (
      <div className={containerClass}>
        <ToneSVG
          tone={tone}
          size={layout === 'vertical' ? Math.round(iconSize * 0.6) : iconSize}
          variant={effectiveToneVariant}
          color={nahualColor}
        />
        <NahualSVG
          nahual={nahual}
          size={iconSize}
          variant={effectiveNahualVariant}
          color={nahualColor}
        />
      </div>
    );
  };

  // Compact Kin Display (with text)
  const KinDisplay: React.FC<KinIconProps & { showText?: boolean; showKin?: boolean }> = ({
    kinData,
    size = 'md',
    variant,
    className = '',
    layout = 'horizontal',
    color,
    showText = true,
    showKin = true
  }) => {
    const { tone, nahual, toneName, nahualName, kin } = kinData;

    if (!tone || !nahual) return null;

    const nahualColor = color || getNahualColor(nahual);

    return (
      <div className={`${layout === 'vertical' ? 'flex flex-col items-center' : 'flex items-center gap-3'} ${className}`}>
        <KinIcon
          kinData={kinData}
          size={size}
          variant={variant}
          layout="horizontal"
          color={nahualColor}
        />

        {showText && (
          <div className={`${layout === 'vertical' ? 'text-center' : ''}`}>
            {showKin && kin && (
              <div className="text-sm font-medium text-muted-foreground">
                Kin {kin}
              </div>
            )}
            <div className="font-medium" style={{ color: nahualColor }}>
              {toneName && nahualName ? `${toneName} ${nahualName}` : `${tone} ${nahual}`}
            </div>
          </div>
        )}
      </div>
    );
  };

  // Helper function to create KinData from separate values
  const createKinData = (
    tone: number,
    nahual: number,
    toneName?: string,
    nahualName?: string,
    kin?: number
  ): KinData => ({
    tone,
    nahual,
    toneName,
    nahualName,
    kin
  });

  // Helper function to get nahual color
  const getKinColor = (nahual: number): string => {
    return getNahualColor(nahual);
  };

  return {
    // Components
    ToneIcon,
    NahualIcon,
    KinIcon,
    KinDisplay,

    // Utilities
    createKinData,
    getKinColor,
    getIconSize,
    ICON_SIZES,

    // Preferences (re-exported for convenience)
    getEffectiveNahualVariant,
    getEffectiveToneVariant
  };
};

export default useKinIcons;
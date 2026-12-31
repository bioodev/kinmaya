/**
 * @fileoverview Reusable Kin Display Component
 * @description Standardized component for displaying Maya Kin information with icons
 */

import * as React from 'react';
import { cn } from '@/lib/utils';
import useKinIcons, { KinData, IconSize } from '@/hooks/useKinIcons';
import { IconVariant } from '@/hooks/useMayaIconPreferences';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useTheme } from '@/components/theme-provider';
import { onColor, readableOnCard } from '@/lib/color';

// Extended Kin data interface for richer displays
export interface ExtendedKinData extends KinData {
  color?: string;
  direction?: string;
  wave?: string;
  wavePosition?: number;
  castle?: number;
  family?: string;
  chakra?: string;
  planet?: string;
}

// Display variant types
export type KinDisplayVariant =
  | 'minimal'      // Just icon and name
  | 'compact'      // Icon, name, and kin number
  | 'standard'     // Icon, name, kin, basic info
  | 'detailed'     // Full card with all available information
  | 'oracle';      // Specialized for oracle displays

// Layout options
export type KinDisplayLayout = 'horizontal' | 'vertical' | 'card';

export interface KinDisplayProps {
  kinData: ExtendedKinData;
  variant?: KinDisplayVariant;
  layout?: KinDisplayLayout;
  size?: IconSize;
  iconVariant?: IconVariant;
  className?: string;
  showIcon?: boolean;
  showText?: boolean;
  showKin?: boolean;
  showBadges?: boolean;
  interactive?: boolean;
  onClick?: () => void;
  title?: string; // For oracle displays (Guía, Análogo, etc.)
  id?: string; // Custom ID for the component
}

export const KinDisplay: React.FC<KinDisplayProps> = ({
  kinData,
  variant = 'standard',
  layout = 'horizontal',
  size = 'md',
  iconVariant,
  className = '',
  showIcon = true,
  showText = true,
  showKin = true,
  showBadges = true,
  interactive = false,
  onClick,
  title,
  id: customId
}) => {
  const { KinIcon, getKinColor } = useKinIcons();
  const { resolvedTheme } = useTheme();

  // Generate unique IDs based on kin data and custom ID
  const baseId = customId || `kin-display-${kinData.kin || kinData.tone}-${kinData.nahual}`;
  const containerId = `${baseId}`;
  const iconId = `${baseId}-icon`;
  const textId = `${baseId}-text`;
  const kinId = `${baseId}-kin`;
  const badgesId = `${baseId}-badges`;
  const colorId = `${baseId}-color`;
  const directionId = `${baseId}-direction`;
  const castleId = `${baseId}-castle`;
  const waveId = `${baseId}-wave`;
  const familyId = `${baseId}-family`;
  const chakraId = `${baseId}-chakra`;
  const planetId = `${baseId}-planet`;

  const {
    tone,
    nahual,
    toneName,
    nahualName,
    kin,
    color,
    direction,
    wave,
    wavePosition,
    castle,
    family,
    chakra,
    planet
  } = kinData;

  // Skip rendering if essential data is missing
  if (!tone || !nahual) return null;

  const kinColor = color || getKinColor(nahual);
  // El color del sello es contenido y no cambia; el texto se ajusta para cumplir contraste.
  const kinTextColor = readableOnCard(kinColor, resolvedTheme);

  // Minimal variant - just icon and basic text
  if (variant === 'minimal') {
    return (
      <div
        id={containerId}
        className={cn(
          'flex items-center gap-2',
          interactive && 'cursor-pointer hover:opacity-80 transition-opacity',
          className
        )}
        onClick={onClick}
        role={interactive ? "button" : "article"}
        aria-label={`${toneName && nahualName ? `${toneName} ${nahualName}` : `${tone} ${nahual}`} - Kin ${kin}`}
        tabIndex={interactive ? 0 : undefined}
      >
        {showIcon && (
          <div id={iconId} aria-hidden="true">
            <KinIcon
              kinData={kinData}
              size={size}
              variant={iconVariant}
              layout="horizontal"
            />
          </div>
        )}
        {showText && (
          <span id={textId} className="font-medium" style={{ color: kinTextColor }}>
            {toneName && nahualName ? `${toneName} ${nahualName}` : `${tone} ${nahual}`}
          </span>
        )}
      </div>
    );
  }

  // Compact variant - icon, text, and kin number
  if (variant === 'compact') {
    return (
      <div
        id={containerId}
        className={cn(
          'flex items-center gap-3',
          layout === 'vertical' && 'flex-col text-center',
          interactive && 'cursor-pointer hover:opacity-80 transition-opacity',
          className
        )}
        onClick={onClick}
        role={interactive ? "button" : "article"}
        aria-label={`Kin ${kin} - ${toneName && nahualName ? `${toneName} ${nahualName}` : `${tone} ${nahual}`}`}
        tabIndex={interactive ? 0 : undefined}
      >
        {showIcon && (
          <div id={iconId} aria-hidden="true">
            <KinIcon
              kinData={kinData}
              size={size}
              variant={iconVariant}
              layout="horizontal"
            />
          </div>
        )}
        <div className={layout === 'vertical' ? 'text-center' : ''}>
          {showKin && kin && (
            <div id={kinId} className="text-sm font-medium text-muted-foreground">
              Kin {kin}
            </div>
          )}
          {showText && (
            <div id={textId} className="font-medium" style={{ color: kinTextColor }}>
              {toneName && nahualName ? `${toneName} ${nahualName}` : `${tone} ${nahual}`}
            </div>
          )}
        </div>
      </div>
    );
  }

  // Oracle variant - specialized for oracle relationships
  if (variant === 'oracle') {
    return (
      <Card
        className={cn(
          'text-center',
          interactive && 'cursor-pointer hover:shadow-md transition-shadow',
          className
        )}
        onClick={onClick}
      >
        <CardHeader className="pb-2">
          {title && <CardTitle className="text-sm">{title}</CardTitle>}
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {showIcon && (
              <div className="flex justify-center">
                <KinIcon
                  kinData={kinData}
                  size={size}
                  variant={iconVariant}
                  layout="horizontal"
                />
              </div>
            )}
            {showText && (
              <div className="text-xs">
                {showKin && kin && (
                  <div className="font-medium">Kin {kin}</div>
                )}
                <div className="text-muted-foreground">
                  {toneName && nahualName ? `${toneName} ${nahualName}` : `${tone} ${nahual}`}
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    );
  }

  // Standard variant with badges
  if (variant === 'standard') {
    if (layout === 'card') {
      return (
        <Card
          className={cn(
            interactive && 'cursor-pointer hover:shadow-md transition-shadow',
            className
          )}
          onClick={onClick}
        >
          <CardHeader>
            {showKin && kin && (
              <CardTitle className="text-center text-xl">
                Kin {kin}
              </CardTitle>
            )}
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center gap-4 mb-4">
              {showIcon && (
                <KinIcon
                  kinData={kinData}
                  size={size}
                  variant={iconVariant}
                  layout="horizontal"
                />
              )}
            </div>

            {showText && (
              <div className="text-center space-y-2">
                <div className="text-lg font-bold" style={{ color: kinTextColor }}>
                  {toneName && nahualName ? `${toneName} ${nahualName}` : `${tone} ${nahual}`}
                </div>

                {showBadges && (
                  <div className="flex justify-center gap-2 flex-wrap">
                    {color && (
                      <Badge style={{ backgroundColor: kinColor, color: onColor(kinColor), border: '1px solid currentColor' }}>
                        {color}
                      </Badge>
                    )}
                    {direction && <Badge variant="outline">{direction}</Badge>}
                    {castle && <Badge variant="secondary">Castillo {castle}</Badge>}
                  </div>
                )}

                {wave && (
                  <div className="text-sm text-muted-foreground">
                    {wave} {wavePosition && `• Posición ${wavePosition}`}
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      );
    }

    // Standard horizontal/vertical layout
    return (
      <div
        className={cn(
          'space-y-3',
          layout === 'horizontal' && 'flex items-center gap-4 space-y-0',
          interactive && 'cursor-pointer hover:opacity-80 transition-opacity',
          className
        )}
        onClick={onClick}
      >
        {showIcon && (
          <div className={layout === 'horizontal' ? 'flex-shrink-0' : 'flex justify-center'}>
            <KinIcon
              kinData={kinData}
              size={size}
              variant={iconVariant}
              layout="horizontal"
            />
          </div>
        )}

        <div className={layout === 'vertical' ? 'text-center' : 'flex-grow'}>
          {showKin && kin && (
            <div className="text-sm font-medium text-muted-foreground mb-1">
              Kin {kin}
            </div>
          )}

          {showText && (
            <div className="font-bold text-lg mb-2" style={{ color: kinTextColor }}>
              {toneName && nahualName ? `${toneName} ${nahualName}` : `${tone} ${nahual}`}
            </div>
          )}

          {showBadges && (
            <div className={cn(
              'flex gap-2 flex-wrap',
              layout === 'vertical' && 'justify-center'
            )}>
              {color && (
                <Badge style={{ backgroundColor: kinColor, color: onColor(kinColor), border: '1px solid currentColor' }}>
                  {color}
                </Badge>
              )}
              {direction && <Badge variant="outline">{direction}</Badge>}
              {castle && <Badge variant="secondary">Castillo {castle}</Badge>}
            </div>
          )}

          {wave && (
            <div className="text-sm text-muted-foreground mt-2">
              {wave} {wavePosition && `• Posición ${wavePosition}`}
            </div>
          )}
        </div>
      </div>
    );
  }

  // Detailed variant - full information display
  if (variant === 'detailed') {
    return (
      <Card
        className={cn(
          'border-2',
          interactive && 'cursor-pointer hover:shadow-lg transition-shadow',
          className
        )}
        style={{ borderColor: kinColor }}
        onClick={onClick}
      >
        <CardHeader>
          {showKin && kin && (
            <CardTitle className="text-center text-2xl">
              Kin {kin}
            </CardTitle>
          )}
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {/* Main display */}
            <div className="flex items-center justify-center gap-4">
              {showIcon && (
                <KinIcon
                  kinData={kinData}
                  size={size}
                  variant={iconVariant}
                  layout="horizontal"
                />
              )}
            </div>

            {showText && (
              <div className="text-center space-y-2">
                <div className="text-xl font-bold" style={{ color: kinTextColor }}>
                  {toneName && nahualName ? `${toneName} ${nahualName}` : `${tone} ${nahual}`}
                </div>

                {showBadges && (
                  <div className="flex justify-center gap-2 flex-wrap">
                    {color && (
                      <Badge style={{ backgroundColor: kinColor, color: onColor(kinColor), border: '1px solid currentColor' }}>
                        {color}
                      </Badge>
                    )}
                    {direction && <Badge variant="outline">{direction}</Badge>}
                    {castle && <Badge variant="secondary">Castillo {castle}</Badge>}
                  </div>
                )}

                {wave && (
                  <div className="text-sm text-muted-foreground">
                    {wave} {wavePosition && `• Posición ${wavePosition}`}
                  </div>
                )}
              </div>
            )}

            {/* Additional information */}
            {(family || chakra || planet) && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm pt-4 border-t">
                {family && (
                  <div>
                    <div className="font-medium text-muted-foreground">Familia</div>
                    <div>{family}</div>
                  </div>
                )}
                {chakra && (
                  <div>
                    <div className="font-medium text-muted-foreground">Chakra</div>
                    <div>{chakra}</div>
                  </div>
                )}
                {planet && (
                  <div>
                    <div className="font-medium text-muted-foreground">Planeta</div>
                    <div>{planet}</div>
                  </div>
                )}
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    );
  }

  return null;
};

export default KinDisplay;
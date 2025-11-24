import React from 'react';
import { useMayaIconPreferences, IconVariant } from '@/hooks/useMayaIconPreferences';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface MayaIconSettingsProps {
  className?: string;
  showPreview?: boolean;
}

export const MayaIconSettings: React.FC<MayaIconSettingsProps> = ({
  className = '',
  showPreview = true
}) => {
  const {
    setGlobalVariant,
    getEffectiveNahualVariant,
    getEffectiveToneVariant,
    resetToDefaults
  } = useMayaIconPreferences();

  const currentNahualVariant = getEffectiveNahualVariant();
  const currentToneVariant = getEffectiveToneVariant();

  const variants: { value: IconVariant; label: string; description: string }[] = [
    {
      value: 'svg',
      label: 'Glifos Auténticos',
      description: 'SVG vectoriales basados en glifos mayas tradicionales'
    },
    {
      value: 'emoji',
      label: 'Emojis Modernos',
      description: 'Emojis intuitivos para fácil reconocimiento'
    },
    {
      value: 'hybrid',
      label: 'Híbrido',
      description: 'Emojis con marco sutil de glifos mayas'
    }
  ];

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="text-lg">🎨 Estilo de Iconos Maya</CardTitle>
        <p className="text-sm text-muted-foreground">
          Elige cómo quieres ver los nahuales y tonos mayas
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Global Variant Selection */}
        <div>
          <h4 className="font-medium mb-3">Estilo Global</h4>
          <div className="grid grid-cols-1 gap-2">
            {variants.map((variant) => (
              <Button
                key={variant.value}
                variant={
                  currentNahualVariant === variant.value &&
                  currentToneVariant === variant.value
                    ? 'default'
                    : 'outline'
                }
                className="justify-start h-auto p-3"
                onClick={() => setGlobalVariant(variant.value)}
              >
                <div className="text-left">
                  <div className="font-medium">{variant.label}</div>
                  <div className="text-xs text-muted-foreground">
                    {variant.description}
                  </div>
                </div>
              </Button>
            ))}
          </div>
        </div>

        {/* Current Settings Display */}
        <div className="pt-2 border-t">
          <h4 className="font-medium mb-2">Configuración Actual</h4>
          <div className="flex gap-2 text-sm">
            <Badge variant="secondary">
              Nahuales: {currentNahualVariant === 'svg' ? 'SVG' :
                        currentNahualVariant === 'emoji' ? 'Emoji' : 'Híbrido'}
            </Badge>
            <Badge variant="secondary">
              Tonos: {currentToneVariant === 'svg' ? 'SVG' :
                     currentToneVariant === 'emoji' ? 'Emoji' : 'Híbrido'}
            </Badge>
          </div>
        </div>

        {/* Preview Section */}
        {showPreview && (
          <div className="pt-2 border-t">
            <h4 className="font-medium mb-2">Vista Previa</h4>
            <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
              <div className="text-2xl">🐊</div>
              <div className="text-sm">
                <div className="font-medium">1 Imix (Dragón)</div>
                <div className="text-muted-foreground">
                  Ejemplo de nahual con el estilo seleccionado
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Reset Button */}
        <div className="pt-2 border-t">
          <Button
            variant="ghost"
            size="sm"
            onClick={resetToDefaults}
            className="text-muted-foreground"
          >
            Restaurar valores por defecto
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
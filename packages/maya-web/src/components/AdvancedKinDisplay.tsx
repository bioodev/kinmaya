import React from 'react';
import { AdvancedMayaData } from '@/lib/advanced-maya-calculations';
import { getNahualColor } from '@/components/icons/nahuales';
import { NahualSVG, ToneSVG } from '@/components/icons/nahuales-svg';
import { useMayaIconPreferences } from '@/hooks/useMayaIconPreferences';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface AdvancedKinDisplayProps {
  mayaData: AdvancedMayaData;
  className?: string;
  id?: string;
}

export const AdvancedKinDisplay: React.FC<AdvancedKinDisplayProps> = ({
  mayaData,
  className = '',
  id: customId
}) => {
  const { getEffectiveNahualVariant, getEffectiveToneVariant } = useMayaIconPreferences();
  const sealColor = getNahualColor(mayaData.seal);

  const nahualVariant = getEffectiveNahualVariant();
  const toneVariant = getEffectiveToneVariant();

  // Generate IDs
  const baseId = customId || `advanced-kin-${mayaData.kin}`;
  const containerId = `${baseId}`;
  const mainCardId = `${baseId}-main-card`;
  const kinTitleId = `${baseId}-kin-title`;
  const iconContainerId = `${baseId}-icons`;
  const toneIconId = `${baseId}-tone-icon`;
  const nahualIconId = `${baseId}-nahual-icon`;
  const nameDisplayId = `${baseId}-name`;
  const badgesId = `${baseId}-badges`;

  return (
    <div id={containerId} className={`space-y-6 ${className}`} role="article" aria-label={`Kin ${mayaData.kin} advanced display`}>
      {/* Main Kin Display */}
      <Card id={mainCardId} className="border-2" style={{ borderColor: sealColor }}>
        <CardHeader>
          <CardTitle id={kinTitleId} className="text-center text-2xl">
            Kin {mayaData.kin}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div id={iconContainerId} className="flex items-center justify-center gap-4 mb-6" role="img" aria-label={`${mayaData.toneName} ${mayaData.sealName} visual representation`}>
            <ToneSVG
              id={toneIconId}
              tone={mayaData.tone}
              size={48}
              color={sealColor}
              variant={toneVariant}
            />
            <NahualSVG
              id={nahualIconId}
              nahual={mayaData.seal}
              size={64}
              color={sealColor}
              variant={nahualVariant}
            />
          </div>

          <div id={nameDisplayId} className="text-center space-y-2">
            <div className="text-xl font-bold">
              {mayaData.toneName} {mayaData.sealName}
            </div>
            <div className="flex justify-center gap-2">
              <Badge style={{ backgroundColor: sealColor, color: 'white' }}>
                {mayaData.color}
              </Badge>
              <Badge variant="outline">{mayaData.direction}</Badge>
              <Badge variant="secondary">Castillo {mayaData.castle}</Badge>
            </div>
            <div className="text-sm text-muted-foreground">
              Onda {mayaData.wave} • Posición {mayaData.wavePosition}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Kin Relationships Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Guide */}
        <Card className="text-center">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Guía</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <ToneSVG
                tone={mayaData.guide.tone}
                size={32}
                color={getNahualColor(mayaData.guide.seal)}
                variant={toneVariant}
              />
              <div className="text-xs">
                <div className="font-medium">Kin {mayaData.guide.kin}</div>
                <div className="text-muted-foreground">
                  {mayaData.guide.toneName} {mayaData.guide.sealName}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Analog */}
        <Card className="text-center">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Análogo</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <ToneSVG
                tone={mayaData.analog.tone}
                size={32}
                color={getNahualColor(mayaData.analog.seal)}
                variant={toneVariant}
              />
              <div className="text-xs">
                <div className="font-medium">Kin {mayaData.analog.kin}</div>
                <div className="text-muted-foreground">
                  {mayaData.analog.toneName} {mayaData.analog.sealName}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Antipode */}
        <Card className="text-center">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Antípoda</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <ToneSVG
                tone={mayaData.antipode.tone}
                size={32}
                color={getNahualColor(mayaData.antipode.seal)}
                variant={toneVariant}
              />
              <div className="text-xs">
                <div className="font-medium">Kin {mayaData.antipode.kin}</div>
                <div className="text-muted-foreground">
                  {mayaData.antipode.toneName} {mayaData.antipode.sealName}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Occult */}
        <Card className="text-center">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Oculto</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <ToneSVG
                tone={mayaData.occult.tone}
                size={32}
                color={getNahualColor(mayaData.occult.seal)}
                variant={toneVariant}
              />
              <div className="text-xs">
                <div className="font-medium">Kin {mayaData.occult.kin}</div>
                <div className="text-muted-foreground">
                  {mayaData.occult.toneName} {mayaData.occult.sealName}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Additional Information */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Información Adicional</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div>
              <div className="font-medium text-muted-foreground">Familia</div>
              <div>{mayaData.family}</div>
            </div>
            <div>
              <div className="font-medium text-muted-foreground">Chakra</div>
              <div>{mayaData.chakra}</div>
            </div>
            <div>
              <div className="font-medium text-muted-foreground">Planeta</div>
              <div>{mayaData.planet}</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdvancedKinDisplay;
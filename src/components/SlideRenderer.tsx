import React from 'react';
import { SlideMeta, SLIDES } from '../data/deckData';
import { SlideShell } from './SlideShell';
import { Slide01Cover, Slide02Strategy, Slide03TopDesign } from './slides/Chapter1Slides';
import { Slide04FlagshipBaseline, Slide05CadLayout, Slide06ProductionSystem } from './slides/Chapter2Slides';
import {
  Slide07TalentSystem,
  Slide08WorkstationCert,
  Slide09TalentMethod1Plus1,
} from './slides/Chapter3Slides';
import {
  Slide10ConfirmedScenarios,
  Slide11SchneiderProductionLine,
  Slide11TwinverseArchitecture,
  Slide12CourseTextbooks,
  Slide13RobotFleet,
} from './slides/Chapter4Slides';
import {
  Slide14DataPipeline,
  Slide15OpcTrustedPlatform,
} from './slides/Chapter5Slides';
import {
  Slide17CommercialModel,
  Slide19ProvenCases,
  Slide20ChongqingBlueprint,
  Slide21Closing,
} from './slides/Chapter6Slides';

interface SlideRendererProps {
  slide: SlideMeta;
  totalSlides?: number;
}

export const SlideRenderer: React.FC<SlideRendererProps> = ({ slide, totalSlides = SLIDES.length }) => {
  const isCoverVariant = slide.id === 1 || slide.id === SLIDES.length;

  const renderContent = () => {
    switch (slide.id) {
      case 1:
        return <Slide01Cover />;
      case 2:
        return <Slide02Strategy />;
      case 3:
        return <Slide03TopDesign />;
      case 4:
        return <Slide04FlagshipBaseline />;
      case 5:
        return <Slide05CadLayout />;
      case 6:
        return <Slide06ProductionSystem />;
      case 7:
        return <Slide07TalentSystem />;
      case 8:
        return <Slide08WorkstationCert />;
      case 9:
        return <Slide09TalentMethod1Plus1 />;
      case 10:
        return <Slide10ConfirmedScenarios />;
      case 11:
        return <Slide11SchneiderProductionLine />;
      case 12:
        return <Slide11TwinverseArchitecture />;
      case 13:
        return <Slide12CourseTextbooks />;
      case 14:
        return <Slide13RobotFleet />;
      case 15:
        return <Slide14DataPipeline />;
      case 16:
        return <Slide15OpcTrustedPlatform />;
      case 17:
        return <Slide17CommercialModel />;
      case 18:
        return <Slide19ProvenCases />;
      case 19:
        return <Slide20ChongqingBlueprint />;
      case 20:
        return <Slide21Closing totalSlides={totalSlides} />;
      default:
        return null;
    }
  };

  return (
    <SlideShell
      slide={slide}
      totalSlides={totalSlides}
      variant={isCoverVariant ? 'cover' : 'light'}
    >
      {renderContent()}
    </SlideShell>
  );
};

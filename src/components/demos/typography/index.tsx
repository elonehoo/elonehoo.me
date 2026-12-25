import type { ComponentType } from 'react'
import { CjkLatinPairingFigure, CjkLineBreaksFigure, OpticalCenterFigure } from './CjkFigures'
import { LinearHierarchyFigure, SettingsProximityFigure, ZoomedOutPagesFigure } from './HierarchyFigures'
import {
  CraftAgentsScaleFigure,
  EmSquareFigure,
  FontMetricsFigure,
  FontSwapHeadingFigure,
  InlineCodePairingFigure,
  XHeightFigure,
} from './MetricsAndLoadingFigures'
import {
  AlphabetTestFigure,
  DescenderFigure,
  KerningPairFigure,
  LabelToHeadlineFigure,
  TrackingFigure,
  TypographyPlaygroundFigure,
} from './SpacingFigures'
import { IaWriterWidthFigure, TypefacePairingsFigure } from './TypefaceFigures'
import {
  JustificationFigure,
  LastWordFigure,
  NonbreakingSpaceFigure,
  RagFigure,
  TaglineFigure,
} from './TypesettingFigures'

const typographyFigures: Record<string, ComponentType> = {
  ZoomedOutPagesFigure,
  LinearHierarchyFigure,
  SettingsProximityFigure,
  AlphabetTestFigure,
  DescenderFigure,
  LabelToHeadlineFigure,
  TrackingFigure,
  KerningPairFigure,
  TypographyPlaygroundFigure,
  RagFigure,
  JustificationFigure,
  NonbreakingSpaceFigure,
  LastWordFigure,
  TaglineFigure,
  TypefacePairingsFigure,
  IaWriterWidthFigure,
  EmSquareFigure,
  XHeightFigure,
  FontMetricsFigure,
  InlineCodePairingFigure,
  CjkLatinPairingFigure,
  OpticalCenterFigure,
  CjkLineBreaksFigure,
  CraftAgentsScaleFigure,
  FontSwapHeadingFigure,
}

export default function TypographyFigure({ name }: { name?: string }) {
  const Figure = name ? typographyFigures[name] : undefined

  if (!Figure)
    return null

  return <Figure />
}

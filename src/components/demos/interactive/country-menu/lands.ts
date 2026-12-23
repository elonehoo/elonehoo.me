import type { Lang } from './words'

/** Layers used by the country illustration animation. */
export type Part = { kind: 'fireworks', late: number, bursts: Burst[] } | ({ src: string, late: number } & (
  | { kind: 'rise' }
  | { kind: 'lay' }
  | { kind: 'spin', x: number, y: number, speed: number }
  | { kind: 'float', sway: number }
  | { kind: 'fall', x: number, y: number }
  | { kind: 'cross', from: number, to: number, takes: number, bob: number, climb?: number }
  | { kind: 'birds', frames: number, flock: Bird[] }
  | { kind: 'petals', frames: number, count: number }
  | { kind: 'sea', frames: number, high: number }
  | { kind: 'lights', show: 'lamps' | 'lines' }
  | { kind: 'smoke', frames: number, from: number, to: number, takes: number, planes: { x: number, y: number, colour: 0 | 1 | 2 }[] }
))
export type Burst = { x: number, y: number, r: number, late: number, colour: string }
export type Bird = { from: [number, number], to: [number, number], late: number, takes: number, size: number, beat: number, lift: number }

// The original scene uses rendered WebP layers. These local SVG layers keep the demo self-contained.
const at = (lang: Lang, name: string) => `/media/countries/${lang}/${name}.webp`

export const LANDS: Record<Lang, Part[]> = {
  tr: [
    { src: at('tr', 'sea'), kind: 'sea', late: 0, frames: 24, high: 8.27 },
    { src: at('tr', 'balloon2'), kind: 'float', late: .26, sway: 1.3 },
    { src: at('tr', 'balloon3'), kind: 'float', late: .22, sway: 2.6 },
    { src: at('tr', 'back'), kind: 'rise', late: 0 },
    { src: at('tr', 'mosque'), kind: 'rise', late: .04 },
    { src: at('tr', 'balloon1'), kind: 'float', late: .18, sway: 0 },
    { src: at('tr', 'tower'), kind: 'rise', late: .1 },
    { src: at('tr', 'houses'), kind: 'rise', late: .15 },
    { src: at('tr', 'ferry'), kind: 'cross', late: 0, from: -118, to: 6, takes: 2.1, bob: .4 },
    { src: at('tr', 'gull'), kind: 'birds', late: 0, frames: 16, flock: [
      { from: [-16, 74], to: [214, 14], late: .02, takes: 2, size: 25, beat: 2.3, lift: 12 },
      { from: [-20, 100], to: [176, 44], late: .16, takes: 2, size: 19, beat: 2.7, lift: 10 },
      { from: [-14, 50], to: [196, 2], late: .28, takes: 2, size: 15, beat: 3, lift: 6 },
      { from: [40, 128], to: [250, 52], late: .1, takes: 1.9, size: 21, beat: 2.5, lift: 16 },
      { from: [-24, 30], to: [150, 12], late: .4, takes: 2, size: 12, beat: 3.2, lift: 4 },
    ] },
  ],
  en: [
    { src: at('en', 'towers'), kind: 'rise', late: 0 },
    { src: at('en', 'street'), kind: 'rise', late: .08 },
    { src: at('en', 'liberty'), kind: 'rise', late: .14 },
    { src: at('en', 'road'), kind: 'lay', late: 0 },
    { src: at('en', 'cab2'), kind: 'cross', late: .1, from: 122, to: -96, takes: 1.9, bob: .15 },
    { src: at('en', 'cab1'), kind: 'cross', late: 0, from: -134, to: 92, takes: 1.95, bob: .15 },
    { src: at('en', 'pigeon'), kind: 'birds', late: 0, frames: 16, flock: [
      { from: [-14, 40], to: [190, 26], late: .1, takes: 1.8, size: 13, beat: 4.2, lift: 10 },
      { from: [-24, 48], to: [182, 32], late: .14, takes: 1.8, size: 12, beat: 4.6, lift: 11 },
      { from: [-20, 28], to: [186, 16], late: .2, takes: 1.8, size: 11, beat: 4.4, lift: 9 },
      { from: [-36, 38], to: [172, 24], late: .16, takes: 1.8, size: 12, beat: 4.1, lift: 12 },
      { from: [-40, 56], to: [168, 42], late: .22, takes: 1.8, size: 10, beat: 4.8, lift: 10 },
    ] },
  ],
  de: [
    { src: at('de', 'alps'), kind: 'rise', late: 0 },
    { src: at('de', 'valley'), kind: 'rise', late: .03 },
    { src: at('de', 'train'), kind: 'cross', late: .46, from: 172, to: -122, takes: 1.95, bob: 0 },
    { src: at('de', 'village'), kind: 'rise', late: .08 },
    { src: at('de', 'hill'), kind: 'rise', late: .06 },
    { src: at('de', 'castle'), kind: 'rise', late: .1 },
    { src: at('de', 'road'), kind: 'lay', late: 0 },
    { src: at('de', 'beetle'), kind: 'cross', late: 0, from: -132, to: 70, takes: 1.95, bob: .25 },
    { src: at('de', 'leaf'), kind: 'petals', late: .1, frames: 24, count: 30 },
  ],
  es: [
    { src: at('es', 'sagrada'), kind: 'rise', late: 0 },
    { src: at('es', 'land'), kind: 'rise', late: .06 },
    { src: at('es', 'mills'), kind: 'rise', late: .06 },
    { src: at('es', 'sails1'), kind: 'spin', late: .06, x: 171, y: 102.6, speed: 95 },
    { src: at('es', 'sails0'), kind: 'spin', late: .06, x: 157.5, y: 97.3, speed: 80 },
    { src: at('es', 'rose'), kind: 'petals', late: .1, frames: 24, count: 34 },
  ],
  pt: [
    { src: at('pt', 'sugarloaf'), kind: 'rise', late: .04 },
    { src: at('pt', 'car'), kind: 'cross', late: .04, from: 0, to: 12, takes: 2, bob: 0, climb: 19 },
    { src: at('tr', 'sea'), kind: 'sea', late: 0, frames: 24, high: 8.27 },
    { src: at('pt', 'corcovado'), kind: 'rise', late: 0 },
    { src: at('pt', 'christ'), kind: 'rise', late: 0 },
    { src: at('pt', 'town'), kind: 'rise', late: .12 },
    { src: at('pt', 'palms'), kind: 'rise', late: .17 },
    { src: at('pt', 'macaw'), kind: 'birds', late: 0, frames: 16, flock: [
      { from: [-16, 70], to: [206, 20], late: .04, takes: 1.95, size: 25, beat: 2.8, lift: 10 },
      { from: [-26, 92], to: [180, 38], late: .16, takes: 1.95, size: 20, beat: 3.1, lift: 12 },
      { from: [-18, 40], to: [190, 6], late: .28, takes: 1.95, size: 16, beat: 3.3, lift: 6 },
    ] },
  ],
  zh: [
    { src: at('zh', 'lantern2'), kind: 'float', late: .24, sway: 1.3 },
    { src: at('zh', 'hills'), kind: 'rise', late: 0 },
    { src: at('zh', 'temple'), kind: 'rise', late: .07 },
    { src: at('zh', 'front'), kind: 'rise', late: .13 },
    { src: at('zh', 'lantern1'), kind: 'float', late: .2, sway: 2.4 },
    { src: at('zh', 'lantern3'), kind: 'float', late: .16, sway: .7 },
    { src: at('zh', 'lantern0'), kind: 'float', late: .12, sway: 0 },
  ],
  fr: [
    { src: at('fr', 'fields'), kind: 'rise', late: .08 },
    { src: at('fr', 'park'), kind: 'rise', late: .12 },
    { src: at('fr', 'tower'), kind: 'rise', late: 0 },
    { src: at('fr', 'hill'), kind: 'rise', late: .04 },
    { src: at('fr', 'houses'), kind: 'rise', late: .1 },
    { src: at('fr', 'place'), kind: 'rise', late: .08 },
    { src: at('fr', 'road'), kind: 'lay', late: 0 },
    { src: at('fr', 'riders'), kind: 'birds', late: 0, frames: 40, flock: [{ from: [-30, 102.6], to: [262, 102.6], late: 0, takes: 2, size: 54, beat: 1.5, lift: 0 }] },
    { src: at('fr', 'smoke'), kind: 'smoke', late: .12, from: -238, to: 236, takes: 1.75, frames: 24, planes: [-3, -2, -1, 0, 1, 2, 3].map(k => ({ x: 219.4 - Math.abs(k) * 7.6, y: 10.6 - k * 2.48, colour: k > 1 ? 0 : k < -1 ? 2 : 1 })) },
    { src: at('fr', 'jets'), kind: 'cross', late: .12, from: -238, to: 236, takes: 1.75, bob: 0 },
  ],
  ar: [
    { kind: 'fireworks', late: .5, bursts: [
      { x: 178, y: 33, r: 19, late: 0, colour: '#d8961a' }, { x: 224, y: 26, r: 17, late: .2, colour: '#c9772b' }, { x: 184, y: 14, r: 12, late: .44, colour: '#e3ae3c' },
      { x: 163, y: 50, r: 13, late: .62, colour: '#c9772b' }, { x: 217, y: 14, r: 14, late: .8, colour: '#d8961a' }, { x: 175, y: 28, r: 16, late: 1, colour: '#e3ae3c' },
    ] },
    { src: at('ar', 'oldtown'), kind: 'rise', late: .04 },
    { src: at('ar', 'creek'), kind: 'rise', late: .04 },
    { src: at('ar', 'dhow'), kind: 'cross', late: .56, from: 60, to: 26, takes: 1.95, bob: .3 },
    { src: at('ar', 'abra'), kind: 'cross', late: .6, from: -52, to: -16, takes: 1.95, bob: .25 },
    { src: at('ar', 'skyline'), kind: 'rise', late: 0 },
    { src: at('ar', 'burj'), kind: 'rise', late: .05 },
    { src: at('ar', 'lines-lit'), kind: 'lights', late: .05, show: 'lines' },
    { src: at('ar', 'lamps-lit'), kind: 'lights', late: .05, show: 'lamps' },
    { src: at('ar', 'sail'), kind: 'rise', late: .1 },
    { src: at('ar', 'front'), kind: 'rise', late: .15 },
    { src: at('ar', 'fountain'), kind: 'rise', late: .34 },
    { src: at('ar', 'road'), kind: 'lay', late: 0 },
    { src: at('ar', 'car'), kind: 'cross', late: .05, from: -134, to: 72, takes: 1.8, bob: .1 },
    { src: at('ar', 'falcon'), kind: 'birds', late: 0, frames: 32, flock: [
      { from: [-18, 74], to: [216, 16], late: .06, takes: 1.9, size: 28, beat: 1.9, lift: 14 },
      { from: [-24, 44], to: [170, 8], late: .24, takes: 1.95, size: 17, beat: 2.3, lift: 8 },
    ] },
  ],
  hi: [
    { src: at('hi', 'bazaar'), kind: 'rise', late: .06 },
    { src: at('hi', 'taj'), kind: 'rise', late: 0 },
    { src: at('hi', 'gates'), kind: 'rise', late: .07 },
    { src: at('hi', 'garden'), kind: 'rise', late: .13 },
    { src: at('hi', 'kite0'), kind: 'float', late: .16, sway: 0 },
    { src: at('hi', 'kite1'), kind: 'float', late: .22, sway: 1.7 },
    { src: at('hi', 'road'), kind: 'lay', late: 0 },
    { src: at('hi', 'truck'), kind: 'cross', late: 0, from: 150, to: -28, takes: 1.95, bob: .25 },
    { src: at('hi', 'tuk3'), kind: 'cross', late: 0, from: 118, to: -78, takes: 1.95, bob: .35 },
    { src: at('hi', 'tuk4'), kind: 'cross', late: 0, from: 196, to: 22, takes: 1.95, bob: .35 },
    { src: at('hi', 'tuk1'), kind: 'cross', late: 0, from: -164, to: 22, takes: 1.95, bob: .3 },
    { src: at('hi', 'tuk0'), kind: 'cross', late: 0, from: -132, to: 62, takes: 1.95, bob: .35 },
    { src: at('hi', 'tuk2'), kind: 'cross', late: 0, from: -196, to: -14, takes: 1.95, bob: .35 },
    { src: at('hi', 'parakeet'), kind: 'birds', late: 0, frames: 16, flock: [
      { from: [-16, 62], to: [206, 18], late: .06, takes: 1.85, size: 19, beat: 3.4, lift: 12 },
      { from: [-26, 78], to: [186, 32], late: .16, takes: 1.85, size: 16, beat: 3.7, lift: 13 },
      { from: [-18, 38], to: [192, 6], late: .26, takes: 1.85, size: 13, beat: 3.9, lift: 8 },
    ] },
    { src: at('hi', 'marigold'), kind: 'petals', late: .1, frames: 24, count: 34 },
  ],
  ja: [
    { src: at('ja', 'fuji'), kind: 'rise', late: 0 },
    { src: at('ja', 'trees'), kind: 'rise', late: .06 },
    { src: at('ja', 'pagoda'), kind: 'rise', late: .1 },
    { src: at('ja', 'torii'), kind: 'rise', late: .15 },
    { src: at('ja', 'sakura'), kind: 'rise', late: .18 },
    { src: at('ja', 'track'), kind: 'lay', late: 0 },
    { src: at('ja', 'train'), kind: 'cross', late: .05, from: -190, to: 40, takes: 1.95, bob: 0 },
    { src: at('ja', 'petal'), kind: 'petals', late: .1, frames: 24, count: 46 },
  ],
}

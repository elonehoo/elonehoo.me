import { useSyncExternalStore } from 'react'

export type LinearLayer = 'space' | 'weight' | 'color' | 'size'
export type LinearAnnotationTarget = 'heading' | 'body' | 'size' | 'strong' | 'gaps' | 'gap-above' | 'gap-below' | null

export interface LinearHierarchyState {
  locked: Record<LinearLayer, boolean>
  previewLayer: LinearLayer | null
  previewAll: boolean
  annotation: LinearAnnotationTarget
}

export interface LabelToHeadlineState {
  mode: 'uniform' | 'tuned'
  previewTuned: boolean
}

export interface FontMetricsState {
  mode: 'nominal' | 'matched'
  previewMatched: boolean
}

export const LINEAR_LAYERS: readonly LinearLayer[] = ['space', 'weight', 'color', 'size']

const DEFAULT_LINEAR_LOCKED: Record<LinearLayer, boolean> = {
  space: true,
  weight: false,
  color: false,
  size: false,
}

const ALL_LINEAR_LOCKED: Record<LinearLayer, boolean> = {
  space: true,
  weight: true,
  color: true,
  size: true,
}

function createStore<T>(initial: T) {
  let state = initial
  const listeners = new Set<() => void>()

  return {
    getSnapshot: () => state,
    setState: (updater: T | ((prev: T) => T)) => {
      state = typeof updater === 'function' ? (updater as (prev: T) => T)(state) : updater
      for (const listener of listeners)
        listener()
    },
    subscribe: (listener: () => void) => {
      listeners.add(listener)
      return () => {
        listeners.delete(listener)
      }
    },
    reset: () => {
      state = initial
      for (const listener of listeners)
        listener()
    },
  }
}

export const linearHierarchyStore = createStore<LinearHierarchyState>({
  locked: { ...DEFAULT_LINEAR_LOCKED },
  previewLayer: null,
  previewAll: false,
  annotation: null,
})

export const labelToHeadlineStore = createStore<LabelToHeadlineState>({
  mode: 'uniform',
  previewTuned: false,
})

export const fontMetricsStore = createStore<FontMetricsState>({
  mode: 'nominal',
  previewMatched: false,
})

export function useLinearHierarchyState() {
  return useSyncExternalStore(
    linearHierarchyStore.subscribe,
    linearHierarchyStore.getSnapshot,
    linearHierarchyStore.getSnapshot,
  )
}

export function setAllLinearLayers(enabled: boolean) {
  linearHierarchyStore.setState({
    locked: enabled ? { ...ALL_LINEAR_LOCKED } : { ...DEFAULT_LINEAR_LOCKED },
    previewLayer: null,
    previewAll: false,
    annotation: null,
  })
}

export function useLabelToHeadlineState() {
  return useSyncExternalStore(
    labelToHeadlineStore.subscribe,
    labelToHeadlineStore.getSnapshot,
    labelToHeadlineStore.getSnapshot,
  )
}

export function useFontMetricsState() {
  return useSyncExternalStore(
    fontMetricsStore.subscribe,
    fontMetricsStore.getSnapshot,
    fontMetricsStore.getSnapshot,
  )
}

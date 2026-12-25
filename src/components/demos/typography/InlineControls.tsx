import type { ReactNode } from 'react'
import type { LinearAnnotationTarget } from './store'
import {
  fontMetricsStore,
  labelToHeadlineStore,
  LINEAR_LAYERS,
  linearHierarchyStore,
  setAllLinearLayers,
  useFontMetricsState,
  useLabelToHeadlineState,
  useLinearHierarchyState,
} from './store'

function InlineSwitch({
  pressed,
  previewing,
  onPreviewChange,
  onToggle,
  children,
}: {
  pressed: boolean
  previewing: boolean
  onPreviewChange: (next: boolean) => void
  onToggle: (next: boolean) => void
  children: ReactNode
}) {
  const checked = pressed || previewing

  return (
    <button
      type="button"
      aria-pressed={pressed}
      className="mx-0.5 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-gray-6 bg-gray-3/80 py-px pl-1.5 pr-2 align-baseline text-[0.9em] leading-[1.4] text-inherit transition-colors duration-150 hover:border-action/60 focus-visible:outline-2 focus-visible:outline-action focus-visible:outline-offset-2 dark:border-gray-6 dark:bg-gray-4/70"
      onClick={() => onToggle(!pressed)}
      onPointerEnter={(e) => {
        if ((e.pointerType === 'mouse' || e.pointerType === 'pen') && !pressed)
          onPreviewChange(true)
      }}
      onPointerLeave={() => {
        if (previewing)
          onPreviewChange(false)
      }}
      onBlur={() => {
        if (previewing)
          onPreviewChange(false)
      }}
    >
      <span
        aria-hidden="true"
        className={`inline-flex h-[11px] w-[18px] shrink-0 items-center rounded-full p-0.5 transition-colors duration-150 ${
          pressed ? 'bg-action' : checked ? 'bg-gray-10' : 'bg-gray-7'
        }`}
      >
        <span
          className={`h-[7px] w-[7px] rounded-full bg-white transition-transform duration-150 dark:bg-gray-1 ${
            checked ? 'translate-x-[7px]' : 'translate-x-0'
          }`}
        />
      </span>
      <span>{children}</span>
    </button>
  )
}

export function TypographyInlineControl({
  kind,
  target,
  children,
}: {
  kind?: string
  target?: string
  children: ReactNode
}) {
  const linear = useLinearHierarchyState()
  const lth = useLabelToHeadlineState()
  const metrics = useFontMetricsState()

  if (kind === 'linear-all') {
    const allLocked = LINEAR_LAYERS.every(layer => linear.locked[layer])
    return (
      <InlineSwitch
        pressed={allLocked}
        previewing={linear.previewAll}
        onPreviewChange={next => linearHierarchyStore.setState(prev => ({ ...prev, previewAll: next }))}
        onToggle={next => setAllLinearLayers(next)}
      >
        {children}
      </InlineSwitch>
    )
  }

  if (kind === 'linear-annotation' && target) {
    const ann = target as LinearAnnotationTarget
    return (
      <span
        className="cursor-default rounded-[3px] border-b border-b-dashed border-action/55 transition-colors duration-150 hover:bg-action/14"
        onPointerEnter={(e) => {
          if (e.pointerType !== 'mouse' && e.pointerType !== 'pen')
            return
          linearHierarchyStore.setState(prev => ({ ...prev, annotation: ann, previewAll: true }))
        }}
        onPointerLeave={() => {
          linearHierarchyStore.setState(prev => ({ ...prev, annotation: null, previewAll: false }))
        }}
      >
        {children}
      </span>
    )
  }

  if (kind === 'label-tuned') {
    const pressed = lth.mode === 'tuned'
    return (
      <InlineSwitch
        pressed={pressed}
        previewing={lth.previewTuned}
        onPreviewChange={next => labelToHeadlineStore.setState(prev => ({ ...prev, previewTuned: next }))}
        onToggle={next => labelToHeadlineStore.setState({ mode: next ? 'tuned' : 'uniform', previewTuned: false })}
      >
        {children}
      </InlineSwitch>
    )
  }

  if (kind === 'xheight-matched') {
    const pressed = metrics.mode === 'matched'
    return (
      <InlineSwitch
        pressed={pressed}
        previewing={metrics.previewMatched}
        onPreviewChange={next => fontMetricsStore.setState(prev => ({ ...prev, previewMatched: next }))}
        onToggle={next => fontMetricsStore.setState({ mode: next ? 'matched' : 'nominal', previewMatched: false })}
      >
        {children}
      </InlineSwitch>
    )
  }

  return <span>{children}</span>
}

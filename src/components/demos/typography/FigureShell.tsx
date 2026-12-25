import type { HTMLAttributes, KeyboardEvent, PointerEvent, ReactNode } from 'react'
import { useEffect, useId, useRef, useState } from 'react'
import { FONT_STACKS, useTypographyFonts } from './fonts'

export const ACTION_BTN_BASE
  = 'inline-flex min-h-7 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-[7px] border border-gray-5 bg-white px-2.5 py-1 text-[12px] font-medium leading-[1.2] text-gray-11 shadow-[0_1px_2px_rgb(0_0_0/0.06)] transition-colors duration-150 hover:text-gray-12 focus-visible:outline-2 focus-visible:outline-action focus-visible:outline-offset-2 disabled:cursor-default disabled:op-40 dark:border-gray-6 dark:bg-gray-3 dark:text-gray-11 dark:shadow-[0_1px_2px_rgb(0_0_0/0.35)] dark:hover:text-gray-12'

export const ICON_BTN_BASE
  = 'inline-flex h-[26px] w-[26px] cursor-pointer items-center justify-center rounded-md bg-transparent p-0 text-gray-9 transition-colors duration-150 hover:bg-gray-3 hover:text-gray-12 focus-visible:outline-2 focus-visible:outline-action focus-visible:outline-offset-2 disabled:cursor-default disabled:op-35 dark:text-gray-11/75 dark:hover:bg-gray-4 dark:hover:text-gray-12'

export const RESIZE_ROW_CLASS = 'relative py-2.5 not-first:border-t not-first:border-gray-5 dark:not-first:border-gray-5'
export const RESIZE_ROW_LABEL_CLASS
  = 'mb-1.5 flex items-baseline gap-1.5 text-[12px] font-medium text-gray-11 @[460px]:absolute @[460px]:left-[-112px] @[460px]:top-3 @[460px]:mb-0 @[460px]:w-[102px] @[460px]:flex-col @[460px]:gap-0.5'

export function FigureRoot({
  ariaLabel,
  caption,
  children,
}: {
  ariaLabel: string
  caption?: ReactNode
  children: ReactNode
}) {
  useTypographyFonts()

  return (
    <figure
      className="not-prose typo-demo @container my-6 w-full text-gray-12"
      style={{ fontFamily: FONT_STACKS.inter }}
      aria-label={ariaLabel}
    >
      <div className="overflow-hidden rounded-[14px] border border-gray-5 bg-gray-2 dark:border-gray-5 dark:bg-gray-2">
        {children}
      </div>
      {caption && (
        <figcaption className="mt-2 px-1 text-center text-[12.5px] leading-[1.55] text-gray-9 dark:text-gray-11/80">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}

export function FigureCanvas({
  children,
  flush = false,
  className = '',
}: {
  children: ReactNode
  flush?: boolean
  className?: string
}) {
  return (
    <div
      className={`${flush ? 'p-0' : 'flex flex-col gap-2.5 p-3 @[480px]:gap-3 @[480px]:p-4'} ${className}`.trim()}
    >
      {children}
    </div>
  )
}

export function FigureCard({
  children,
  className = '',
  style,
  ...rest
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      {...rest}
      style={style}
      className={`relative rounded-[10px] border border-gray-4 bg-white text-gray-12 shadow-[0_1px_2px_rgb(0_0_0/0.04)] dark:border-gray-5 dark:bg-gray-3 dark:shadow-[0_1px_3px_rgb(0_0_0/0.3)] ${className}`.trim()}
    >
      {children}
    </div>
  )
}

export function FigureBar({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div className={`flex items-center justify-between gap-2.5 px-3 pb-3 pt-2.5 @[480px]:px-4 @[480px]:pb-3.5 ${className}`.trim()}>
      {children}
    </div>
  )
}

export interface SegmentOption<T extends string> {
  value: T
  label: string
}

export function SegmentedControl<T extends string>({
  ariaLabel,
  options,
  value,
  onChange,
  hoverPreview = true,
}: {
  ariaLabel: string
  options: readonly SegmentOption<T>[]
  value: T
  onChange: (next: T) => void
  hoverPreview?: boolean
}) {
  return (
    <div
      className="inline-flex items-center gap-0.5 rounded-[9px] border border-gray-5 bg-gray-3/85 p-[3px] dark:border-gray-5 dark:bg-gray-4/70"
      role="radiogroup"
      aria-label={ariaLabel}
    >
      {options.map((opt) => {
        const active = opt.value === value
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={active}
            className={`relative inline-flex min-h-[26px] cursor-pointer items-center justify-center whitespace-nowrap rounded-md px-2.5 py-1 text-[12px] font-medium leading-[1.2] transition-all duration-150 focus-visible:outline-2 focus-visible:outline-action focus-visible:outline-offset-2 ${
              active
                ? 'bg-white text-gray-12 shadow-[0_1px_2px_rgb(0_0_0/0.08)] dark:bg-gray-2 dark:text-gray-12 dark:shadow-[0_1px_2px_rgb(0_0_0/0.35)]'
                : 'bg-transparent text-gray-9 hover:text-gray-12 dark:text-gray-11/75 dark:hover:text-gray-12'
            }`}
            onClick={() => onChange(opt.value)}
            onPointerEnter={(e) => {
              if (hoverPreview && (e.pointerType === 'mouse' || e.pointerType === 'pen'))
                onChange(opt.value)
            }}
          >
            {opt.label}
          </button>
        )
      })}
    </div>
  )
}

export function RangeSlider({
  ariaLabel,
  ariaValueText,
  min,
  max,
  step,
  value,
  onChange,
  className = '',
}: {
  ariaLabel: string
  ariaValueText?: string
  min: number
  max: number
  step: number
  value: number
  onChange: (next: number) => void
  className?: string
}) {
  const id = useId()
  const rawPct = max > min ? ((value - min) / (max - min)) * 100 : 0
  const pct = Math.max(0, Math.min(100, rawPct))

  return (
    <div className={`relative flex h-7 w-full items-center ${className}`.trim()}>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-label={ariaLabel}
        aria-valuetext={ariaValueText}
        className="peer absolute inset-0 z-10 m-0 h-full w-full cursor-pointer opacity-0"
        onChange={e => onChange(Number(e.currentTarget.value))}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none relative h-1.5 w-full rounded-full bg-gray-4 dark:bg-gray-5"
      >
        <div
          className="absolute inset-y-0 left-0 rounded-full bg-action"
          style={{ width: `${pct}%` }}
        />
      </div>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border border-gray-6 bg-white shadow-[0_1px_3px_rgb(0_0_0/0.2)] transition-shadow duration-100 peer-focus-visible:ring-2 peer-focus-visible:ring-action peer-focus-visible:ring-offset-2 dark:border-gray-7 dark:bg-gray-12"
        style={{ left: `calc(8px + (100% - 16px) * ${pct / 100})` }}
      />
    </div>
  )
}

export function ResizableColumnStage({
  initialWidth,
  children,
}: {
  initialWidth: number
  children: (width: number) => ReactNode
}) {
  const trackRef = useRef<HTMLDivElement>(null)
  const dragRef = useRef<{ id: number, startX: number, startWidth: number } | null>(null)
  const [maxWidth, setMaxWidth] = useState(320)
  const [customWidth, setCustomWidth] = useState<number | null>(null)
  const [dragging, setDragging] = useState(false)

  useEffect(() => {
    const el = trackRef.current
    if (!el)
      return

    const update = () => {
      const rect = el.getBoundingClientRect()
      if (rect.width > 0)
        setMaxWidth(Math.floor(rect.width))
    }

    update()
    const observer = new ResizeObserver(update)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const minWidth = Math.min(172, maxWidth)
  const clamp = (v: number) => Math.min(maxWidth, Math.max(minWidth, Math.round(v)))
  const defaultWidth = clamp(Math.min(initialWidth, maxWidth - 10))
  const width = clamp(customWidth ?? defaultWidth)

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (!e.isPrimary || (e.pointerType === 'mouse' && e.button !== 0))
      return
    e.currentTarget.setPointerCapture(e.pointerId)
    e.currentTarget.focus({ preventScroll: true })
    dragRef.current = { id: e.pointerId, startX: e.clientX, startWidth: width }
    setDragging(true)
  }

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current || dragRef.current.id !== e.pointerId)
      return
    setCustomWidth(clamp(dragRef.current.startWidth + e.clientX - dragRef.current.startX))
  }

  const handlePointerEnd = (e: PointerEvent<HTMLDivElement>) => {
    if (dragRef.current?.id !== e.pointerId)
      return
    dragRef.current = null
    setDragging(false)
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 10 : 2
    let next: number | null = null
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown')
      next = width - step
    else if (e.key === 'ArrowRight' || e.key === 'ArrowUp')
      next = width + step
    else if (e.key === 'Home')
      next = minWidth
    else if (e.key === 'End')
      next = maxWidth

    if (next === null)
      return
    e.preventDefault()
    setCustomWidth(clamp(next))
  }

  return (
    <>
      <FigureBar className="pb-2">
        <span className="inline-flex items-center gap-2 text-[12px] text-gray-9 dark:text-gray-11/80">
          拖动边缘改变行宽
          <span
            className="tabular-nums text-gray-12"
            style={{ fontFamily: FONT_STACKS.mono }}
          >
            {width}
            px
          </span>
        </span>
        <button
          type="button"
          className={ACTION_BTN_BASE}
          disabled={width === defaultWidth}
          onClick={() => setCustomWidth(null)}
        >
          重置
        </button>
      </FigureBar>
      <div className="px-3 pb-3 @[480px]:px-4 @[480px]:pb-4">
        <FigureCard className="select-none overflow-hidden">
          <div ref={trackRef} className="ml-4 mr-[26px] @[460px]:ml-[128px]">
            <div className="relative max-w-full py-1.5" style={{ width: `${width}px` }}>
              {children(width)}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-[calc(100%+8px)] w-[100cqi] bg-gray-2/65 dark:bg-gray-2/55"
              />
              <div
                role="slider"
                tabIndex={0}
                aria-label="行宽"
                aria-valuemin={minWidth}
                aria-valuemax={maxWidth}
                aria-valuenow={width}
                aria-valuetext={`${width}px`}
                className="group absolute inset-y-0 left-[calc(100%+8px)] z-2 flex w-[34px] -translate-x-1/2 cursor-ew-resize touch-pan-y items-center justify-center outline-none"
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerEnd}
                onPointerCancel={handlePointerEnd}
                onLostPointerCapture={handlePointerEnd}
                onKeyDown={handleKeyDown}
              >
                <span aria-hidden="true" className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-gray-6" />
                <span
                  aria-hidden="true"
                  className={`relative w-1 rounded-full transition-all duration-150 ${
                    dragging
                      ? 'h-11 bg-gray-12'
                      : 'h-[34px] bg-gray-8 group-hover:bg-gray-11 group-focus-visible:bg-action'
                  }`}
                />
              </div>
            </div>
          </div>
        </FigureCard>
      </div>
    </>
  )
}

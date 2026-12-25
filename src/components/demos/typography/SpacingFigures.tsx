import { useEffect, useRef, useState } from 'react'
import { FONT_STACKS } from './fonts'
import { ACTION_BTN_BASE, FigureBar, FigureCanvas, FigureCard, FigureRoot, ICON_BTN_BASE, RangeSlider, SegmentedControl } from './FigureShell'
import { labelToHeadlineStore, useLabelToHeadlineState } from './store'

/* ==================== Fig 04: Line Measure Test (CJK 20 / 40 / 60 字) ==================== */

const MEASURE_PROBE = '一二三四五六七八九十一二三四五六七八九十'

export function AlphabetTestFigure() {
  const [count, setCount] = useState<'1' | '2' | '3'>('2')
  const [unitWidth, setUnitWidth] = useState(250)
  const [availableWidth, setAvailableWidth] = useState(440)
  const [overflow, setOverflow] = useState(false)

  const cardRef = useRef<HTMLDivElement>(null)
  const probeRef = useRef<HTMLSpanElement>(null)
  const proseRef = useRef<HTMLParagraphElement>(null)

  const multiplier = Number(count)
  const naturalColWidth = Math.ceil(unitWidth * multiplier)
  const proseScale = availableWidth > 0 && naturalColWidth > availableWidth ? availableWidth / naturalColWidth : 1
  const renderedColWidth = Math.round(naturalColWidth * proseScale)

  useEffect(() => {
    const card = cardRef.current
    const probe = probeRef.current
    if (!card || !probe)
      return

    let disposed = false
    const measure = () => {
      if (disposed)
        return
      const probeW = probe.getBoundingClientRect().width
      if (probeW > 50)
        setUnitWidth(probeW)
      const cs = getComputedStyle(card)
      const padX = Number.parseFloat(cs.paddingLeft) + Number.parseFloat(cs.paddingRight)
      setAvailableWidth(Math.max(0, card.clientWidth - padX))
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(card)
    document.fonts?.ready.then(measure)
    document.fonts?.addEventListener('loadingdone', measure)
    return () => {
      disposed = true
      observer.disconnect()
      document.fonts?.removeEventListener('loadingdone', measure)
    }
  }, [])

  useEffect(() => {
    const card = cardRef.current
    const prose = proseRef.current
    if (!card || !prose)
      return

    const checkOverflow = () => {
      const cs = getComputedStyle(card)
      const innerH = card.clientHeight - Number.parseFloat(cs.paddingTop) - Number.parseFloat(cs.paddingBottom)
      setOverflow(30 + prose.offsetHeight * proseScale > innerH + 4)
    }

    checkOverflow()
    const raf = requestAnimationFrame(checkOverflow)
    const timer = window.setTimeout(checkOverflow, 260)
    return () => {
      cancelAnimationFrame(raf)
      window.clearTimeout(timer)
    }
  }, [count, unitWidth, availableWidth, proseScale])

  return (
    <FigureRoot ariaLabel="中文行宽测试，对比每行 20 字、40 字与 60 字的阅读节奏">
      <FigureCanvas>
        <div className="flex min-h-[30px] items-center justify-center">
          <SegmentedControl
            ariaLabel="选择行宽预设"
            value={count}
            onChange={setCount}
            options={[
              { value: '1', label: '偏窄 (20 字)' },
              { value: '2', label: '适中 (40 字)' },
              { value: '3', label: '偏宽 (60 字)' },
            ]}
          />
        </div>

        <FigureCard className="h-[204px] select-none overflow-hidden @[480px]:h-[224px]">
          <div
            ref={cardRef}
            className="relative flex h-full w-full flex-col items-center px-4 pb-4 pt-5 @[480px]:px-6 @[480px]:pb-5 @[480px]:pt-6"
          >
            <span
              ref={probeRef}
              aria-hidden="true"
              className="pointer-events-none invisible absolute whitespace-nowrap text-[12.5px] font-normal leading-[1.75]"
              style={{ fontFamily: FONT_STACKS.cjkSans }}
            >
              {MEASURE_PROBE}
            </span>

            <div
              className="relative flex flex-col items-start transition-[width] duration-300 ease-out"
              style={{ width: `${renderedColWidth}px` }}
            >
              <div className="mb-3 flex h-[18px] w-full items-center" aria-hidden="true">
                {Array.from({ length: multiplier }, (_, idx) => (
                  <div key={idx} className="relative flex h-[18px] min-w-0 flex-1 items-center">
                    <span className="h-[9px] w-px shrink-0 bg-gray-8" />
                    <span className="h-px flex-1 bg-gray-5" />
                    <span className="shrink-0 whitespace-nowrap px-1.5 text-[10.5px] font-medium leading-none tabular-nums text-gray-9 dark:text-gray-11/80">
                      20 字
                    </span>
                    <span className="h-px flex-1 bg-gray-5" />
                    {idx === multiplier - 1 && <span className="h-[9px] w-px shrink-0 bg-gray-8" />}
                  </div>
                ))}
              </div>
              <div className="w-full overflow-visible">
                <div
                  className="origin-top-left transition-[width,transform] duration-300 ease-out"
                  style={{
                    width: `${naturalColWidth}px`,
                    transform: `scale(${proseScale < 0.999 ? proseScale.toFixed(4) : '1'})`,
                  }}
                >
                  <p
                    ref={proseRef}
                    lang="zh-Hans"
                    className="m-0 select-text text-[12.5px] font-normal leading-[1.75] text-gray-11"
                    style={{ fontFamily: FONT_STACKS.cjkSans }}
                  >
                    报纸展开时和桌面显示器一样宽，上面的文章却总是分成一条条窄栏来排。试着把这一段从最左端一口气读到最右端，等视线到达行尾准备折回左边时，你往往得停顿一下，才能找准下一行的起点。如果每一行都拉得很宽，读完一行再折回来就很容易串行，或者把刚才看过的内容重复读一遍；换成适中的栏宽重读，眼球的移动距离短得多，阅读节奏也会顺畅不少。
                  </p>
                </div>
              </div>
            </div>

            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-x-0 bottom-0 h-[52px] bg-gradient-to-b from-transparent to-white transition-opacity duration-200 dark:to-gray-3 ${
                overflow ? 'op-100' : 'op-0'
              }`}
            />
          </div>
        </FigureCard>
      </FigureCanvas>
    </FigureRoot>
  )
}

/* ==================== Fig 05: Descender ==================== */

export function DescenderFigure() {
  return (
    <FigureRoot ariaLabel="左边的 paying 沿基线裁掉了下半截笔画，右边的 p、y、g 保留了完整的降部。">
      <FigureCanvas>
        <FigureCard className="grid content-center px-3.5 py-4 @[480px]:min-h-[176px] @[480px]:px-6 @[480px]:py-5">
          <svg
            viewBox="0 0 560 100"
            textAnchor="middle"
            fill="currentColor"
            aria-hidden="true"
            className="mx-auto block w-full max-w-[500px] select-none text-[72px] font-[560] tracking-[-0.03em] text-gray-12"
          >
            <path
              d="M8 72H552"
              stroke="hsl(var(--theme-action))"
              strokeOpacity="0.7"
              strokeDasharray="2 3"
              vectorEffect="non-scaling-stroke"
            />
            <svg width="560" height="72" overflow="hidden">
              <text x="140" y="72">paying</text>
              <text x="420" y="72">paying</text>
            </svg>
            <svg y="72" width="560" height="28" overflow="hidden">
              <text x="420" y="0" fill="hsl(var(--theme-action))">paying</text>
            </svg>
          </svg>
          <div className="mx-auto mt-2.5 grid w-full max-w-[500px] grid-cols-2 text-center text-[12px] text-gray-9 dark:text-gray-11/80">
            <span>降部被裁掉</span>
            <span>降部完整</span>
          </div>
        </FigureCard>
      </FigureCanvas>
    </FigureRoot>
  )
}

/* ==================== Fig 06: Label To Headline ==================== */

export function LabelToHeadlineFigure() {
  const storeState = useLabelToHeadlineState()
  const [headlinePx, setHeadlinePx] = useState('38px')
  const [bodyGuides, setBodyGuides] = useState<{ firstY: number, lineHeight: number, lines: number } | null>(null)
  const headlineRef = useRef<HTMLDivElement>(null)
  const bodyBoxRef = useRef<HTMLDivElement>(null)
  const bodyAnchorRef = useRef<HTMLSpanElement>(null)
  const bodyParaRef = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    return () => labelToHeadlineStore.reset()
  }, [])

  const mode = storeState.previewTuned ? 'tuned' : storeState.mode
  const tuned = mode === 'tuned'

  useEffect(() => {
    const headline = headlineRef.current
    const bodyBox = bodyBoxRef.current
    const bodyAnchor = bodyAnchorRef.current
    const bodyPara = bodyParaRef.current
    if (!headline || !bodyBox || !bodyAnchor || !bodyPara)
      return

    const measure = () => {
      if (headline.clientWidth > 0)
        setHeadlinePx(`${Math.round(Number.parseFloat(getComputedStyle(headline).fontSize))}px`)

      const boxTop = bodyBox.getBoundingClientRect().top
      const firstY = bodyAnchor.getBoundingClientRect().bottom - boxTop
      const lh = Number.parseFloat(getComputedStyle(bodyPara).lineHeight) || 21.75
      const lines = Math.max(1, Math.round(bodyPara.getBoundingClientRect().height / lh))
      setBodyGuides({ firstY, lineHeight: lh, lines })
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(headline)
    observer.observe(bodyBox)
    document.fonts?.ready.then(measure)
    return () => observer.disconnect()
  }, [tuned])

  return (
    <FigureRoot ariaLabel="对比不同字号的行高与字距。标题和正文中的虚线标出基线，右侧标尺标出行高。">
      <FigureCanvas>
        <div className="flex min-h-[30px] items-center justify-center">
          <SegmentedControl
            ariaLabel="间距模式"
            value={mode}
            onChange={next => labelToHeadlineStore.setState({ mode: next, previewTuned: false })}
            options={[
              { value: 'uniform', label: '统一间距' },
              { value: 'tuned', label: '按字号调整' },
            ]}
          />
        </div>

        <FigureCard className="select-none px-4 py-5 @[480px]:px-6 @[480px]:py-6">
          <div className="@container mx-auto flex w-full max-w-[480px] flex-col gap-5">
            {/* Small Label */}
            <div className="flex flex-col">
              <div className="mb-2 flex flex-wrap items-baseline justify-between gap-x-2.5 gap-y-1.5">
                <span className="inline-flex items-baseline gap-2 text-[12px] font-medium text-gray-11">
                  <span>小标签</span>
                  <span className="text-[11px] tabular-nums text-gray-9 dark:text-gray-11/75" style={{ fontFamily: FONT_STACKS.mono }}>11px</span>
                </span>
                <span className="inline-flex items-baseline gap-3 text-[11px] text-gray-9 dark:text-gray-11/75">
                  <span className="inline-flex items-baseline gap-1">
                    <span>行高</span>
                    <span
                      className={`font-medium tabular-nums transition-colors duration-200 ${tuned ? 'text-action' : 'text-gray-11'}`}
                      style={{ fontFamily: FONT_STACKS.mono }}
                    >
                      {tuned ? '1.4×' : '1.5×'}
                    </span>
                  </span>
                  <span className="inline-flex items-baseline gap-1">
                    <span>字距</span>
                    <span
                      className={`font-medium tabular-nums transition-colors duration-200 ${tuned ? 'text-action' : 'text-gray-11'}`}
                      style={{ fontFamily: FONT_STACKS.mono }}
                    >
                      {tuned ? '+0.09em' : '0em'}
                    </span>
                  </span>
                </span>
              </div>
              <p
                lang="zh-Hans"
                className={`m-0 select-text text-[11px] font-semibold text-gray-11 transition-all duration-250 ease-out ${
                  tuned ? 'leading-[1.4] tracking-[0.09em]' : 'leading-[1.5] tracking-[0em]'
                }`}
                style={{ fontFamily: FONT_STACKS.cjkSans }}
              >
                排版更新日志
              </p>
            </div>

            {/* Headline */}
            <div className="flex flex-col">
              <div className="mb-2 flex flex-wrap items-baseline justify-between gap-x-2.5 gap-y-1.5">
                <span className="inline-flex items-baseline gap-2 text-[12px] font-medium text-gray-11">
                  <span>大标题</span>
                  <span className="text-[11px] tabular-nums text-gray-9 dark:text-gray-11/75" style={{ fontFamily: FONT_STACKS.mono }}>{headlinePx}</span>
                </span>
                <span className="inline-flex items-baseline gap-3 text-[11px] text-gray-9 dark:text-gray-11/75">
                  <span className="inline-flex items-baseline gap-1">
                    <span>行高</span>
                    <span
                      className={`font-medium tabular-nums transition-colors duration-200 ${tuned ? 'text-action' : 'text-gray-11'}`}
                      style={{ fontFamily: FONT_STACKS.mono }}
                    >
                      {tuned ? '1.12×' : '1.5×'}
                    </span>
                  </span>
                  <span className="inline-flex items-baseline gap-1">
                    <span>字距</span>
                    <span
                      className={`font-medium tabular-nums transition-colors duration-200 ${tuned ? 'text-action' : 'text-gray-11'}`}
                      style={{ fontFamily: FONT_STACKS.mono }}
                    >
                      {tuned ? '-0.03em' : '0em'}
                    </span>
                  </span>
                </span>
              </div>

              <div
                ref={headlineRef}
                lang="zh-Hans"
                className={`relative flex min-h-[2.9em] flex-col justify-center pr-14 select-text whitespace-nowrap text-[clamp(22px,calc((100cqi-64px)/7.8),38px)] font-semibold text-gray-12 transition-all duration-250 ease-out ${
                  tuned ? 'leading-[1.12] tracking-[-0.03em]' : 'leading-[1.5] tracking-[0em]'
                }`}
                style={{ fontFamily: FONT_STACKS.cjkSans }}
              >
                <span className="relative block">
                  <span className="relative inline-block w-0 h-0 align-baseline">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute left-[-4px] top-0 h-px w-[calc(100cqi-52px)] op-65 [background-image:repeating-linear-gradient(to_right,hsl(var(--theme-action))_0_2px,transparent_2px_5px)]"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute left-[calc(100cqi-50px)] top-0 h-[calc(1lh+1px)] w-1.5 border-y border-r border-action"
                    >
                      <span className="absolute left-[calc(100%+6px)] top-1/2 -translate-y-1/2 whitespace-nowrap text-[10.5px] font-medium leading-none tracking-normal text-action">
                        行高
                      </span>
                    </span>
                  </span>
                  字形与留白
                </span>
                <span className="relative block">
                  <span className="relative inline-block w-0 h-0 align-baseline">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute left-[-4px] top-0 h-px w-[calc(100cqi-52px)] op-65 [background-image:repeating-linear-gradient(to_right,hsl(var(--theme-action))_0_2px,transparent_2px_5px)]"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute left-[calc(100cqi-44px)] top-0 -translate-y-1/2 whitespace-nowrap text-[10.5px] font-normal leading-none tracking-normal text-gray-9 dark:text-gray-11/75"
                    >
                      基线
                    </span>
                  </span>
                  撑起页面结构
                </span>
              </div>
            </div>

            {/* Body */}
            <div className="flex flex-col">
              <div className="mb-2 flex flex-wrap items-baseline justify-between gap-x-2.5 gap-y-1.5">
                <span className="inline-flex items-baseline gap-2 text-[12px] font-medium text-gray-11">
                  <span>正文</span>
                  <span className="text-[11px] tabular-nums text-gray-9 dark:text-gray-11/75" style={{ fontFamily: FONT_STACKS.mono }}>15px</span>
                </span>
                <span className="inline-flex items-baseline gap-3 text-[11px] text-gray-9 dark:text-gray-11/75">
                  <span className="inline-flex items-baseline gap-1">
                    <span>行高</span>
                    <span className="font-medium tabular-nums text-gray-11" style={{ fontFamily: FONT_STACKS.mono }}>1.5×</span>
                  </span>
                  <span className="inline-flex items-baseline gap-1">
                    <span>字距</span>
                    <span className="font-medium tabular-nums text-gray-11" style={{ fontFamily: FONT_STACKS.mono }}>0em</span>
                  </span>
                </span>
              </div>

              <div ref={bodyBoxRef} className="relative pr-14">
                {bodyGuides && (
                  <>
                    {Array.from({ length: bodyGuides.lines }, (_, i) => (
                      <span
                        key={i}
                        aria-hidden="true"
                        className="pointer-events-none absolute left-[-4px] right-12 h-px op-60 [background-image:repeating-linear-gradient(to_right,hsl(var(--theme-action))_0_2px,transparent_2px_5px)]"
                        style={{ top: `${bodyGuides.firstY + i * bodyGuides.lineHeight}px` }}
                      />
                    ))}
                    {bodyGuides.lines >= 2 && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute right-[42px] w-1.5 border-y border-r border-action"
                        style={{
                          top: `${bodyGuides.firstY}px`,
                          height: `${bodyGuides.lineHeight + 1}px`,
                        }}
                      >
                        <span className="absolute left-[calc(100%+6px)] top-1/2 -translate-y-1/2 whitespace-nowrap text-[10.5px] font-medium leading-none text-action">
                          行高
                        </span>
                      </span>
                    )}
                  </>
                )}
                <p
                  ref={bodyParaRef}
                  lang="zh-Hans"
                  className="relative m-0 select-text text-[14.5px] font-normal leading-[1.5] text-gray-11"
                  style={{ fontFamily: FONT_STACKS.cjkSans }}
                >
                  <span ref={bodyAnchorRef} aria-hidden="true" className="inline-block h-0 w-0 align-baseline" />
                  在这个字号下，1.5 倍行高能在上下行之间留出足够的呼吸感，目光扫完一行折回左侧时，很容易找准下一行的起点。
                </p>
              </div>
            </div>
          </div>
        </FigureCard>
      </FigureCanvas>
    </FigureRoot>
  )
}

/* ==================== Fig 07: Tracking ==================== */

const TRACKING_WORD = '字体与空间'
const DEFAULT_TRACKING = 0.09

export function TrackingFigure() {
  const [tracking, setTracking] = useState(DEFAULT_TRACKING)

  const formatted = tracking.toFixed(2).replace('-', '−')
  const isTight = tracking < 0
  const isNormal = Math.abs(tracking) < 0.0001
  const absTrack = `${Math.abs(tracking)}em`

  return (
    <FigureRoot ariaLabel="同时调整「字体与空间」中四处字距。">
      <FigureCanvas>
        <FigureCard className="flex min-h-[156px] items-center justify-center px-4 pb-6 pt-7">
          <div
            lang="zh-Hans"
            aria-hidden="true"
            className="flex select-none justify-center pb-2.5 text-[min(64px,13cqi)] font-semibold leading-none text-gray-12"
            style={{ fontFamily: FONT_STACKS.cjkSans }}
          >
            {[...TRACKING_WORD].map((char, idx) => {
              const isLast = idx === TRACKING_WORD.length - 1
              return (
                <span
                  key={`${char}-${idx}`}
                  className="relative"
                  style={{ letterSpacing: isLast ? '0' : `${tracking}em` }}
                >
                  {char}
                  {!isLast && !isNormal && (
                    <>
                      <span
                        className={`pointer-events-none absolute top-[0.08em] h-[0.84em] ${
                          isTight
                            ? '[background-image:repeating-linear-gradient(-45deg,hsl(var(--theme-action)/0.22)_0_2px,transparent_2px_4px)]'
                            : 'bg-action/14'
                        }`}
                        style={{
                          right: isTight ? `${tracking}em` : '0',
                          width: absTrack,
                        }}
                      />
                      <span
                        className="pointer-events-none absolute top-[calc(0.95em+5px)] h-[5px] border-x border-b border-action/55"
                        style={{
                          right: isTight ? `${tracking}em` : '0',
                          width: absTrack,
                        }}
                      />
                    </>
                  )}
                </span>
              )
            })}
          </div>
        </FigureCard>
      </FigureCanvas>
      <FigureBar>
        <div className="mx-auto flex w-full max-w-[440px] items-center gap-2.5">
          <span className="inline-flex items-baseline gap-1 whitespace-nowrap text-[12px] text-gray-9 dark:text-gray-11/80" aria-hidden="true">
            <span>字距</span>
            <span
              className="inline-block w-[4.8ch] text-right text-[12.5px] font-semibold tabular-nums text-gray-12"
              style={{ fontFamily: FONT_STACKS.mono }}
            >
              {formatted}
            </span>
            <span style={{ fontFamily: FONT_STACKS.mono }}>em</span>
          </span>
          <div className="min-w-0 flex-1">
            <RangeSlider
              ariaLabel="字距"
              ariaValueText={`${tracking.toFixed(2)} em`}
              min={-0.08}
              max={0.18}
              step={0.01}
              value={tracking}
              onChange={setTracking}
            />
          </div>
          <button
            type="button"
            className={ACTION_BTN_BASE}
            disabled={Math.abs(tracking - DEFAULT_TRACKING) < 0.0001}
            onClick={() => setTracking(DEFAULT_TRACKING)}
          >
            重置
          </button>
        </div>
      </FigureBar>
    </FigureRoot>
  )
}

/* ==================== Fig 08: Kerning Pair ==================== */

const KERNING_WORD = 'AWAY'
const KERNING_CHARS = [...KERNING_WORD]
const KERNING_PAIRS: readonly [string, string][] = KERNING_CHARS.slice(0, -1).map((ch, idx) => [ch, KERNING_CHARS[idx + 1] ?? ''])
const KERN_FONT_SIZE = 132
const KERN_FONT = `700 ${KERN_FONT_SIZE}px "Inter", -apple-system, sans-serif`
const KERN_SCALE = 3

function clampKern(value: number) {
  return Math.max(-24, Math.min(24, Math.round(value * 5) / 5))
}

function formatKern(value: number) {
  return `${value < -0.05 ? '−' : value > 0.05 ? '+' : ''}${Math.abs(value).toFixed(1)}`
}

type SpanRow = [number, number] | null

function rasterizeGlyphSpans(glyph: string, advance: number, ascent: number, height: number): SpanRow[] {
  const pad = advance
  const canvas = document.createElement('canvas')
  canvas.width = Math.ceil((advance + pad * 2) * KERN_SCALE)
  canvas.height = Math.ceil(height * KERN_SCALE)
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  if (!ctx)
    return []

  ctx.scale(KERN_SCALE, KERN_SCALE)
  ctx.font = KERN_FONT
  ctx.fontKerning = 'none'
  ctx.fillText(glyph, pad, ascent)

  const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data
  const rows: SpanRow[] = []
  for (let y = 0; y < canvas.height; y++) {
    let minX = -1
    let maxX = -1
    for (let x = 0; x < canvas.width; x++) {
      if ((data[(y * canvas.width + x) * 4 + 3] ?? 0) > 127) {
        if (minX < 0)
          minX = x
        maxX = x + 1
      }
    }
    rows.push(minX < 0 ? null : [minX / KERN_SCALE - pad, maxX / KERN_SCALE - pad])
  }
  return rows
}

function computeGapBands(left: SpanRow[], right: SpanRow[], leftX: number, rightX: number) {
  const bands: [number, number, number][][] = []
  let current: [number, number, number][] | null = null

  for (let i = 0; i < left.length; i++) {
    const l = left[i]
    const r = right[i]
    const x1 = l ? leftX + l[1] : 0
    const x2 = r ? rightX + r[0] : 0
    if (l && r && x2 > x1) {
      current ??= []
      current.push([i / KERN_SCALE, x1, x2])
    }
    else if (current) {
      bands.push(current)
      current = null
    }
  }
  if (current)
    bands.push(current)

  return bands.filter(b => b.length > KERN_SCALE)
}

export function KerningPairFigure() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const inkProbeRef = useRef<HTMLSpanElement>(null)
  const accentProbeRef = useRef<HTMLSpanElement>(null)
  const washProbeRef = useRef<HTMLSpanElement>(null)
  const sliderRefs = useRef<(HTMLInputElement | null)[]>([])

  const [values, setValues] = useState<number[]>(() => KERNING_PAIRS.map(() => 0))
  const [activePair, setActivePair] = useState(2)
  const [previewReset, setPreviewReset] = useState(false)
  const [dragging, setDragging] = useState(false)
  const [hoveringGap, setHoveringGap] = useState(false)

  const stateRef = useRef({
    target: [0, 0, 0],
    current: [0, 0, 0],
    selected: 2,
    hovered: -1,
    draggingPair: -1,
    pointerInside: false,
    focusVisible: false,
    previewReset: false,
    resetBlend: 0,
    revealBlend: 0,
    selectedBlend: 1,
    rafId: 0,
    lastTime: 0,
    schedule: () => {},
  })

  const isClean = values.every(v => v === 0)
  const displayedVal = formatKern(previewReset && !isClean ? 0 : (values[activePair] ?? 0))

  const updatePair = (pairIdx: number, nextVal: number) => {
    const clamped = clampKern(nextVal)
    stateRef.current.target[pairIdx] = clamped
    setValues([...stateRef.current.target])
    stateRef.current.schedule()
  }

  useEffect(() => {
    stateRef.current.previewReset = previewReset
    stateRef.current.schedule()
  }, [previewReset])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx)
      return

    const st = stateRef.current
    let disposed = false
    let advances: number[] = []
    let baseKerns: number[] = []
    let spans: SpanRow[][] = []
    let hitOffsets: number[] = []
    let ascent = 104
    let logicalW = 538
    let logicalH = 125
    let originX = 40
    let dpr = 1
    let palette = { ink: '#111', wash: 'rgba(40,167,69,0.14)', edge: '#28a745' }

    const touchOnly = window.matchMedia('(hover: none)')

    const readPalette = () => {
      palette = {
        ink: inkProbeRef.current ? getComputedStyle(inkProbeRef.current).color : '#111',
        wash: washProbeRef.current ? getComputedStyle(washProbeRef.current).backgroundColor : 'rgba(40,167,69,0.14)',
        edge: accentProbeRef.current ? getComputedStyle(accentProbeRef.current).color : '#28a745',
      }
    }

    const syncActivePair = () => {
      setActivePair(st.draggingPair >= 0 ? st.draggingPair : st.hovered >= 0 ? st.hovered : st.selected)
    }

    const computePositions = () => {
      const xs = [originX]
      for (let i = 0; i < KERNING_PAIRS.length; i++)
        xs.push((xs[i] ?? 0) + (advances[i] ?? 0) + (baseKerns[i] ?? 0) + (1 - st.resetBlend) * (st.current[i] ?? 0))
      return xs
    }

    const drawGap = (bands: [number, number, number][][]) => {
      for (const band of bands) {
        const path = new Path2D()
        band.forEach(([y, x1], idx) => (idx === 0 ? path.moveTo(x1, y) : path.lineTo(x1, y)))
        for (let i = band.length - 1; i >= 0; i--) {
          const row = band[i]
          if (row)
            path.lineTo(row[2], row[0] + 1 / KERN_SCALE)
        }
        path.closePath()
        ctx.fillStyle = palette.wash
        ctx.fill(path)
      }
    }

    const drawBracket = (bands: [number, number, number][][]) => {
      const bottom = bands.at(-1)?.at(-1)
      if (!bottom)
        return
      const [y, x1, x2] = bottom
      const lineY = y + 8
      ctx.fillStyle = palette.edge
      ctx.fillRect(x1, lineY, x2 - x1, 1)
      ctx.fillRect(x1, lineY - 3, 1, 7)
      ctx.fillRect(x2 - 1, lineY - 3, 1, 7)
    }

    const draw = () => {
      const xs = computePositions()
      ctx.clearRect(0, 0, logicalW, logicalH)

      for (let i = 0; i < KERNING_PAIRS.length; i++) {
        if (i === st.selected)
          continue
        const alpha = Math.max(st.revealBlend * 0.45, i === st.hovered ? 0.8 : 0)
        if (alpha < 0.01)
          continue
        const bands = computeGapBands(spans[i] ?? [], spans[i + 1] ?? [], xs[i] ?? 0, xs[i + 1] ?? 0)
        ctx.globalAlpha = alpha
        drawGap(bands)
        drawBracket(bands)
      }

      const activeBands = computeGapBands(
        spans[st.selected] ?? [],
        spans[st.selected + 1] ?? [],
        xs[st.selected] ?? 0,
        xs[st.selected + 1] ?? 0,
      )
      ctx.globalAlpha = st.selectedBlend
      drawGap(activeBands)
      drawBracket(activeBands)

      ctx.globalAlpha = 1
      ctx.font = KERN_FONT
      ctx.fontKerning = 'none'
      ctx.textAlign = 'left'
      ctx.textBaseline = 'alphabetic'
      ctx.fillStyle = palette.ink
      KERNING_CHARS.forEach((ch, idx) => ctx.fillText(ch, xs[idx] ?? 0, ascent))
    }

    const tick = (now: number) => {
      const dt = Math.min(48, now - (st.lastTime || now))
      st.lastTime = now
      const factor = 1 - Math.exp(-dt / 60)
      let moving = false

      const stepVal = (cur: number, target: number) => {
        const next = cur + (target - cur) * factor
        if (Math.abs(target - next) < 0.002)
          return target
        moving = true
        return next
      }

      for (let i = 0; i < KERNING_PAIRS.length; i++)
        st.current[i] = i === st.draggingPair ? (st.target[i] ?? 0) : stepVal(st.current[i] ?? 0, st.target[i] ?? 0)

      const allZero = st.target.every(v => v === 0)
      st.resetBlend = stepVal(st.resetBlend, st.previewReset && !allZero ? 1 : 0)
      st.revealBlend = stepVal(st.revealBlend, st.pointerInside || st.focusVisible || st.draggingPair >= 0 || touchOnly.matches ? 1 : 0)
      st.selectedBlend = stepVal(st.selectedBlend, 1)

      draw()
      if (moving && !disposed) {
        st.rafId = requestAnimationFrame(tick)
      }
      else {
        st.rafId = 0
        st.lastTime = 0
      }
    }

    const schedule = () => {
      if (!st.rafId && !disposed)
        st.rafId = requestAnimationFrame(tick)
    }
    st.schedule = schedule

    const measureAndInit = () => {
      if (disposed)
        return
      ctx.font = KERN_FONT
      ctx.fontKerning = 'none'
      advances = KERNING_CHARS.map(ch => ctx.measureText(ch).width)
      const wordMetrics = ctx.measureText(KERNING_WORD)
      ascent = Math.ceil(Math.max(KERN_FONT_SIZE * 0.76, wordMetrics.actualBoundingBoxAscent)) + 4
      const descent = Math.ceil(Math.max(2, wordMetrics.actualBoundingBoxDescent))

      ctx.fontKerning = 'normal'
      baseKerns = KERNING_PAIRS.map(([a, b], idx) => ctx.measureText(a + b).width - (advances[idx] ?? 0) - (advances[idx + 1] ?? 0))
      spans = KERNING_CHARS.map((ch, idx) => rasterizeGlyphSpans(ch, advances[idx] ?? 0, ascent, ascent + descent))

      const totalW = advances.reduce((s, v) => s + v, 0) + baseKerns.reduce((s, v) => s + v, 0)
      logicalW = Math.ceil(totalW + 136)
      logicalH = ascent + descent + 18
      originX = (logicalW - totalW) / 2

      const xs = computePositions()
      hitOffsets = KERNING_PAIRS.map((_, idx) => {
        const last = computeGapBands(spans[idx] ?? [], spans[idx + 1] ?? [], xs[idx] ?? 0, xs[idx + 1] ?? 0).at(-1)?.at(-1)
        const center = last ? (last[1] + last[2]) / 2 : (xs[idx + 1] ?? 0)
        return center - (xs[idx + 1] ?? 0)
      })

      dpr = window.devicePixelRatio || 1
      canvas.width = Math.round(logicalW * dpr)
      canvas.height = Math.round(logicalH * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      draw()
    }

    const hitTestPair = (clientX: number) => {
      const ratio = logicalW / Math.max(1, canvas.clientWidth)
      const localX = (clientX - canvas.getBoundingClientRect().left) * ratio
      const xs = computePositions()
      let best = -1
      let bestDist = 28 * ratio
      for (let i = 0; i < KERNING_PAIRS.length; i++) {
        const dist = Math.abs((xs[i + 1] ?? 0) + (hitOffsets[i] ?? 0) - localX)
        if (dist < bestDist) {
          bestDist = dist
          best = i
        }
      }
      return best
    }

    let dragState: { id: number, pair: number, startX: number, startY: number, from: number, active: boolean } | null = null

    const beginDrag = () => {
      if (!dragState)
        return
      dragState.active = true
      st.draggingPair = dragState.pair
      st.hovered = -1
      setHoveringGap(false)
      setDragging(true)
      syncActivePair()
      schedule()
    }

    const onPointerDown = (e: globalThis.PointerEvent) => {
      if (!e.isPrimary || (e.pointerType === 'mouse' && e.button !== 0))
        return
      const pair = hitTestPair(e.clientX)
      if (pair < 0)
        return
      e.preventDefault()
      sliderRefs.current[pair]?.focus({ preventScroll: true })
      if (st.selected !== pair) {
        st.selected = pair
        st.selectedBlend = 0
      }
      syncActivePair()
      dragState = {
        id: e.pointerId,
        pair,
        startX: e.clientX,
        startY: e.clientY,
        from: st.target[pair] ?? 0,
        active: false,
      }
      try {
        canvas.setPointerCapture(e.pointerId)
      }
      catch {}
      if (e.pointerType !== 'touch')
        beginDrag()
    }

    const onPointerMove = (e: globalThis.PointerEvent) => {
      if (!dragState || dragState.id !== e.pointerId) {
        if (st.draggingPair < 0) {
          const hovered = hitTestPair(e.clientX)
          if (hovered !== st.hovered) {
            st.hovered = hovered
            setHoveringGap(hovered >= 0)
            syncActivePair()
            schedule()
          }
        }
        return
      }
      const dx = e.clientX - dragState.startX
      if (!dragState.active) {
        const dy = e.clientY - dragState.startY
        if (Math.hypot(dx, dy) < 8)
          return
        if (Math.abs(dy) > Math.abs(dx)) {
          dragState = null
          return
        }
        beginDrag()
      }
      const ratio = logicalW / Math.max(1, canvas.clientWidth)
      updatePair(dragState.pair, dragState.from + dx * ratio)
    }

    const onPointerEnd = (e: globalThis.PointerEvent) => {
      if (!dragState || dragState.id !== e.pointerId)
        return
      dragState = null
      st.draggingPair = -1
      setDragging(false)
      syncActivePair()
      schedule()
    }

    const onPointerEnter = () => {
      st.pointerInside = true
      schedule()
    }

    const onPointerLeave = () => {
      st.pointerInside = false
      if (st.draggingPair < 0) {
        st.hovered = -1
        setHoveringGap(false)
      }
      schedule()
    }

    canvas.addEventListener('pointerdown', onPointerDown)
    canvas.addEventListener('pointermove', onPointerMove)
    canvas.addEventListener('pointerup', onPointerEnd)
    canvas.addEventListener('pointercancel', onPointerEnd)
    canvas.addEventListener('pointerenter', onPointerEnter)
    canvas.addEventListener('pointerleave', onPointerLeave)

    const themeObs = new MutationObserver(() => {
      readPalette()
      schedule()
    })
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'style'] })

    const resizeObs = new ResizeObserver(() => {
      if ((window.devicePixelRatio || 1) !== dpr)
        measureAndInit()
      else
        schedule()
    })
    resizeObs.observe(canvas)

    readPalette()
    measureAndInit()
    document.fonts?.load(KERN_FONT).catch(() => undefined).then(() => {
      if (!disposed)
        measureAndInit()
    })

    return () => {
      disposed = true
      cancelAnimationFrame(st.rafId)
      themeObs.disconnect()
      resizeObs.disconnect()
      canvas.removeEventListener('pointerdown', onPointerDown)
      canvas.removeEventListener('pointermove', onPointerMove)
      canvas.removeEventListener('pointerup', onPointerEnd)
      canvas.removeEventListener('pointercancel', onPointerEnd)
      canvas.removeEventListener('pointerenter', onPointerEnter)
      canvas.removeEventListener('pointerleave', onPointerLeave)
    }
  }, [])

  return (
    <FigureRoot ariaLabel="拖动两个字母之间的空隙，调整它们的字偶距">
      <FigureCanvas>
        <FigureCard className="px-4 pb-[18px] pt-6">
          <span ref={inkProbeRef} aria-hidden="true" className="hidden text-gray-12" />
          <span ref={accentProbeRef} aria-hidden="true" className="hidden text-action" />
          <span ref={washProbeRef} aria-hidden="true" className="hidden bg-action/14" />

          <div
            className={`relative mx-auto max-w-[480px] touch-pan-y ${dragging ? 'cursor-ew-resize select-none' : ''}`}
          >
            <canvas
              ref={canvasRef}
              width={538}
              height={125}
              aria-hidden="true"
              className={`block h-auto w-full ${hoveringGap || dragging ? 'cursor-ew-resize' : ''}`}
            />
            <div aria-hidden="true" className="mt-2 flex select-none items-baseline justify-center gap-1.5 text-[12px] text-gray-9 dark:text-gray-11/80">
              <span>
                {KERNING_PAIRS[activePair]?.join('–')}
                {' '}
                字偶距
              </span>
              <span
                className="inline-block w-[4.5ch] text-right text-[13px] font-semibold tabular-nums text-gray-12"
                style={{ fontFamily: FONT_STACKS.mono }}
              >
                {displayedVal}
              </span>
              <span className="text-[12px]" style={{ fontFamily: FONT_STACKS.mono }}>px</span>
            </div>
            {KERNING_PAIRS.map(([a, b], idx) => (
              <input
                key={`${a}-${b}-${idx}`}
                ref={(el) => {
                  sliderRefs.current[idx] = el
                }}
                type="range"
                min={-24}
                max={24}
                step={0.2}
                value={values[idx] ?? 0}
                aria-label={`${a} 和 ${b} 的字偶距`}
                aria-valuetext={`${formatKern(values[idx] ?? 0)} px`}
                className="sr-only"
                onFocus={(e) => {
                  stateRef.current.focusVisible = e.currentTarget.matches(':focus-visible')
                  stateRef.current.selected = idx
                  setActivePair(idx)
                  stateRef.current.schedule()
                }}
                onBlur={() => {
                  stateRef.current.focusVisible = false
                  stateRef.current.schedule()
                }}
                onChange={e => updatePair(idx, Number(e.currentTarget.value))}
                onKeyDown={(e) => {
                  if (e.shiftKey && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
                    e.preventDefault()
                    updatePair(idx, (stateRef.current.target[idx] ?? 0) + (e.key === 'ArrowLeft' ? -1 : 1))
                  }
                }}
              />
            ))}
          </div>
        </FigureCard>
      </FigureCanvas>
      <FigureBar>
        <span className="text-[12px] text-gray-9 dark:text-gray-11/80">拖动字母间隙微调字偶距</span>
        <button
          type="button"
          className={ACTION_BTN_BASE}
          disabled={isClean}
          onPointerEnter={(e) => {
            if (e.pointerType !== 'touch')
              setPreviewReset(true)
          }}
          onPointerLeave={() => setPreviewReset(false)}
          onFocus={() => setPreviewReset(true)}
          onBlur={() => setPreviewReset(false)}
          onClick={() => {
            stateRef.current.current.fill(0)
            stateRef.current.resetBlend = 0
            stateRef.current.target = [0, 0, 0]
            setValues([0, 0, 0])
            setPreviewReset(false)
            stateRef.current.schedule()
          }}
        >
          重置
        </button>
      </FigureBar>
    </FigureRoot>
  )
}

/* ==================== Fig 09: Typography Playground ==================== */

interface PlaygroundPreset {
  id: string
  label: string
  context: string
  fontFamily: string
  fontName: string
  substituteFor?: string
  size: number
  weight: number
  leading: number
  tracking: number
  measure: number
  paraGap: number
}

const PG_PRESETS: readonly PlaygroundPreset[] = [
  { id: 'linear', label: 'Linear', context: '任务描述', fontFamily: FONT_STACKS.cjkSans, fontName: 'Noto Sans SC', substituteFor: 'Inter', size: 15, weight: 450, leading: 1.6, tracking: -0.011, measure: 640, paraGap: 12 },
  { id: 'apple', label: 'Apple Newsroom', context: '新闻稿', fontFamily: FONT_STACKS.cjkSans, fontName: 'Noto Sans SC', substituteFor: 'SF Pro SC', size: 17, weight: 400, leading: 1.65, tracking: 0, measure: 653, paraGap: 18 },
  { id: 'initium', label: '端传媒', context: '深度报道', fontFamily: FONT_STACKS.cjkSerif, fontName: 'Noto Serif SC', substituteFor: 'Noto Serif CJK', size: 17, weight: 400, leading: 1.85, tracking: 0.02, measure: 640, paraGap: 22 },
  { id: 'mintlify', label: 'Mintlify', context: '文档正文', fontFamily: FONT_STACKS.cjkSans, fontName: 'Noto Sans SC', substituteFor: 'Inter', size: 15, weight: 400, leading: 1.75, tracking: 0, measure: 660, paraGap: 16 },
  { id: 'raycast', label: 'Raycast', context: '使用手册', fontFamily: FONT_STACKS.cjkSans, fontName: 'Noto Sans SC', substituteFor: 'Inter', size: 15, weight: 400, leading: 1.65, tracking: -0.005, measure: 650, paraGap: 16 },
  { id: 'elevenlabs', label: 'ElevenLabs', context: '语音输入区', fontFamily: FONT_STACKS.cjkSans, fontName: 'Noto Sans SC', substituteFor: 'Waldenburg', size: 16, weight: 400, leading: 1.5, tracking: 0, measure: 620, paraGap: 14 },
  { id: 'rsms', label: 'rsms.me', context: 'Inter 官网', fontFamily: FONT_STACKS.cjkSans, fontName: 'Noto Sans SC', substituteFor: 'Inter', size: 16, weight: 400, leading: 1.5, tracking: -0.011, measure: 560, paraGap: 16 },
  { id: 'tonsky', label: 'tonsky.me', context: '博客', fontFamily: FONT_STACKS.cjkSans, fontName: 'Noto Sans SC', substituteFor: 'IBM Plex Sans', size: 18, weight: 400, leading: 1.6, tracking: 0, measure: 600, paraGap: 18 },
]

const PG_DEFAULT_COPY: readonly [string, string] = [
  '正文排得好时，阅读过程几乎注意不到字号和行高。一行太长，视线折回左边容易看错行；行高太窄，上下两行会显得拥挤。',
  '调整任意一项参数，整段文字的视觉密度都会变化。收紧字距或增加字重会让段落显得更深，不改字色、只放宽行高和段距，段落也会变浅。',
]

interface PlaygroundParams {
  size: number
  weight: number
  leading: number
  tracking: number
  measure: number
  paraGap: number
}

const PG_SLIDERS: readonly {
  key: keyof PlaygroundParams
  label: string
  min: number
  max: number
  step: number
  format: (v: number) => string
}[] = [
  { key: 'size', label: '字号', min: 12, max: 24, step: 1, format: v => `${Math.round(v)}px` },
  { key: 'weight', label: '字重', min: 300, max: 700, step: 10, format: v => `${Math.round(v)}` },
  { key: 'leading', label: '行高', min: 1.2, max: 2.1, step: 0.05, format: v => v.toFixed(2) },
  {
    key: 'tracking',
    label: '字距',
    min: -0.04,
    max: 0.06,
    step: 0.001,
    format: (v) => {
      const r = Math.round(v * 1000) / 1000
      return Math.abs(r) < 0.0005 ? '0em' : `${r > 0 ? '+' : ''}${r}em`
    },
  },
  { key: 'measure', label: '行宽', min: 200, max: 700, step: 5, format: v => `${Math.round(v)}px` },
  { key: 'paraGap', label: '段距', min: 6, max: 32, step: 2, format: v => `${Math.round(v)}px` },
]

function extractParams(preset: PlaygroundPreset): PlaygroundParams {
  return {
    size: preset.size,
    weight: preset.weight,
    leading: preset.leading,
    tracking: preset.tracking,
    measure: preset.measure,
    paraGap: preset.paraGap,
  }
}

export function TypographyPlaygroundFigure() {
  const [presetId, setPresetId] = useState(PG_PRESETS[0].id)
  const [previewId, setPreviewId] = useState<string | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [params, setParams] = useState<PlaygroundParams>(() => extractParams(PG_PRESETS[0]))
  const [copyEdited, setCopyEdited] = useState(false)
  const [resetTick, setResetTick] = useState(0)
  const [viewportInnerW, setViewportInnerW] = useState(460)

  const menuRef = useRef<HTMLDivElement>(null)
  const viewportRef = useRef<HTMLDivElement>(null)
  const copyStoreRef = useRef<[string, string]>([...PG_DEFAULT_COPY])

  const selectedPreset = PG_PRESETS.find(p => p.id === presetId) ?? PG_PRESETS[0]
  const activePreset = (previewId ? PG_PRESETS.find(p => p.id === previewId) : null) ?? selectedPreset
  const activeParams = previewId ? extractParams(activePreset) : params

  useEffect(() => {
    const vp = viewportRef.current
    if (!vp)
      return
    const update = () => {
      const cs = getComputedStyle(vp)
      const pad = Number.parseFloat(cs.paddingLeft) + Number.parseFloat(cs.paddingRight)
      setViewportInnerW(Math.max(200, vp.clientWidth - pad))
    }
    update()
    const obs = new ResizeObserver(update)
    obs.observe(vp)
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    if (!menuOpen)
      return
    const onPointerDown = (e: PointerEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false)
        setPreviewId(null)
      }
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false)
        setPreviewId(null)
      }
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen])

  const selectPreset = (id: string) => {
    const found = PG_PRESETS.find(p => p.id === id)
    if (!found)
      return
    setPresetId(found.id)
    setPreviewId(null)
    setParams(extractParams(found))
    setMenuOpen(false)
  }

  const stepPreset = (delta: number) => {
    const idx = PG_PRESETS.findIndex(p => p.id === selectedPreset.id)
    const next = PG_PRESETS[(idx + delta + PG_PRESETS.length) % PG_PRESETS.length]
    if (next)
      selectPreset(next.id)
  }

  const isDirty = previewId === null && (
    copyEdited
    || PG_SLIDERS.some(s => Math.abs(params[s.key] - selectedPreset[s.key]) >= 0.0004)
  )

  const handleReset = () => {
    setPreviewId(null)
    setParams(extractParams(selectedPreset))
    copyStoreRef.current = [...PG_DEFAULT_COPY]
    setCopyEdited(false)
    setResetTick(t => t + 1)
  }

  const paragraphs = copyStoreRef.current
  const pgScale = activeParams.measure > viewportInnerW ? viewportInnerW / activeParams.measure : 1

  return (
    <FigureRoot ariaLabel="八个网站的排版样张与参数实验场">
      <div className="flex flex-col gap-2.5 p-3">
        <FigureCard>
          <div className="flex items-center justify-between gap-2 border-b border-gray-4 px-3 py-2.5 dark:border-gray-5">
            <div ref={menuRef} className="relative flex min-w-0 items-center gap-1">
              <button type="button" className={ICON_BTN_BASE} aria-label="上一个网站" onClick={() => stepPreset(-1)}>
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M9.75 4.25 6 8l3.75 3.75" />
                </svg>
              </button>
              <button type="button" className={ICON_BTN_BASE} aria-label="下一个网站" onClick={() => stepPreset(1)}>
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M6.25 4.25 10 8l-3.75 3.75" />
                </svg>
              </button>
              <button
                type="button"
                className="inline-flex min-h-[26px] cursor-pointer items-center gap-1.5 rounded-md bg-transparent px-2 py-0.5 text-[12.5px] font-semibold text-gray-12 transition-colors duration-150 hover:bg-gray-3 dark:hover:bg-gray-4"
                aria-label="网站排版预设"
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen(o => !o)}
              >
                <span>{activePreset.label}</span>
                <span className="text-[11.5px] font-normal text-gray-9 dark:text-gray-11/75">{activePreset.context}</span>
                <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4.5 6.25 8 9.75l3.5-3.5" />
                </svg>
              </button>

              {menuOpen && (
                <div
                  className="absolute left-0 top-[calc(100%+6px)] z-20 flex min-w-[220px] flex-col gap-0.5 rounded-[10px] border border-gray-5 bg-white p-1 shadow-[0_8px_24px_rgb(0_0_0/0.16)] dark:border-gray-6 dark:bg-gray-3"
                  role="menu"
                >
                  {PG_PRESETS.map(p => (
                    <button
                      key={p.id}
                      type="button"
                      role="menuitem"
                      className={`flex w-full cursor-pointer items-center justify-between gap-2.5 rounded-md px-2 py-1.5 text-left text-[12.5px] text-gray-12 transition-colors duration-100 hover:bg-gray-3 dark:hover:bg-gray-4 ${
                        p.id === selectedPreset.id ? 'bg-gray-3 dark:bg-gray-4' : 'bg-transparent'
                      }`}
                      onClick={() => selectPreset(p.id)}
                      onPointerEnter={(e) => {
                        if (e.pointerType === 'mouse' || e.pointerType === 'pen')
                          setPreviewId(p.id)
                      }}
                      onPointerLeave={() => {
                        if (previewId === p.id)
                          setPreviewId(null)
                      }}
                    >
                      <span>
                        <strong className="font-semibold">{p.label}</strong>
                        {' '}
                        <span className="text-[11.5px] font-normal text-gray-9 dark:text-gray-11/75">{p.context}</span>
                      </span>
                      {p.id === selectedPreset.id && (
                        <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="hsl(var(--theme-action))" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M3.5 8.5 6.5 11.5 12.5 4.75" />
                        </svg>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <span
              className="truncate whitespace-nowrap text-[11px] text-gray-9 dark:text-gray-11/75"
              style={{ fontFamily: FONT_STACKS.mono }}
            >
              {activePreset.substituteFor ? `原用 ${activePreset.substituteFor}` : activePreset.fontName}
            </span>
          </div>

          <div ref={viewportRef} className="relative h-[212px] overflow-x-hidden overflow-y-auto px-5 py-4">
            <div
              className="mx-auto overflow-visible"
              style={{ width: `${Math.round(activeParams.measure * pgScale)}px` }}
            >
              <div
                key={resetTick}
                lang="zh-Hans"
                className="origin-top-left text-gray-12"
                style={{
                  width: `${activeParams.measure}px`,
                  transform: pgScale < 0.999 ? `scale(${pgScale.toFixed(4)})` : undefined,
                  fontFamily: activePreset.fontFamily,
                  fontSize: `${activeParams.size}px`,
                  fontWeight: activeParams.weight,
                  lineHeight: activeParams.leading,
                  letterSpacing: `${activeParams.tracking}em`,
                }}
              >
                {[0, 1].map(idx => (
                  <p
                    key={idx}
                    contentEditable
                    suppressContentEditableWarning
                    aria-label={`可编辑样张第 ${idx + 1} 段`}
                    className="m-0 rounded outline-none focus-visible:ring-1 focus-visible:ring-action/40"
                    style={idx > 0 ? { marginTop: `${activeParams.paraGap}px` } : undefined}
                    onInput={(e) => {
                      copyStoreRef.current[idx] = e.currentTarget.textContent ?? ''
                      setCopyEdited(
                        copyStoreRef.current[0] !== PG_DEFAULT_COPY[0]
                        || copyStoreRef.current[1] !== PG_DEFAULT_COPY[1],
                      )
                    }}
                  >
                    {paragraphs[idx]}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </FigureCard>

        <FigureCard>
          <div className="flex items-center justify-between gap-2 border-b border-gray-4 px-3 py-2 dark:border-gray-5">
            <span className="text-[12px] font-medium text-gray-11">排版参数（点击上方文字可直接编辑）</span>
            <button
              type="button"
              className={ACTION_BTN_BASE}
              disabled={!isDirty}
              onClick={handleReset}
            >
              恢复预设
            </button>
          </div>
          <div className="grid grid-cols-2 gap-x-3.5 gap-y-2.5 px-3.5 py-3 @[480px]:grid-cols-3">
            {PG_SLIDERS.map((s) => {
              const val = activeParams[s.key]
              const dirty = previewId === null && Math.abs(val - selectedPreset[s.key]) >= 0.0004
              return (
                <div key={s.key} className="flex flex-col gap-0.5">
                  <div className="flex items-baseline justify-between gap-1.5 text-[11.5px]">
                    <span className="inline-flex items-center gap-1.5 text-gray-9 dark:text-gray-11/80">
                      {s.label}
                      {dirty && <span className="h-[5px] w-[5px] rounded-full bg-action" aria-hidden="true" />}
                    </span>
                    <span className="text-[11px] tabular-nums text-gray-12" style={{ fontFamily: FONT_STACKS.mono }}>
                      {s.format(val)}
                    </span>
                  </div>
                  <RangeSlider
                    ariaLabel={s.label}
                    ariaValueText={s.format(val)}
                    min={s.min}
                    max={s.max}
                    step={s.step}
                    value={val}
                    onChange={(next) => {
                      setPreviewId(null)
                      setParams(prev => ({ ...prev, [s.key]: next }))
                    }}
                  />
                </div>
              )
            })}
          </div>
        </FigureCard>
      </div>
    </FigureRoot>
  )
}

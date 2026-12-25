import { useEffect, useRef, useState } from 'react'
import { FONT_STACKS } from './fonts'
import { FigureCanvas, FigureCard, FigureRoot, RangeSlider, SegmentedControl } from './FigureShell'
import { fontMetricsStore, useFontMetricsState } from './store'

/* ==================== Fig 17: Em Square ==================== */

const EM_GLYPHS = [
  {
    id: 'inter-a',
    viewBox: '-449 -1536 2048 2048',
    path: 'M471,-26Q365,-26 278.5,14Q192,54 141,131Q90,208 90,318Q90,414 128,474Q166,534 229.5,568.5Q293,603 370,620Q447,637 525,647Q625,660 688,667Q751,674 781.5,691Q812,708 812,749L812,755Q812,825 786,873.5Q760,922 708,948Q656,974 578,974Q498,974 441,949Q384,924 348.5,886.5Q313,849 295,810L122,867Q165,969 238,1026.5Q311,1084 399,1108Q487,1132 573,1132Q629,1132 700.5,1118.5Q772,1105 838.5,1065Q905,1025 948.5,946.5Q992,868 992,737L992,0L815,0L815,152L803,152Q784,113 742,71.5Q700,30 633,2Q566,-26 471,-26ZM502,133Q602,133 671,172Q740,211 776,273.5Q812,336 812,404L812,559Q801,546 764,535.5Q727,525 679.5,517Q632,509 587.5,503.5Q543,498 517,495Q452,487 395.5,467.5Q339,448 305,410.5Q271,373 271,309Q271,251 301,212Q331,173 383,153Q435,133 502,133Z',
  },
  {
    id: 'halant-a',
    viewBox: '-267.5 -750 1000 1000',
    path: 'M300.4,246.3L299.8,280.7L197.2,257.7Q119.7,240.7 82.1,206.1Q44.5,171.4 44.5,110.7Q44.5,60.4 81,24.1Q117.4,-12.2 177.8,-12.2Q222.5,-12.2 257.6,11.9Q292.7,36.1 313,68.1L310,102.9Q286.5,68.4 259.2,55Q231.8,41.5 200,41.5Q164.8,41.5 142.9,61.7Q121.1,81.9 121.1,118.9Q121.1,157 144.3,184.4Q167.5,211.8 220.6,225.7L300.4,246.3ZM364.7,331.1Q364.7,394.5 331.3,430.7Q297.9,466.9 237.4,466.9Q192.4,466.9 149.3,450.9Q106.2,435 70.6,405.8L84.5,385.7Q115.8,397.3 148.5,403.9Q181.1,410.4 212.1,410.4Q257,410.4 274.5,388.3Q292.1,366.2 292.1,323.3L292.1,64.9Q292.1,40.1 301.8,22.6Q311.5,5.2 328,-3.5Q344.6,-12.2 364.1,-12.2Q387.7,-12.2 407,1.3Q426.3,14.7 438.8,32.8L433.5,45.5Q423.1,43.5 413.9,41.9Q404.7,40.3 396.5,40.3Q380,40.3 372.3,52.4Q364.7,64.5 364.7,94L364.7,331.1Z',
  },
  {
    id: 'han-kou',
    viewBox: '0 -836 1000 1000',
    path: 'M732,574L267,550L290,160L704,171L732,574ZM220,72Q225,102 225,114L225,132Q225,138 224,144L201,541Q199,581 189,599Q179,617 179,624Q179,634 193.5,634Q208,634 265,609L752,634L758,634Q779,634 794,620.5Q809,607 809,598.5Q809,590 806.5,585Q804,580 803,575L770,174Q798,139 798,128Q798,117 789,115.5Q780,114 766,113L293,99L296,56L296,51Q296,26 281,26L266,31Q220,46 220,72Z',
  },
  {
    id: 'han-hui',
    viewBox: '0 -836 1000 1000',
    path: 'M592,434L405,424L415,270L580,278L592,434ZM403,478L608,490L617,490Q634,490 648.5,478Q663,466 663,457Q663,448 660,443.5Q657,439 656,434L639,282Q666,251 666,241Q666,231 657.5,229Q649,227 636,226L419,216L420,203L420,200Q420,176 403,176L391,178Q379,181 367,190Q355,199 355,216L355,221Q357,239 357,256L356,277L345,420Q342,458 333.5,472Q325,486 325,491Q325,496 339,496Q353,496 403,478ZM811,622L198,592L219,73L783,90L811,622ZM849,93Q881,57 881,45.5Q881,34 870.5,32Q860,30 846,29L222,14L224,-42L224,-45Q224,-68 204,-68Q191,-68 171,-57Q151,-46 151,-21L152,-11Q155,16 155,43L155,55L134,588Q132,622 123.5,640.5Q115,659 115,662Q115,669 128,669Q141,669 198,649L823,683L833,683Q857,683 870.5,669Q884,655 884,646.5Q884,638 881.5,633.5Q879,629 878,624L849,93Z',
  },
] as const

export function EmSquareFigure() {
  return (
    <FigureRoot ariaLabel="四个字身框的边长都是 16px。Inter 的小写 a 比 Halant 的高。用霞鹜文楷排的「回」比「口」大。">
      <FigureCanvas>
        <FigureCard
          aria-hidden="true"
          className="grid select-none grid-cols-[32px_repeat(4,minmax(0,96px))] justify-center gap-x-[clamp(6px,2.8cqi,16px)] gap-y-2.5 px-3 py-5"
        >
          <div
            className="flex flex-col items-center gap-[5px] text-[10.5px] font-medium leading-none text-action"
            style={{ fontFamily: FONT_STACKS.mono }}
          >
            <span className="w-[5px] flex-1 border-l border-t border-action/75" />
            <span>16px</span>
            <span className="w-[5px] flex-1 border-b border-l border-action/75" />
          </div>
          {EM_GLYPHS.map(glyph => (
            <svg
              key={glyph.id}
              viewBox={glyph.viewBox}
              className="block aspect-square w-full rounded-[3px] border border-dashed border-action/50 bg-action/10 text-gray-12"
            >
              <path d={glyph.path} fill="currentColor" transform="scale(1 -1)" />
            </svg>
          ))}
          <div className="col-start-2 col-end-[-1] grid grid-cols-4 text-center text-[11.5px] text-gray-9 dark:text-gray-11/80">
            <span>Inter</span>
            <span>Halant</span>
            <span className="col-span-2">霞鹜文楷</span>
          </div>
        </FigureCard>
      </FigureCanvas>
    </FigureRoot>
  )
}

/* ==================== Fig 18: X-Height ==================== */

type XFaceId = 'inter' | 'newsreader'

const X_FACES: Record<XFaceId, { label: string, fontFamily: string, fallbackXEm: number, pct: string }> = {
  inter: { label: 'Inter', fontFamily: FONT_STACKS.inter, fallbackXEm: 0.5459, pct: '55' },
  newsreader: { label: 'Newsreader', fontFamily: FONT_STACKS.newsreader, fallbackXEm: 0.4405, pct: '44' },
}

interface XHeightMetrics {
  wrapTop: number
  baselineY: number
  xTopY: number
  xHeightPx: number
  caliperLeft: number
  clipPath: string
}

export function XHeightFigure() {
  const [face, setFace] = useState<XFaceId>('inter')
  const [metrics, setMetrics] = useState<XHeightMetrics | null>(null)

  const cardRef = useRef<HTMLDivElement>(null)
  const wrapRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLSpanElement>(null)
  const baseAnchorRef = useRef<HTMLSpanElement>(null)
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null)

  useEffect(() => {
    const card = cardRef.current
    const wrap = wrapRef.current
    const textEl = textRef.current
    const anchor = baseAnchorRef.current
    if (!card || !wrap || !textEl || !anchor)
      return

    let disposed = false
    const measure = () => {
      if (disposed)
        return
      const cardRect = card.getBoundingClientRect()
      if (cardRect.height <= 0)
        return
      const spec = X_FACES[face]
      const baselineY = Math.round(cardRect.height * 0.64)
      const wrapRect = wrap.getBoundingClientRect()
      const anchorRect = anchor.getBoundingClientRect()
      const wrapTop = baselineY - (anchorRect.bottom - wrapRect.top)
      const textRect = textEl.getBoundingClientRect()
      const fontSize = Number.parseFloat(getComputedStyle(textEl).fontSize) || 64

      if (!ctxRef.current)
        ctxRef.current = document.createElement('canvas').getContext('2d')

      let xHeightPx = fontSize * spec.fallbackXEm
      const ctx = ctxRef.current
      if (ctx) {
        ctx.font = `400 ${fontSize}px ${spec.fontFamily}`
        const m = ctx.measureText('x')
        if (typeof m.actualBoundingBoxAscent === 'number' && m.actualBoundingBoxAscent > fontSize * 0.25)
          xHeightPx = m.actualBoundingBoxAscent
      }

      const xTopY = baselineY - xHeightPx
      const textTop = wrapTop + (textRect.top - wrapRect.top)
      const textBottom = textTop + textRect.height
      const insetTop = Math.max(0, xTopY - textTop)
      const insetBottom = Math.max(0, textBottom - baselineY)
      const caliperLeft = Math.min(cardRect.width - 84, textRect.right - cardRect.left + 14)

      setMetrics({
        wrapTop,
        baselineY,
        xTopY,
        xHeightPx,
        caliperLeft,
        clipPath: `inset(${insetTop.toFixed(2)}px 0px ${insetBottom.toFixed(2)}px 0px)`,
      })
    }

    measure()
    const raf = requestAnimationFrame(measure)
    const timer = window.setTimeout(measure, 120)
    const observer = new ResizeObserver(measure)
    observer.observe(card)
    document.fonts?.ready.then(measure)
    document.fonts?.addEventListener('loadingdone', measure)
    return () => {
      disposed = true
      cancelAnimationFrame(raf)
      window.clearTimeout(timer)
      observer.disconnect()
      document.fonts?.removeEventListener('loadingdone', measure)
    }
  }, [face])

  const activeFace = X_FACES[face]

  return (
    <FigureRoot
      ariaLabel="以单词 Hexagon 在同字号、同基线下对比 Inter 与 Newsreader 的 x 字高变化"
      caption="同字号下，基线到小写 x 顶端的高度就是 x 字高；切换字体可以看到这段高度占比的变化。"
    >
      <FigureCanvas>
        <div className="flex min-h-[30px] items-center justify-center">
          <SegmentedControl
            ariaLabel="切换示例字体"
            value={face}
            onChange={setFace}
            options={[
              { value: 'inter', label: 'Inter' },
              { value: 'newsreader', label: 'Newsreader' },
            ]}
          />
        </div>

        <FigureCard className="relative h-[148px] select-none overflow-hidden px-4 @[460px]:h-[174px]">
          <div ref={cardRef} className="relative h-full w-full">
            {metrics && (
              <>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 z-1 h-px bg-gray-5"
                  style={{ top: `${metrics.baselineY}px` }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 z-2 h-px op-60 transition-[top] duration-250 ease-out [background-image:repeating-linear-gradient(to_right,hsl(var(--theme-action))_0_2px,transparent_2px_5px)]"
                  style={{ top: `${metrics.xTopY}px` }}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-2 z-3 translate-y-2 text-[11px] leading-none text-gray-9 dark:text-gray-11/80"
                  style={{ top: `${metrics.baselineY}px` }}
                >
                  基线
                </span>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute z-3 inline-flex items-center gap-1.5 transition-all duration-250 ease-out"
                  style={{
                    left: `${metrics.caliperLeft}px`,
                    top: `${metrics.xTopY}px`,
                    height: `${metrics.xHeightPx}px`,
                  }}
                >
                  <span className="h-full w-1.5 shrink-0 border-y border-r border-action/80" />
                  <span className="inline-flex items-baseline gap-1 whitespace-nowrap text-[11px] font-medium leading-none text-action">
                    <span>x 字高</span>
                    <span className="text-[10.5px] tabular-nums op-85" style={{ fontFamily: FONT_STACKS.mono }}>
                      {activeFace.pct}
                      %
                    </span>
                  </span>
                </div>
              </>
            )}

            <div
              ref={wrapRef}
              className="absolute left-[38%] z-2 -translate-x-1/2 whitespace-nowrap @[460px]:left-[43%]"
              style={metrics ? { top: `${metrics.wrapTop}px` } : { top: '26px' }}
            >
              <span
                ref={textRef}
                lang="en"
                className="block whitespace-nowrap text-[clamp(38px,12.5cqi,70px)] font-normal leading-[1.25] tracking-[-0.02em] text-gray-12/25"
                style={{ fontFamily: activeFace.fontFamily }}
              >
                Hexagon
                <span ref={baseAnchorRef} aria-hidden="true" className="inline-block h-0 w-0 align-baseline" />
              </span>
              <span
                aria-hidden="true"
                lang="en"
                className="absolute inset-0 block whitespace-nowrap text-[clamp(38px,12.5cqi,70px)] font-normal leading-[1.25] tracking-[-0.02em] text-gray-12 transition-[clip-path] duration-250 ease-out"
                style={{
                  fontFamily: activeFace.fontFamily,
                  clipPath: metrics?.clipPath,
                }}
              >
                Hexagon
              </span>
            </div>
          </div>
        </FigureCard>
      </FigureCanvas>
    </FigureRoot>
  )
}

/* ==================== Fig 19: Font Metrics ==================== */

const METRIC_FACES = [
  { id: 'inter', name: 'Inter', fontFamily: FONT_STACKS.inter, nominalPx: 16, matchedPx: 16, xEm: 0.5459, nominalSize: '16px', matchedSize: '16px', nominalX: '8.7px', matchedX: '8.7px', scales: false },
  { id: 'atkinson', name: 'Atkinson Hyperlegible Next', fontFamily: FONT_STACKS.atkinson, nominalPx: 16, matchedPx: 17.6, xEm: 0.496, nominalSize: '16px', matchedSize: '17.6px', nominalX: '7.9px', matchedX: '8.7px', scales: true },
  { id: 'halant', name: 'Halant', fontFamily: FONT_STACKS.halant, nominalPx: 16, matchedPx: 19.2, xEm: 0.4547, nominalSize: '16px', matchedSize: '19.2px', nominalX: '7.3px', matchedX: '8.7px', scales: true },
  { id: 'newsreader', name: 'Newsreader', fontFamily: FONT_STACKS.newsreader, nominalPx: 16, matchedPx: 19.8, xEm: 0.4405, nominalSize: '16px', matchedSize: '19.8px', nominalX: '7.1px', matchedX: '8.7px', scales: true },
] as const

interface RowBox {
  baselineY: number
  xTopY: number
  xHeightPx: number
  widthPx: number
}

export function FontMetricsFigure() {
  const storeState = useFontMetricsState()
  const [boxes, setBoxes] = useState<Record<string, RowBox>>({})

  const listRef = useRef<HTMLDivElement>(null)
  const wrapRefs = useRef<Record<string, HTMLDivElement | null>>({})
  const textRefs = useRef<Record<string, HTMLSpanElement | null>>({})
  const anchorRefs = useRef<Record<string, HTMLSpanElement | null>>({})
  const nominalWidthsRef = useRef<Record<string, number>>({})

  useEffect(() => {
    return () => fontMetricsStore.reset()
  }, [])

  const mode = storeState.previewMatched ? 'matched' : storeState.mode

  useEffect(() => {
    let disposed = false

    const measureAll = (resetCache = false) => {
      if (disposed)
        return
      if (resetCache)
        nominalWidthsRef.current = {}
      const matched = mode === 'matched'
      const next: Record<string, RowBox> = {}

      for (const face of METRIC_FACES) {
        const wrap = wrapRefs.current[face.id]
        const text = textRefs.current[face.id]
        const anchor = anchorRefs.current[face.id]
        if (!wrap || !text || !anchor)
          continue

        if (!nominalWidthsRef.current[face.id]) {
          const prevTrans = text.style.transition
          const prevSize = text.style.fontSize
          text.style.transition = 'none'
          text.style.fontSize = `${face.nominalPx}px`
          nominalWidthsRef.current[face.id] = text.getBoundingClientRect().width
          text.style.fontSize = prevSize
          void text.offsetWidth
          text.style.transition = prevTrans
        }

        const wrapRect = wrap.getBoundingClientRect()
        const baselineY = anchor.getBoundingClientRect().bottom - wrapRect.top
        const fontSize = matched ? face.matchedPx : face.nominalPx
        const xHeightPx = fontSize * face.xEm
        const xTopY = baselineY - xHeightPx
        const baseW = nominalWidthsRef.current[face.id] || text.getBoundingClientRect().width
        const widthPx = Math.min(wrapRect.width + 3, baseW * (fontSize / face.nominalPx) + 8)
        next[face.id] = { baselineY, xTopY, xHeightPx, widthPx }
      }
      setBoxes(next)
    }

    measureAll()
    const timer = window.setTimeout(() => measureAll(true), 120)
    const onResize = () => measureAll(true)
    const observer = new ResizeObserver(onResize)
    if (listRef.current)
      observer.observe(listRef.current)
    document.fonts?.ready.then(onResize)
    document.fonts?.addEventListener('loadingdone', onResize)
    return () => {
      disposed = true
      window.clearTimeout(timer)
      observer.disconnect()
      document.fonts?.removeEventListener('loadingdone', onResize)
    }
  }, [mode])

  return (
    <FigureRoot
      ariaLabel="四款字体在统一 16px 与对齐 x 字高下的视觉大小对照"
      caption="对齐 x 字高后，四行文字看起来大小更接近，但整行宽度仍有差别。"
    >
      <FigureCanvas>
        <div className="flex flex-wrap items-center justify-between gap-2 px-0.5">
          <SegmentedControl
            ariaLabel="字号校准方式"
            value={mode}
            onChange={next => fontMetricsStore.setState({ mode: next, previewMatched: false })}
            options={[
              { value: 'nominal', label: '统一 16px' },
              { value: 'matched', label: '对齐 x 字高' },
            ]}
          />
          <div className="inline-flex items-center gap-2.5 text-[11px] text-gray-9 dark:text-gray-11/80" aria-hidden="true">
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-[7px] w-[11px] rounded-[1px] border-t border-action/60 bg-action/14" />
              x 字高
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-px w-[11px] bg-gray-8" />
              基线
            </span>
          </div>
        </div>

        <FigureCard className="overflow-hidden px-4 py-1.5">
          <div ref={listRef}>
            {METRIC_FACES.map((face) => {
              const isMatched = mode === 'matched'
              const sizePx = isMatched ? face.matchedPx : face.nominalPx
              const box = boxes[face.id]
              const scaled = isMatched && face.scales
              return (
                <div
                  key={face.id}
                  className="flex flex-col gap-1.5 py-3 not-first:border-t not-first:border-gray-4 @[470px]:grid @[470px]:h-[60px] @[470px]:grid-cols-[158px_minmax(0,1fr)] @[470px]:items-center @[470px]:gap-4 @[470px]:py-0 dark:not-first:border-gray-5"
                >
                  <div className="flex min-w-0 items-baseline justify-between gap-2 @[470px]:flex-col @[470px]:justify-center @[470px]:gap-1">
                    <span className="truncate text-[12px] font-medium text-gray-12">{face.name}</span>
                    <span
                      className="inline-flex items-center gap-1.5 whitespace-nowrap text-[10.5px] tabular-nums text-gray-9 dark:text-gray-11/75"
                      style={{ fontFamily: FONT_STACKS.mono }}
                    >
                      <span
                        className={`inline-block rounded px-1.5 py-px transition-colors duration-200 ${
                          scaled ? 'bg-action/14 font-semibold text-action' : ''
                        }`}
                      >
                        {isMatched ? face.matchedSize : face.nominalSize}
                      </span>
                      <span>
                        x
                        {' '}
                        {isMatched ? face.matchedX : face.nominalX}
                      </span>
                    </span>
                  </div>

                  <div
                    ref={(el) => {
                      wrapRefs.current[face.id] = el
                    }}
                    lang="en"
                    className="relative isolate flex h-[30px] min-w-0 items-baseline overflow-hidden"
                  >
                    {box && (
                      <>
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute left-[-3px] z-0 border-r border-action/50 bg-action/12 transition-all duration-250 ease-out"
                          style={{ top: `${box.xTopY}px`, height: `${box.xHeightPx}px`, width: `${box.widthPx}px` }}
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute left-[-3px] z-0 h-px bg-action/55 transition-all duration-250 ease-out"
                          style={{ top: `${box.xTopY}px`, width: `${box.widthPx}px` }}
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute left-[-3px] z-0 h-px bg-gray-7 transition-[width] duration-250 ease-out"
                          style={{ top: `${box.baselineY}px`, width: `${box.widthPx}px` }}
                        />
                      </>
                    )}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none invisible w-0 shrink-0 overflow-hidden leading-[1.4]"
                      style={{ fontFamily: FONT_STACKS.newsreader, fontSize: '19.8px' }}
                    >
                      H
                    </span>
                    <span
                      ref={(el) => {
                        textRefs.current[face.id] = el
                      }}
                      className="relative z-1 inline-block whitespace-nowrap leading-[1.4] text-gray-12 transition-[font-size] duration-250 ease-out"
                      style={{ fontFamily: face.fontFamily, fontSize: `${sizePx}px` }}
                    >
                      The library opens at nine.
                      <span
                        ref={(el) => {
                          anchorRefs.current[face.id] = el
                        }}
                        aria-hidden="true"
                        className="inline-block h-0 w-0 align-baseline"
                      />
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </FigureCard>
      </FigureCanvas>
    </FigureRoot>
  )
}

/* ==================== Fig 20: Inline Code Pairing ==================== */

export function InlineCodePairingFigure() {
  const [codePx, setCodePx] = useState(16)

  return (
    <FigureRoot
      ariaLabel="行内代码字号调节：在 16px 中文正文中拖动调整等宽代码字号"
      caption="拖动滑块调整行内代码字号，感受它在什么尺寸下与 16px 中文正文最接近。"
    >
      <FigureCanvas>
        <FigureCard className="flex min-h-[136px] flex-col items-center justify-center gap-3 px-4 py-6">
          <p
            lang="zh-Hans"
            className="m-0 text-center text-[16px] leading-[32px] text-pretty text-gray-11"
            style={{ fontFamily: FONT_STACKS.cjkSans }}
          >
            在容器上设置
            {' '}
            <code
              className="whitespace-nowrap rounded-[5px] bg-gray-3 px-1.5 py-0.5 leading-none text-gray-12 dark:bg-gray-4"
              style={{ fontFamily: FONT_STACKS.mono, fontSize: `${codePx}px` }}
            >
              display: grid
            </code>
            {' '}
            并加上
            {' '}
            <code
              className="whitespace-nowrap rounded-[5px] bg-gray-3 px-1.5 py-0.5 leading-none text-gray-12 dark:bg-gray-4"
              style={{ fontFamily: FONT_STACKS.mono, fontSize: `${codePx}px` }}
            >
              gap: 16px
            </code>
            {' '}
            来控制间距。
          </p>
          <span
            className="text-[12px] tabular-nums text-gray-9 dark:text-gray-11/80"
            style={{ fontFamily: FONT_STACKS.mono }}
            aria-live="polite"
          >
            代码字号：
            {codePx}
            px
          </span>
        </FigureCard>

        <div className="flex min-h-[30px] items-center justify-center">
          <div className="flex w-[220px] max-w-full items-center gap-2.5">
            <span className="whitespace-nowrap text-[11.5px] text-gray-9 dark:text-gray-11/80">调小</span>
            <RangeSlider
              ariaLabel="调整行内代码字号"
              ariaValueText={`${codePx}px`}
              min={12}
              max={16}
              step={1}
              value={codePx}
              onChange={setCodePx}
            />
            <span className="whitespace-nowrap text-[11.5px] text-gray-9 dark:text-gray-11/80">调大</span>
          </div>
        </div>
      </FigureCanvas>
    </FigureRoot>
  )
}

/* ==================== Fig 21: Craft Agents Scale ==================== */

type CraftPx = 12 | 13 | 14 | 15

const CRAFT_ANNOTATIONS: readonly { px: CraftPx, side: 'left' | 'right', tiltDeg: number, role: string }[] = [
  { px: 14, side: 'left', tiltDeg: -3, role: '面板标题' },
  { px: 12, side: 'right', tiltDeg: 3, role: '标签与文件名' },
  { px: 13, side: 'left', tiltDeg: -3, role: '工具调用' },
  { px: 15, side: 'right', tiltDeg: 3, role: '回答正文' },
]

interface CalloutGeom {
  labelX: number
  labelY: number
  arrowPath: string
  headPath: string
}

function buildCalloutGeom(opts: {
  side: 'left' | 'right'
  benchWidth: number
  cardLeft: number
  cardRight: number
  targetTop: number
  targetBottom: number
}): CalloutGeom {
  const { side, benchWidth, cardLeft, cardRight, targetTop, targetBottom } = opts
  const midY = (targetTop + targetBottom) / 2
  const labelY = midY - 12
  const isLeft = side === 'left'
  const gutter = isLeft ? cardLeft : benchWidth - cardRight
  const gap = Math.min(10, Math.max(6, gutter * 0.12))
  const span = Math.min(46, Math.max(28, gutter - gap - 22))
  const tipX = isLeft ? cardLeft - gap : cardRight + gap
  const labelX = isLeft ? Math.max(22, tipX - span) : Math.min(benchWidth - 22, tipX + span)
  const startX = isLeft ? labelX + 5 : labelX - 5
  const startY = labelY + 9
  const tipY = midY + 1
  const ctrlX = isLeft ? startX + (tipX - startX) * 0.36 : startX - (startX - tipX) * 0.36
  const ctrlY = tipY + 4.5
  const angle = Math.atan2(tipY - ctrlY, tipX - ctrlX)
  const spread = 0.56
  const h1x = tipX - 5 * Math.cos(angle - spread)
  const h1y = tipY - 5 * Math.sin(angle - spread)
  const h2x = tipX - 5 * Math.cos(angle + spread)
  const h2y = tipY - 5 * Math.sin(angle + spread)

  return {
    labelX,
    labelY,
    arrowPath: `M ${startX.toFixed(1)} ${startY.toFixed(1)} Q ${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${tipX.toFixed(1)} ${tipY.toFixed(1)}`,
    headPath: `M ${h1x.toFixed(1)} ${h1y.toFixed(1)} L ${tipX.toFixed(1)} ${tipY.toFixed(1)} L ${h2x.toFixed(1)} ${h2y.toFixed(1)}`,
  }
}

export function CraftAgentsScaleFigure() {
  const [lockedPx, setLockedPx] = useState<CraftPx | null>(null)
  const [hoverPx, setHoverPx] = useState<CraftPx | null>(null)
  const [geoms, setGeoms] = useState<Partial<Record<CraftPx, CalloutGeom>>>({})

  const benchRef = useRef<HTMLDivElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  const target14Ref = useRef<HTMLDivElement>(null)
  const target12Ref = useRef<HTMLSpanElement>(null)
  const target13Ref = useRef<HTMLDivElement>(null)
  const target15Ref = useRef<HTMLParagraphElement>(null)

  const activePx = hoverPx ?? lockedPx
  const toggleLock = (px: CraftPx) => {
    setLockedPx(prev => (prev === px ? null : px))
    setHoverPx(null)
  }

  const blockStateClass = (px: CraftPx) => {
    if (activePx === null)
      return ''
    return activePx === px ? 'bg-action/14 op-100' : 'op-35'
  }

  const inlineStateClass = (px: CraftPx) => {
    if (activePx === null)
      return ''
    return activePx === px ? 'bg-action/16 !text-action op-100' : 'op-35'
  }

  useEffect(() => {
    const bench = benchRef.current
    const card = cardRef.current
    if (!bench || !card)
      return

    let disposed = false
    const measure = () => {
      if (disposed)
        return
      const bRect = bench.getBoundingClientRect()
      const cRect = card.getBoundingClientRect()
      if (bRect.width <= 0 || cRect.width <= 0)
        return
      const leftGutter = cRect.left - bRect.left
      const rightGutter = bRect.right - cRect.right
      if (leftGutter < 48 || rightGutter < 48) {
        setGeoms({})
        return
      }

      const targets: Record<CraftPx, HTMLElement | null> = {
        14: target14Ref.current,
        12: target12Ref.current,
        13: target13Ref.current,
        15: target15Ref.current,
      }
      const next: Partial<Record<CraftPx, CalloutGeom>> = {}
      for (const item of CRAFT_ANNOTATIONS) {
        const el = targets[item.px]
        if (!el)
          continue
        const tRect = el.getBoundingClientRect()
        next[item.px] = buildCalloutGeom({
          side: item.side,
          benchWidth: bRect.width,
          cardLeft: cRect.left - bRect.left,
          cardRight: cRect.right - bRect.left,
          targetTop: tRect.top - bRect.top,
          targetBottom: tRect.bottom - bRect.top,
        })
      }
      setGeoms(next)
    }

    measure()
    const timer = window.setTimeout(measure, 120)
    const observer = new ResizeObserver(measure)
    observer.observe(bench)
    observer.observe(card)
    document.fonts?.ready.then(measure)
    return () => {
      disposed = true
      window.clearTimeout(timer)
      observer.disconnect()
    }
  }, [])

  const readRoleFromEvent = (target: EventTarget | null): CraftPx | null => {
    if (!(target instanceof Element))
      return null
    const roleEl = target.closest<HTMLElement>('[data-role]')
    const val = roleEl ? Number(roleEl.dataset.role) : Number.NaN
    return val === 12 || val === 13 || val === 14 || val === 15 ? val : null
  }

  const sortedAnnotations = [...CRAFT_ANNOTATIONS].sort((a, b) => a.px - b.px)

  return (
    <FigureRoot
      ariaLabel="Craft Agents 对话界面居中展示，两侧标注出 12px、13px、14px 和 15px 四档字号"
      caption="同一个 Craft Agents 对话界面里，相邻的四个字号各有分工：12px 给标签和文件名，13px 给工具调用记录，14px 给面板标题，15px 给气泡与回答正文。"
    >
      <div className="flex flex-col gap-2.5 px-3 pb-3 pt-3.5 @[480px]:pb-6 @[480px]:pt-5">
        <div ref={benchRef} className="relative flex w-full justify-center">
          <svg fill="none" aria-hidden="true" className="pointer-events-none absolute inset-0 z-2 hidden h-full w-full overflow-visible @[480px]:block">
            {CRAFT_ANNOTATIONS.map((item) => {
              const g = geoms[item.px]
              if (!g)
                return null
              const lit = activePx === item.px
              const dim = activePx !== null && !lit
              return (
                <g
                  key={item.px}
                  className={`transition-all duration-150 ${
                    lit ? 'text-action op-100' : dim ? 'text-gray-9 op-30' : 'text-gray-9 op-90 dark:text-gray-11/80'
                  }`}
                >
                  <text
                    textAnchor="middle"
                    x={g.labelX}
                    y={g.labelY + 2}
                    transform={`rotate(${item.tiltDeg} ${g.labelX} ${g.labelY})`}
                    fill="currentColor"
                    style={{ fontFamily: FONT_STACKS.mono, fontSize: 12.5, fontStyle: 'italic', fontWeight: 500 }}
                  >
                    {item.px}
                    px
                  </text>
                  <path d={g.arrowPath} stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                  <path d={g.headPath} stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                </g>
              )
            })}
          </svg>

          {CRAFT_ANNOTATIONS.map((item) => {
            const g = geoms[item.px]
            if (!g)
              return null
            return (
              <button
                key={item.px}
                type="button"
                aria-pressed={lockedPx === item.px}
                className="absolute z-3 hidden h-[38px] w-[68px] -translate-x-1/2 -translate-y-[40%] cursor-pointer rounded-md bg-transparent focus-visible:outline-2 focus-visible:outline-action @[480px]:inline-flex"
                style={{ left: `${g.labelX}px`, top: `${g.labelY + 4}px` }}
                onPointerEnter={(e) => {
                  if (e.pointerType === 'mouse' || e.pointerType === 'pen')
                    setHoverPx(item.px)
                }}
                onPointerLeave={(e) => {
                  if (e.pointerType === 'mouse' || e.pointerType === 'pen')
                    setHoverPx(null)
                }}
                onFocus={() => setHoverPx(item.px)}
                onBlur={() => setHoverPx(null)}
                onClick={() => toggleLock(item.px)}
              >
                <span className="sr-only">
                  {item.px}
                  px
                  {' '}
                  {item.role}
                </span>
              </button>
            )
          })}

          <div
            ref={cardRef}
            lang="zh-Hans"
            className="relative z-1 flex w-full flex-col overflow-hidden rounded-[10px] border border-gray-4 bg-white text-gray-12 shadow-[0_1px_2px_rgb(0_0_0/0.04)] @[480px]:max-w-[calc(100%-144px)] dark:border-gray-5 dark:bg-gray-3 dark:shadow-[0_1px_3px_rgb(0_0_0/0.3)]"
            style={{ fontFamily: FONT_STACKS.cjkSans }}
            onPointerOver={(e) => {
              if (e.pointerType !== 'mouse' && e.pointerType !== 'pen')
                return
              setHoverPx(readRoleFromEvent(e.target))
            }}
            onPointerLeave={(e) => {
              if (e.pointerType === 'mouse' || e.pointerType === 'pen')
                setHoverPx(null)
            }}
            onClick={(e) => {
              const role = readRoleFromEvent(e.target)
              if (role !== null)
                toggleLock(role)
            }}
          >
            <div className="flex h-11 items-center justify-between gap-2 border-b border-gray-4 px-3.5 dark:border-gray-5">
              <div ref={target14Ref} className="flex min-w-0 items-center gap-1.5">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className={`shrink-0 text-green-600 transition-opacity duration-150 dark:text-green-400 ${
                    activePx !== null ? 'op-35' : ''
                  }`}
                >
                  <circle cx="8" cy="8" r="6" />
                  <path d="m5.5 8.2 1.7 1.7 3.4-3.6" />
                </svg>
                <span
                  data-role="14"
                  className={`-mx-1 cursor-default truncate rounded-[5px] px-1 py-0.5 text-[14px] font-medium leading-5 text-gray-12 transition-all duration-150 ${blockStateClass(14)}`}
                >
                  修复不稳定的 Webhook 重试测试
                </span>
              </div>
              <span
                ref={target12Ref}
                data-role="12"
                className={`inline-flex h-5 shrink-0 cursor-default items-center whitespace-nowrap rounded bg-gray-3 px-1.5 text-[12px] leading-4 text-gray-9 transition-all duration-150 dark:bg-gray-4 dark:text-gray-11/80 ${inlineStateClass(12)}`}
              >
                回调测试
              </span>
            </div>

            <div className="flex flex-col gap-3 px-3.5 pb-4 pt-3">
              <div className="flex justify-end">
                <div
                  data-role="15"
                  className={`max-w-[90%] cursor-default rounded-xl bg-gray-3/70 px-3 py-2 text-[15px] leading-[22px] text-gray-12 transition-all duration-150 dark:bg-gray-4/70 ${blockStateClass(15)}`}
                >
                  改成指数退避之后，为什么 CI 上的重试测试开始超时了？
                </div>
              </div>

              <div ref={target13Ref}>
                <div
                  data-role="13"
                  className={`-mx-1 flex min-h-6 cursor-default items-center gap-1.5 rounded-[5px] px-1 py-0.5 text-[13px] leading-[18px] text-gray-9 transition-all duration-150 dark:text-gray-11/80 ${blockStateClass(13)}`}
                >
                  <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m4.5 6 3.5 3.5L11.5 6" />
                  </svg>
                  <strong className="font-medium text-gray-12">已完成 3 个步骤</strong>
                </div>

                <div className="my-0.5 ml-1.5 flex flex-col border-l border-gray-5 pl-3">
                  {[
                    { action: '读取', file: 'webhook.test.ts', icon: 'file' as const, diff: false },
                    { action: '搜索', file: 'advanceTimersByTime', icon: 'search' as const, diff: false },
                    { action: '编辑', file: 'webhook.test.ts', icon: 'edit' as const, diff: true },
                  ].map(step => (
                    <div
                      key={`${step.action}-${step.file}`}
                      data-role="13"
                      className={`-mx-1 flex min-h-[25px] min-w-0 cursor-default items-center gap-1.5 rounded-[5px] px-1 py-0.5 text-[13px] leading-[18px] text-gray-9 transition-all duration-150 dark:text-gray-11/80 ${
                        activePx === 13 ? 'bg-action/14' : ''
                      }`}
                    >
                      <span className={`inline-flex shrink-0 items-center gap-1.5 transition-opacity duration-150 ${activePx !== null && activePx !== 13 ? 'op-35' : ''}`}>
                        {step.icon === 'file' && (
                          <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M4 2.5h5.5l2.5 2.5v8.5H4z" />
                            <path d="M9.5 2.5V5H12" />
                          </svg>
                        )}
                        {step.icon === 'search' && (
                          <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="7" cy="7" r="4" />
                            <path d="m10 10 3 3" />
                          </svg>
                        )}
                        {step.icon === 'edit' && (
                          <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M11 2.5 13.5 5 6.5 12H4v-2.5z" />
                          </svg>
                        )}
                        <span>{step.action}</span>
                      </span>

                      <span
                        data-role="12"
                        className={`truncate rounded px-1 text-[12px] leading-4 text-gray-9 transition-all duration-150 dark:text-gray-11/75 ${inlineStateClass(12)}`}
                        style={{ fontFamily: FONT_STACKS.mono }}
                      >
                        {step.file}
                      </span>

                      <span className="ml-auto inline-flex shrink-0 items-center gap-1.5">
                        {step.diff && (
                          <span
                            data-role="12"
                            className={`inline-flex items-center gap-1 rounded px-1 text-[12px] tabular-nums transition-all duration-150 ${inlineStateClass(12)}`}
                            style={{ fontFamily: FONT_STACKS.mono }}
                          >
                            <span className="text-green-600 dark:text-green-400">+4</span>
                            <span className="text-red-600 dark:text-red-400">−2</span>
                          </span>
                        )}
                        <svg
                          width="12"
                          height="12"
                          viewBox="0 0 16 16"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                          className={`text-green-600 transition-opacity duration-150 dark:text-green-400 ${
                            activePx !== null && activePx !== 13 ? 'op-35' : ''
                          }`}
                        >
                          <path d="m3.5 8.5 3 3 6-6.5" />
                        </svg>
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div
                data-role="15"
                className={`-mx-1.5 flex cursor-default flex-col gap-2 rounded-[6px] px-1.5 py-1 transition-all duration-150 ${blockStateClass(15)}`}
              >
                <p className="m-0 text-[15px] leading-[24px] text-pretty text-gray-12">
                  改成指数退避后，这套测试仍然在等真实定时器，所以第三次重试在较慢的 CI 节点上超过了 5 秒限制。
                </p>
                <p ref={target15Ref} className="m-0 text-[15px] leading-[24px] text-pretty text-gray-12">
                  已切换为模拟定时器并在每次重试之间刷新未决的 Promise，现在全部 14 个用例都能在 120ms 内跑完。
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto grid w-full max-w-[360px] grid-cols-2 gap-2 @[480px]:hidden">
          {sortedAnnotations.map((item) => {
            const lit = activePx === item.px
            const dim = activePx !== null && !lit
            return (
              <button
                key={item.px}
                type="button"
                aria-pressed={lockedPx === item.px}
                className={`flex min-h-9 cursor-pointer items-center gap-2 rounded-lg border border-gray-5 bg-white px-2.5 py-1 text-left shadow-[0_1px_2px_rgb(0_0_0/0.06)] transition-opacity duration-150 dark:border-gray-6 dark:bg-gray-3 ${
                  dim ? 'op-50' : ''
                }`}
                onClick={() => toggleLock(item.px)}
              >
                <span
                  className={`rounded px-1.5 py-0.5 text-[11.5px] font-semibold ${
                    lit ? 'bg-action/14 text-action' : 'bg-gray-3 text-gray-12 dark:bg-gray-4'
                  }`}
                  style={{ fontFamily: FONT_STACKS.mono }}
                >
                  {item.px}
                  px
                </span>
                <span className="text-[11.5px] text-gray-11">{item.role}</span>
              </button>
            )
          })}
        </div>
      </div>
    </FigureRoot>
  )
}

/* ==================== Fig 22: Font Swap Heading ==================== */

export function FontSwapHeadingFigure() {
  const [fallbackTop, setFallbackTop] = useState(56)
  const [loadedTop, setLoadedTop] = useState(34)

  const viewportRef = useRef<HTMLDivElement>(null)
  const fallbackColRef = useRef<HTMLDivElement>(null)
  const loadedColRef = useRef<HTMLDivElement>(null)
  const fallbackParaRef = useRef<HTMLParagraphElement>(null)
  const loadedParaRef = useRef<HTMLParagraphElement>(null)
  const georgiaProbeRef = useRef<HTMLSpanElement>(null)
  const newsreaderProbeRef = useRef<HTMLSpanElement>(null)

  const shiftPx = Math.max(0, Math.round(fallbackTop - loadedTop))

  useEffect(() => {
    const viewport = viewportRef.current
    const fCol = fallbackColRef.current
    const lCol = loadedColRef.current
    const fPara = fallbackParaRef.current
    const lPara = loadedParaRef.current
    const gProbe = georgiaProbeRef.current
    const nProbe = newsreaderProbeRef.current
    if (!viewport || !fCol || !lCol || !fPara || !lPara || !gProbe || !nProbe)
      return

    let disposed = false
    const measure = () => {
      if (disposed)
        return
      const avail = viewport.clientWidth
      if (avail <= 0)
        return
      const gW = gProbe.getBoundingClientRect().width
      const nW = nProbe.getBoundingClientRect().width
      if (gW <= 0 || nW <= 0)
        return

      const targetW = gW > nW + 2 ? Math.ceil((nW + gW) / 2) : Math.max(168, Math.floor(gW - 10))
      const colW = Math.min(avail, targetW)
      fCol.style.width = `${colW}px`
      lCol.style.width = `${colW}px`
      void fCol.offsetHeight
      void lCol.offsetHeight

      const fColTop = fCol.getBoundingClientRect().top
      const fParaRect = fPara.getBoundingClientRect()
      const lColTop = lCol.getBoundingClientRect().top
      const lParaRect = lPara.getBoundingClientRect()
      const colH = Math.ceil(Math.max(fParaRect.bottom - fColTop, lParaRect.bottom - lColTop)) + 2
      fCol.style.minHeight = `${colH}px`
      lCol.style.minHeight = `${colH}px`

      setFallbackTop(Math.round(fParaRect.top - fColTop))
      setLoadedTop(Math.round(lParaRect.top - lColTop))
    }

    measure()
    const timer = window.setTimeout(measure, 120)
    const observer = new ResizeObserver(measure)
    observer.observe(viewport)
    document.fonts?.ready.then(measure)
    document.fonts?.addEventListener('loadingdone', measure)
    return () => {
      disposed = true
      window.clearTimeout(timer)
      observer.disconnect()
      document.fonts?.removeEventListener('loadingdone', measure)
    }
  }, [])

  return (
    <FigureRoot
      ariaLabel="左侧后备字体 Georgia 折成两行与右侧网页字体 Newsreader 回到一行的并排对照"
      caption={`相同宽度下，后备字体 Georgia 略宽，加载前标题多折了一行；网页字体 Newsreader 加载完成后回到一行，正文随之上移 ${shiftPx}px。`}
    >
      <div className="grid grid-cols-1 gap-2.5 p-3 @[470px]:grid-cols-2 @[470px]:p-3.5">
        <FigureCard className="relative flex min-w-0 flex-col gap-3 overflow-hidden px-4 pb-[18px] pt-3.5">
          <div className="flex items-baseline justify-between gap-1.5">
            <span className="inline-flex min-w-0 items-baseline gap-1.5">
              <span className="whitespace-nowrap text-[12px] font-medium text-gray-12">后备字体</span>
              <span className="whitespace-nowrap text-[10.5px] text-gray-9 dark:text-gray-11/75" style={{ fontFamily: FONT_STACKS.mono }}>Georgia</span>
            </span>
            <span
              className={`whitespace-nowrap text-[10.5px] font-medium tabular-nums ${
                shiftPx > 0 ? 'text-red-600 dark:text-red-400' : 'text-gray-9'
              }`}
              style={{ fontFamily: FONT_STACKS.mono }}
            >
              偏低
              {' '}
              {shiftPx}
              px
            </span>
          </div>
          <div aria-hidden="true" className="h-px w-full bg-gray-5" />

          <div ref={viewportRef} className="relative flex w-full flex-1 justify-start">
            <div ref={fallbackColRef} lang="en" className="relative max-w-full">
              {shiftPx > 0 && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-1 -right-1 z-1 rounded-[3px] bg-red-500/10"
                  style={{ top: `${loadedTop}px`, height: `${shiftPx}px` }}
                >
                  <span
                    className="absolute bottom-0 right-0.5 top-0 flex items-center gap-1.5 text-[10px] font-medium tabular-nums text-red-600 dark:text-red-400"
                    style={{ fontFamily: FONT_STACKS.mono }}
                  >
                    <span>
                      +
                      {shiftPx}
                      px
                    </span>
                    <span className="relative h-full w-1.5 border-y border-red-500/45">
                      <span className="absolute bottom-0 left-[2.5px] top-0 w-px bg-red-500/45" />
                    </span>
                  </span>
                </div>
              )}
              <div
                className="relative z-2 text-[17.5px] font-normal leading-[1.28] tracking-[-0.015em] text-gray-12"
                style={{ fontFamily: FONT_STACKS.georgia }}
              >
                Font swap shifts the layout
              </div>
              <p
                ref={fallbackParaRef}
                lang="zh-Hans"
                className="relative z-2 m-0 mt-2.5 text-[12.5px] leading-[1.6] text-gray-11"
                style={{ fontFamily: FONT_STACKS.cjkSans }}
              >
                后备字体偏宽时，标题会提前折成两行；等网页字体加载完再跳回一行，正文也跟着上移。
              </p>
            </div>
          </div>

          <div aria-hidden="true" lang="en" className="pointer-events-none invisible absolute left-0 top-0 h-0 overflow-hidden whitespace-nowrap">
            <span
              ref={georgiaProbeRef}
              className="inline-block text-[17.5px] font-normal leading-[1.28] tracking-[-0.015em]"
              style={{ fontFamily: FONT_STACKS.georgia }}
            >
              Font swap shifts the layout
            </span>
            <span
              ref={newsreaderProbeRef}
              className="inline-block text-[17.5px] font-normal leading-[1.28] tracking-[-0.015em]"
              style={{ fontFamily: FONT_STACKS.newsreader }}
            >
              Font swap shifts the layout
            </span>
          </div>
        </FigureCard>

        <FigureCard className="relative flex min-w-0 flex-col gap-3 overflow-hidden px-4 pb-[18px] pt-3.5">
          <div className="flex items-baseline justify-between gap-1.5">
            <span className="inline-flex min-w-0 items-baseline gap-1.5">
              <span className="whitespace-nowrap text-[12px] font-medium text-gray-12">网页字体</span>
              <span className="whitespace-nowrap text-[10.5px] text-gray-9 dark:text-gray-11/75" style={{ fontFamily: FONT_STACKS.mono }}>Newsreader</span>
            </span>
            <span className="whitespace-nowrap text-[10.5px] font-medium tabular-nums text-gray-9 dark:text-gray-11/75" style={{ fontFamily: FONT_STACKS.mono }}>
              1 行
            </span>
          </div>
          <div aria-hidden="true" className="h-px w-full bg-gray-5" />

          <div className="relative flex w-full flex-1 justify-start">
            <div ref={loadedColRef} lang="en" className="relative max-w-full">
              <div
                className="relative z-2 text-[17.5px] font-normal leading-[1.28] tracking-[-0.015em] text-gray-12"
                style={{ fontFamily: FONT_STACKS.newsreader }}
              >
                Font swap shifts the layout
              </div>
              <p
                ref={loadedParaRef}
                lang="zh-Hans"
                className="relative z-2 m-0 mt-2.5 text-[12.5px] leading-[1.6] text-gray-11"
                style={{ fontFamily: FONT_STACKS.cjkSans }}
              >
                后备字体偏宽时，标题会提前折成两行；等网页字体加载完再跳回一行，正文也跟着上移。
              </p>
            </div>
          </div>
        </FigureCard>
      </div>
    </FigureRoot>
  )
}

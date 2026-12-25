import type { KeyboardEvent, PointerEvent } from 'react'
import { useEffect, useRef, useState } from 'react'
import { FONT_STACKS } from './fonts'
import { ACTION_BTN_BASE, FigureBar, FigureCanvas, FigureCard, FigureRoot, SegmentedControl } from './FigureShell'

/* ==================== CJK Fig 1: CjkLatinPairingFigure ==================== */

type CjkLatinFaceId = 'source-han' | 'inter' | 'geist'

const HAN_TOP_EM = 0.838

const CJK_LATIN_FACES: readonly { id: CjkLatinFaceId, label: string, capEm: number, fontFamily: string }[] = [
  { id: 'source-han', label: '思源黑体', capEm: 0.733, fontFamily: FONT_STACKS.cjkSans },
  { id: 'inter', label: 'Inter', capEm: 0.728, fontFamily: FONT_STACKS.inter },
  { id: 'geist', label: 'Geist', capEm: 0.71, fontFamily: FONT_STACKS.geist },
]

interface CjkLatinMetrics {
  hanTopY: number
  baselineY: number
  capLeft: number
  capWidth: number
  capCenterX: number
  capTopY: number
  gapH: number
  calloutTopY: number
  stemH: number
}

export function CjkLatinPairingFigure() {
  const [face, setFace] = useState<CjkLatinFaceId>('source-han')
  const [metrics, setMetrics] = useState<CjkLatinMetrics | null>(null)

  const cardRef = useRef<HTMLDivElement>(null)
  const lineRef = useRef<HTMLSpanElement>(null)
  const pngRef = useRef<HTMLSpanElement>(null)
  const baseAnchorRef = useRef<HTMLSpanElement>(null)

  const activeFace = CJK_LATIN_FACES.find(f => f.id === face) ?? CJK_LATIN_FACES[0]

  useEffect(() => {
    const card = cardRef.current
    const line = lineRef.current
    const png = pngRef.current
    const anchor = baseAnchorRef.current
    if (!card || !line || !png || !anchor)
      return

    let disposed = false
    const measure = () => {
      if (disposed)
        return
      const cardRect = card.getBoundingClientRect()
      if (cardRect.height <= 0)
        return
      const pngRect = png.getBoundingClientRect()
      const anchorRect = anchor.getBoundingClientRect()
      const fontSize = Number.parseFloat(getComputedStyle(line).fontSize) || 44
      const baselineY = anchorRect.bottom - cardRect.top
      const hanTopY = baselineY - fontSize * HAN_TOP_EM
      const capTopY = baselineY - fontSize * activeFace.capEm
      const gapH = Math.max(0, capTopY - hanTopY)
      const capLeft = pngRect.left - cardRect.left - 2
      const capWidth = pngRect.width + 4
      const capCenterX = capLeft + capWidth / 2
      const calloutTopY = Math.max(10, hanTopY - 29)
      const stemH = Math.max(6, capTopY - (calloutTopY + 17))

      setMetrics({
        hanTopY,
        baselineY,
        capLeft,
        capWidth,
        capCenterX,
        capTopY,
        gapH,
        calloutTopY,
        stemH,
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
  }, [activeFace])

  return (
    <FigureRoot ariaLabel="中西文字体搭配：导出 PNG 文件样张">
      <FigureCanvas>
        <div className="flex min-h-[30px] items-center justify-center">
          <SegmentedControl
            ariaLabel="切换 PNG 的西文字体"
            value={face}
            onChange={setFace}
            options={CJK_LATIN_FACES.map(f => ({ value: f.id, label: f.label }))}
          />
        </div>

        <FigureCard className="relative flex h-[152px] items-center justify-center overflow-hidden px-4 @[480px]:h-[176px] @[480px]:px-7">
          <div ref={cardRef} className="relative flex h-full w-full items-center justify-center">
            {metrics && (
              <>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 z-0 h-px bg-gray-5"
                  style={{ top: `${metrics.hanTopY}px` }}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1 z-1 -translate-y-[calc(100%+5px)] whitespace-nowrap text-[11px] leading-none text-gray-9 dark:text-gray-11/80"
                  style={{ top: `${metrics.hanTopY}px` }}
                >
                  汉字顶边
                </span>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 z-0 h-px bg-gray-5"
                  style={{ top: `${metrics.baselineY}px` }}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1 z-1 translate-y-1.5 whitespace-nowrap text-[11px] leading-none text-gray-9 dark:text-gray-11/80"
                  style={{ top: `${metrics.baselineY}px` }}
                >
                  基线
                </span>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute z-0 bg-action/14 transition-all duration-250 ease-out"
                  style={{
                    left: `${metrics.capLeft}px`,
                    width: `${metrics.capWidth}px`,
                    top: `${metrics.hanTopY}px`,
                    height: `${metrics.gapH}px`,
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute z-2 h-1 border-x border-t border-action/80 transition-all duration-250 ease-out"
                  style={{
                    left: `${metrics.capLeft}px`,
                    width: `${metrics.capWidth}px`,
                    top: `${metrics.capTopY}px`,
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute z-2 inline-flex -translate-x-1/2 flex-col items-center transition-all duration-250 ease-out"
                  style={{ left: `${metrics.capCenterX}px`, top: `${metrics.calloutTopY}px` }}
                >
                  <span className="whitespace-nowrap rounded bg-white px-1.5 py-0.5 text-[11px] leading-[1.1] text-action dark:bg-gray-3">
                    英文顶边
                  </span>
                  <span
                    className="w-px bg-action/50 transition-[height] duration-250 ease-out"
                    style={{ height: `${metrics.stemH}px` }}
                  />
                </div>
              </>
            )}

            <div className="relative z-1 inline-flex items-baseline justify-center pt-4">
              <span
                ref={lineRef}
                className="relative z-1 inline-flex items-baseline whitespace-nowrap text-[34px] font-normal leading-[1.35] text-gray-12 @[480px]:text-[46px]"
                style={{ fontFamily: FONT_STACKS.cjkSans }}
              >
                <span aria-hidden="true" className="pointer-events-none invisible w-0 shrink-0 overflow-hidden" style={{ fontFamily: FONT_STACKS.inter }}>
                  P
                </span>
                <span>导出</span>
                <span aria-hidden="true" className="inline-block w-[0.24em]" />
                <span className="inline-block min-w-[2.28em] text-center">
                  <span
                    ref={pngRef}
                    lang="en"
                    className="inline-block font-normal"
                    style={{ fontFamily: activeFace.fontFamily }}
                  >
                    PNG
                    <span ref={baseAnchorRef} aria-hidden="true" className="inline-block h-0 w-0 align-baseline" />
                  </span>
                </span>
                <span aria-hidden="true" className="inline-block w-[0.24em]" />
                <span>文件</span>
              </span>
            </div>
          </div>
        </FigureCard>
      </FigureCanvas>
    </FigureRoot>
  )
}

/* ==================== CJK Fig 2: OpticalCenterFigure ==================== */

type OpticalMode = 'none' | 'period' | 'compensated'

export function OpticalCenterFigure() {
  const [mode, setMode] = useState<OpticalMode>('period')

  return (
    <FigureRoot ariaLabel="标题的视觉中心：图标与居中标题句号对齐对照">
      <FigureBar className="flex-wrap justify-center gap-2 @[400px]:justify-between">
        <SegmentedControl
          ariaLabel="切换句号排版方式"
          value={mode}
          onChange={setMode}
          options={[
            { value: 'none', label: '无句号' },
            { value: 'period', label: '添加句号' },
            { value: 'compensated', label: '视觉补偿' },
          ]}
        />
        <div className="inline-flex items-center gap-3 whitespace-nowrap text-[11px] leading-none text-gray-9 dark:text-gray-11/80" aria-hidden="true">
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-[11px] w-0 border-l border-dashed border-gray-8" />
            画布中线
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-[9px] w-[9px] rounded-[2px] border border-dashed border-action/60 bg-action/14" />
            全角句号字身
          </span>
        </div>
      </FigureBar>

      <div className="px-3 pb-3 @[480px]:px-4 @[480px]:pb-4">
        <FigureCard className="relative flex h-[206px] flex-col items-center justify-center overflow-hidden px-4 @[480px]:h-[234px] @[480px]:px-7">
          {/* Center axis */}
          <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-1/2 z-0 w-px -translate-x-1/2 bg-gray-5">
            <span className="absolute left-0 top-0 h-2 w-px bg-gray-8" />
            <span className="absolute bottom-0 left-0 h-2 w-px bg-gray-8" />
          </span>

          {/* Icon */}
          <div
            aria-hidden="true"
            className="relative z-1 mb-4 flex h-8 w-8 items-center justify-center rounded-md bg-gray-3 text-gray-11 ring-6 ring-white @[480px]:mb-[18px] @[480px]:h-9 @[480px]:w-9 @[480px]:rounded-lg dark:bg-gray-4 dark:ring-gray-3"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 4h10M8 4v9M5.5 13h5" />
            </svg>
          </div>

          {/* Title + period */}
          <div className="relative z-1 inline-flex items-center justify-center bg-white px-1.5 py-0.5 dark:bg-gray-3">
            <p
              className={`relative m-0 inline-flex items-center whitespace-nowrap text-[24px] font-semibold leading-[1.25] text-gray-12 transition-transform duration-250 ease-out @[480px]:text-[32px] ${
                mode === 'period' ? '-translate-x-[0.5em]' : 'translate-x-0'
              }`}
              style={{ fontFamily: FONT_STACKS.cjkSans }}
            >
              <span className="relative inline-block">排版本身就是结构</span>
              <span
                aria-hidden={mode === 'none' ? 'true' : undefined}
                className={`absolute left-full top-1/2 inline-flex h-[1.08em] w-[1em] items-center justify-start rounded-[2px] border border-dashed border-action/60 bg-action/14 leading-none text-gray-12 transition-all duration-250 ease-out ${
                  mode === 'none'
                    ? 'pointer-events-none -translate-y-1/2 scale-92 op-0'
                    : '-translate-y-1/2 scale-100 op-100'
                }`}
              >
                。
              </span>
            </p>
          </div>

          {/* Offset caliper (-0.5em) */}
          <div aria-hidden="true" className="pointer-events-none relative z-1 flex h-[22px] w-full items-center justify-center">
            <span
              className={`absolute right-1/2 flex h-[7px] w-[12px] origin-right items-center border-x border-action transition-all duration-250 ease-out @[480px]:w-[16px] ${
                mode === 'period' ? 'scale-x-100 op-85' : 'scale-x-60 op-0'
              }`}
            >
              <span className="h-px w-full bg-action" />
              <span
                className="absolute right-[calc(100%+6px)] top-1/2 -translate-y-1/2 whitespace-nowrap bg-white px-1 text-[10.5px] leading-none tabular-nums text-action dark:bg-gray-3"
                style={{ fontFamily: FONT_STACKS.mono }}
              >
                −0.5em
              </span>
            </span>
          </div>

          <p className="relative z-1 m-0 bg-white px-2.5 py-0.5 text-center text-[12px] leading-[1.5] text-gray-9 @[480px]:text-[13px] dark:bg-gray-3 dark:text-gray-11/80">
            文字框的中心和视觉重心未必重合
          </p>
        </FigureCard>
      </div>
    </FigureRoot>
  )
}

/* ==================== CJK Fig 3: CjkLineBreaksFigure ==================== */

type CjkWrapMode = 'natural' | 'protected'

interface CjkSegment {
  id?: string
  text: string
  afterPunct?: boolean
}

const CJK_SEGMENTS: readonly CjkSegment[] = [
  { id: 'sishi', text: '四十' },
  { id: 'duonian', text: '多年' },
  { text: '来，' },
  { id: 'women', text: '我们', afterPunct: true },
  { id: 'shizhong', text: '始终' },
  { id: 'zhichi', text: '支持' },
  { text: '着' },
  { id: 'quanshijie', text: '全世界' },
  { text: '的' },
  { id: 'jiaoyu', text: '教育' },
  { id: 'gongzuozhe', text: '工作者' },
  { text: '与' },
  { id: 'hezuo', text: '合作' },
  { id: 'huoban', text: '伙伴' },
  { text: '，让' },
  { id: 'meiwei', text: '每位' },
  { id: 'xuesheng', text: '学生' },
  { id: 'jinqing', text: '尽情' },
  { id: 'fahui', text: '发挥' },
  { text: '，' },
  { id: 'jianli', text: '建立', afterPunct: true },
  { text: '更' },
  { id: 'shenhou', text: '深厚' },
  { text: '的' },
  { id: 'xuexi', text: '学习' },
  { id: 'lianjie', text: '联结' },
  { text: '，' },
  { id: 'gongtong', text: '共同', afterPunct: true },
  { id: 'chuangzao', text: '创造' },
  { id: 'gengduo', text: '更多' },
  { id: 'jingcai', text: '精彩' },
  { id: 'keneng', text: '可能' },
  { text: '。' },
]

const CJK_DEFAULT_WIDTH = 446
const CJK_MIN_WIDTH = 200
const CJK_EDGE_GUTTER = 52

export function CjkLineBreaksFigure() {
  const [mode, setMode] = useState<CjkWrapMode>('natural')
  const [maxWidth, setMaxWidth] = useState(460)
  const [width, setWidth] = useState(CJK_DEFAULT_WIDTH)
  const [customSized, setCustomSized] = useState(false)
  const [draggingEdge, setDraggingEdge] = useState<'left' | 'right' | null>(null)
  const [splitIds, setSplitIds] = useState<string[]>(['huoban', 'chuangzao'])
  const [protectedIds, setProtectedIds] = useState<string[]>([])

  const stageRef = useRef<HTMLDivElement>(null)
  const paraRef = useRef<HTMLParagraphElement>(null)
  const spanMapRef = useRef<Map<string, HTMLSpanElement>>(new Map())
  const dragRef = useRef<{ id: number, edge: 'left' | 'right', startX: number, startWidth: number } | null>(null)
  const customSizedRef = useRef(false)
  customSizedRef.current = customSized

  const defaultW = Math.min(CJK_DEFAULT_WIDTH, maxWidth)
  const clamp = (v: number) => Math.round(Math.min(maxWidth, Math.max(CJK_MIN_WIDTH, v)))

  const detectWords = (activeMode: CjkWrapMode) => {
    const para = paraRef.current
    if (!para)
      return
    const paraRect = para.getBoundingClientRect()
    const firstTop = spanMapRef.current.get('sishi')?.getBoundingClientRect().top ?? paraRect.top
    const nextSplit: string[] = []
    const nextProtected: string[] = []

    for (const seg of CJK_SEGMENTS) {
      if (!seg.id)
        continue
      const span = spanMapRef.current.get(seg.id)
      if (!span)
        continue
      const rects = span.getClientRects()
      if (rects.length > 1) {
        nextSplit.push(seg.id)
        continue
      }
      if (activeMode !== 'protected' || seg.afterPunct || rects.length !== 1)
        continue
      const rect = rects[0]
      if (!rect || rect.top <= firstTop + 6 || rect.left - paraRect.left >= 6)
        continue
      const prevNode = span.previousSibling
      const textNode = prevNode?.nodeType === Node.TEXT_NODE ? prevNode : prevNode?.lastChild
      const len = textNode?.textContent?.length ?? 0
      if (!textNode || len === 0)
        continue
      const range = document.createRange()
      range.setStart(textNode, len - 1)
      range.setEnd(textNode, len)
      const prevRect = range.getBoundingClientRect()
      const charW = rect.width / seg.text.length
      if (paraRect.right - prevRect.right >= charW * 0.85)
        nextProtected.push(seg.id)
    }

    setSplitIds(nextSplit)
    setProtectedIds(nextProtected)
  }

  useEffect(() => {
    const stage = stageRef.current
    const para = paraRef.current
    if (!stage || !para)
      return

    let disposed = false
    const syncLayout = () => {
      if (disposed)
        return
      const avail = Math.max(CJK_MIN_WIDTH, Math.floor(stage.clientWidth - CJK_EDGE_GUTTER))
      setMaxWidth(avail)
      if (customSizedRef.current)
        setWidth(prev => Math.min(avail, Math.max(CJK_MIN_WIDTH, prev)))
      else
        setWidth(Math.min(CJK_DEFAULT_WIDTH, avail))
      requestAnimationFrame(() => {
        if (!disposed)
          detectWords(mode)
      })
    }

    syncLayout()
    const timer = window.setTimeout(syncLayout, 100)
    const stageObs = new ResizeObserver(syncLayout)
    stageObs.observe(stage)
    const paraObs = new ResizeObserver(() => {
      if (!disposed)
        detectWords(mode)
    })
    paraObs.observe(para)
    document.fonts?.ready.then(syncLayout)
    return () => {
      disposed = true
      window.clearTimeout(timer)
      stageObs.disconnect()
      paraObs.disconnect()
    }
  }, [mode])

  useEffect(() => {
    const raf = requestAnimationFrame(() => detectWords(mode))
    return () => cancelAnimationFrame(raf)
  }, [mode, width])

  const onEdgeDown = (edge: 'left' | 'right', e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0)
      return
    e.preventDefault()
    e.currentTarget.setPointerCapture(e.pointerId)
    dragRef.current = { id: e.pointerId, edge, startX: e.clientX, startWidth: width }
    setDraggingEdge(edge)
  }

  const onEdgeMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current || dragRef.current.id !== e.pointerId)
      return
    const dx = e.clientX - dragRef.current.startX
    const delta = dragRef.current.edge === 'right' ? dx : -dx
    setCustomSized(true)
    setWidth(clamp(dragRef.current.startWidth + delta * 2))
  }

  const onEdgeEnd = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current || dragRef.current.id !== e.pointerId)
      return
    if (e.currentTarget.hasPointerCapture(e.pointerId))
      e.currentTarget.releasePointerCapture(e.pointerId)
    dragRef.current = null
    setDraggingEdge(null)
  }

  const onEdgeKeyDown = (edge: 'left' | 'right', e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 24 : 10
    const dir = edge === 'right' ? 1 : -1
    let next: number | null = null
    if (e.key === 'ArrowRight')
      next = width + step * dir
    else if (e.key === 'ArrowLeft')
      next = width - step * dir
    else if (e.key === 'Home')
      next = CJK_MIN_WIDTH
    else if (e.key === 'End')
      next = maxWidth

    if (next === null)
      return
    e.preventDefault()
    setCustomSized(true)
    setWidth(clamp(next))
  }

  return (
    <FigureRoot
      ariaLabel="中文排版在不同宽度下的自然断行与词语保护对照"
      caption="拖动卡片左右边缘调整宽度，对比自然换行与保护词语下的断行效果。"
    >
      <FigureBar className="flex-wrap">
        <SegmentedControl
          ariaLabel="切换换行方式"
          value={mode}
          onChange={setMode}
          options={[
            { value: 'natural', label: '自然换行' },
            { value: 'protected', label: '保护词语' },
          ]}
        />
        <button
          type="button"
          className={ACTION_BTN_BASE}
          disabled={!customSized || width === defaultW}
          onClick={() => {
            setCustomSized(false)
            setWidth(defaultW)
          }}
        >
          重置
        </button>
      </FigureBar>

      <div className="px-2.5 pb-3.5 @[480px]:px-4 @[480px]:pb-4">
        <div ref={stageRef} className="flex min-h-[192px] items-center justify-center py-3 @[480px]:min-h-[214px]">
          <div
            className={`relative max-w-full ${draggingEdge ? 'select-none' : 'transition-[width] duration-200 ease-out'}`}
            style={{ width: `${width}px` }}
          >
            {/* Left edge handle */}
            <div
              role="slider"
              tabIndex={0}
              aria-orientation="horizontal"
              aria-label="拖动左侧边缘调整卡片宽度"
              aria-valuemin={CJK_MIN_WIDTH}
              aria-valuemax={maxWidth}
              aria-valuenow={width}
              aria-valuetext={`${width}px`}
              className="group absolute inset-y-0 left-[-25px] z-2 flex w-[34px] cursor-ew-resize touch-pan-y items-center justify-center outline-none"
              onPointerDown={e => onEdgeDown('left', e)}
              onPointerMove={onEdgeMove}
              onPointerUp={onEdgeEnd}
              onPointerCancel={onEdgeEnd}
              onKeyDown={e => onEdgeKeyDown('left', e)}
            >
              <span
                aria-hidden="true"
                className={`w-1 rounded-full transition-all duration-150 group-focus-visible:ring-2 group-focus-visible:ring-action group-focus-visible:ring-offset-2 ${
                  draggingEdge === 'left'
                    ? 'h-12 scale-x-110 bg-action'
                    : 'h-8 bg-gray-8 group-hover:h-[42px] group-hover:bg-gray-11'
                }`}
              />
            </div>

            <FigureCard className="w-full px-4 py-4 @[480px]:px-6 @[480px]:py-5">
              <p
                ref={paraRef}
                lang="zh-Hans"
                className="m-0 break-all text-left text-[14px] font-normal leading-[1.82] text-gray-12 @[480px]:text-[16px]"
                style={{
                  fontFamily: FONT_STACKS.cjkSans,
                  fontKerning: 'none',
                  fontFeatureSettings: '"halt" 0, "palt" 0',
                  lineBreak: 'strict',
                }}
              >
                {CJK_SEGMENTS.map((seg, idx) => {
                  if (!seg.id)
                    return seg.text
                  const isSplit = splitIds.includes(seg.id)
                  const isProtected = mode === 'protected' && protectedIds.includes(seg.id)
                  return (
                    <span
                      key={seg.id || idx}
                      ref={(el) => {
                        if (seg.id) {
                          if (el)
                            spanMapRef.current.set(seg.id, el)
                          else
                            spanMapRef.current.delete(seg.id)
                        }
                      }}
                      className={`rounded-[3.5px] py-px transition-colors duration-200 ${
                        mode === 'protected' ? 'whitespace-nowrap' : ''
                      } ${
                        isSplit
                          ? 'bg-red-500/12 text-red-600 dark:text-red-400'
                          : isProtected
                            ? 'bg-action/14 text-action'
                            : ''
                      }`}
                    >
                      {seg.text}
                    </span>
                  )
                })}
              </p>
            </FigureCard>

            {/* Right edge handle */}
            <div
              role="slider"
              tabIndex={0}
              aria-orientation="horizontal"
              aria-label="拖动右侧边缘调整卡片宽度"
              aria-valuemin={CJK_MIN_WIDTH}
              aria-valuemax={maxWidth}
              aria-valuenow={width}
              aria-valuetext={`${width}px`}
              className="group absolute inset-y-0 right-[-25px] z-2 flex w-[34px] cursor-ew-resize touch-pan-y items-center justify-center outline-none"
              onPointerDown={e => onEdgeDown('right', e)}
              onPointerMove={onEdgeMove}
              onPointerUp={onEdgeEnd}
              onPointerCancel={onEdgeEnd}
              onKeyDown={e => onEdgeKeyDown('right', e)}
            >
              <span
                aria-hidden="true"
                className={`w-1 rounded-full transition-all duration-150 group-focus-visible:ring-2 group-focus-visible:ring-action group-focus-visible:ring-offset-2 ${
                  draggingEdge === 'right'
                    ? 'h-12 scale-x-110 bg-action'
                    : 'h-8 bg-gray-8 group-hover:h-[42px] group-hover:bg-gray-11'
                }`}
              />
            </div>
          </div>
        </div>
      </div>
    </FigureRoot>
  )
}

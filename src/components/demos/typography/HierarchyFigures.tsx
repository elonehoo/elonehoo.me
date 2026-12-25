import type { LinearLayer } from './store'
import { useEffect, useRef, useState } from 'react'
import { FONT_STACKS } from './fonts'
import { ACTION_BTN_BASE, FigureCanvas, FigureCard, FigureRoot, SegmentedControl } from './FigureShell'
import { LINEAR_LAYERS, linearHierarchyStore, useLinearHierarchyState } from './store'

/* ==================== Fig 01: Zoomed Out Pages ==================== */

const ZOOM_NOTES = [
  '1. Oliver Reichenstein，《网页设计 95% 是字体排版》，iA，2006。',
  '2. Matthew Butterick，《实用字体排印指南》行宽与间距。',
  '3. W3C CSS 行内与文本排版工作草案。',
]

export function ZoomedOutPagesFigure() {
  const sheetRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(0.32)

  useEffect(() => {
    const el = sheetRef.current
    if (!el)
      return

    const update = () => {
      if (el.clientWidth > 0)
        setScale(el.clientWidth / 440)
    }

    update()
    const observer = new ResizeObserver(update)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const scaleTransform = `scale(${scale.toFixed(5)})`

  return (
    <FigureRoot ariaLabel="三页纯黑文字的缩略版面，展示标题、密排段落、引用、列表与章节留白构成的页面结构">
      <FigureCanvas flush>
        <div className="overflow-hidden px-3 py-4 @[480px]:px-6 @[480px]:py-6">
          <div className="grid w-full grid-cols-3 gap-2 @[480px]:gap-3.5" aria-hidden="true">
            <div
              ref={sheetRef}
              className="relative aspect-[440/600] w-full overflow-hidden rounded-[7px] border border-gray-4 bg-white shadow-[0_1px_2px_rgb(0_0_0/0.05)] dark:border-gray-5 dark:bg-gray-3 dark:shadow-[0_1px_3px_rgb(0_0_0/0.35)]"
            >
              <div
                className="pointer-events-none absolute left-0 top-0 flex h-[600px] w-[440px] origin-top-left select-none flex-col px-[42px] pb-9 pt-10 text-gray-12/90"
                style={{ transform: scaleTransform }}
              >
                <p className="m-0 mb-3 text-[11px] font-medium leading-[1.3] tracking-[0.08em]">界面笔记 · 第一章</p>
                <p className="m-0 mb-[22px] text-[31px] font-bold leading-[1.24] tracking-[-0.02em]">字体排版与页面结构</p>
                <p className="m-0 mb-[30px] text-[15.5px] leading-[1.85]">
                  还没开始逐字阅读，字迹与空白的分布就已经标出了页面的结构。标题标出起点，段落与留白区分出不同章节。
                </p>
                <p className="m-0 mb-2.5 mt-[26px] text-[18px] font-bold leading-[1.35]">用距离区分归属</p>
                <p className="m-0 text-[13.5px] leading-[1.68]">
                  相关的内容排得近，无关的区块隔得远。如果整页的行高和段距完全一样，扫视时就很难判断标题属于哪一段、新的一节从哪里开始。
                </p>
                <p className="m-0 mt-[13px] text-[13.5px] leading-[1.68]">
                  收紧标题下方、放宽标题上方，不用分隔线也能看出归属关系。就算去掉字号和颜色的差别，单凭留白比例也能辨认层级。
                </p>
                <span className="mt-auto pt-3.5 text-center text-[11px] leading-none tabular-nums op-45">1</span>
              </div>
            </div>

            <div className="relative aspect-[440/600] w-full overflow-hidden rounded-[7px] border border-gray-4 bg-white shadow-[0_1px_2px_rgb(0_0_0/0.05)] dark:border-gray-5 dark:bg-gray-3 dark:shadow-[0_1px_3px_rgb(0_0_0/0.35)]">
              <div
                className="pointer-events-none absolute left-0 top-0 flex h-[600px] w-[440px] origin-top-left select-none flex-col px-[42px] pb-9 pt-10 text-gray-12/90"
                style={{ transform: scaleTransform }}
              >
                <p className="m-0 text-[13.5px] font-medium leading-[1.5]">
                  字内、字间和行间的空白决定了整段文字的视觉密度。行高窄、字重大的段落退远看会显得偏深；放宽行高或降低字重，整块文字就会明显变浅。
                </p>
                <p className="m-0 mb-[26px] mt-6 pl-[22px] text-[14.5px] leading-[1.9]">
                  一行文字属于哪一组，常取决于离上下两行有多远。缩进和留白就能在版面上分出停顿。
                </p>
                <p className="m-0 mb-2.5 mt-[26px] text-[18px] font-bold leading-[1.35]">行宽与阅读节奏</p>
                <p className="m-0 text-[13.5px] leading-[1.68]">
                  在书籍排版中，页面上编排文字与图片的主体区域称为版心，四周的留白称为页边距。网页上的版心更灵活，正文保持适中宽度，穿插其中的图表可以排得更宽。
                </p>
                <p className="m-0 mt-[13px] text-[13.5px] leading-[1.68]">
                  一行排得越宽，目光从行尾折回左端跨越的距离也越远，换行时更容易串行。栏宽增加时，行高通常需要跟着放宽。
                </p>
                <span className="mt-auto pt-3.5 text-center text-[11px] leading-none tabular-nums op-45">2</span>
              </div>
            </div>

            <div className="relative aspect-[440/600] w-full overflow-hidden rounded-[7px] border border-gray-4 bg-white shadow-[0_1px_2px_rgb(0_0_0/0.05)] dark:border-gray-5 dark:bg-gray-3 dark:shadow-[0_1px_3px_rgb(0_0_0/0.35)]">
              <div
                className="pointer-events-none absolute left-0 top-0 flex h-[600px] w-[440px] origin-top-left select-none flex-col px-[42px] pb-9 pt-10 text-gray-12/90"
                style={{ transform: scaleTransform }}
              >
                <p className="m-0 mb-2.5 text-[18px] font-bold leading-[1.35]">不同块面的视觉密度</p>
                <p className="m-0 text-[13.5px] leading-[1.68]">
                  整页都用纯黑文字，缩到看不清字形，不同区块仍有明显的深浅差别：
                </p>
                <ul className="m-0 mb-[22px] mt-3 flex list-disc flex-col gap-2 pl-5">
                  <li className="text-[13.5px] leading-[1.6]">大标题笔画粗，在页首最醒目</li>
                  <li className="text-[13.5px] leading-[1.6]">连续多行正文看起来是一块均匀的灰面</li>
                  <li className="text-[13.5px] leading-[1.6]">短小的列表项右侧留白多，整体偏轻</li>
                  <li className="text-[13.5px] leading-[1.6]">章节之间的大段留白隔出明确停顿</li>
                </ul>
                <p className="m-0 text-[13.5px] leading-[1.68]">
                  不加图片、色块和装饰线，比例、间距与明暗就已经决定了页面的结构和阅读节奏。
                </p>
                <div className="mt-7 flex flex-col gap-[5px] pt-3.5">
                  {ZOOM_NOTES.map(note => (
                    <p key={note} className="m-0 text-[10.5px] leading-[1.6]">{note}</p>
                  ))}
                </div>
                <span className="mt-auto pt-3.5 text-center text-[11px] leading-none tabular-nums op-45">3</span>
              </div>
            </div>
          </div>
        </div>
      </FigureCanvas>
    </FigureRoot>
  )
}

/* ==================== Fig 02: Linear Hierarchy ==================== */

const LAYER_LABELS: Record<LinearLayer, string> = {
  space: '间距',
  weight: '字重',
  color: '颜色',
  size: '字号',
}

function LayerIcon({ layer }: { layer: LinearLayer }) {
  if (layer === 'space') {
    return (
      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 2.75h10M3 13.25h10M8 5.25v5.5M6.25 7L8 5.25 9.75 7M6.25 9L8 10.75 9.75 9" />
      </svg>
    )
  }
  if (layer === 'weight') {
    return (
      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4.5 3.25h4a2.25 2.25 0 0 1 0 4.5h-4zM4.5 7.75h4.5a2.5 2.5 0 0 1 0 5H4.5z" />
      </svg>
    )
  }
  if (layer === 'color') {
    return (
      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M8 2.5a5.5 5.5 0 0 1 0 11z" fill="currentColor" />
      </svg>
    )
  }
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2.25 4.25h6.5M5.5 4.25v8.5M9.5 7.75h4.25M11.625 7.75v5" />
    </svg>
  )
}

export function LinearHierarchyFigure() {
  const state = useLinearHierarchyState()

  useEffect(() => {
    return () => linearHierarchyStore.reset()
  }, [])

  const isActive = (layer: LinearLayer) =>
    state.locked[layer] || state.previewAll || state.previewLayer === layer

  const spaceOn = isActive('space')
  const weightOn = isActive('weight')
  const colorOn = isActive('color')
  const sizeOn = isActive('size')
  const ann = state.annotation

  const toggleLayer = (layer: LinearLayer) => {
    linearHierarchyStore.setState(prev => ({
      locked: { ...prev.locked, [layer]: !prev.locked[layer] },
      previewLayer: prev.previewLayer === layer ? null : prev.previewLayer,
      previewAll: false,
      annotation: null,
    }))
  }

  const headingHit = ann === 'heading' || ann === 'size'
  const bodyHit = ann === 'body' || ann === 'size'
  const strongHit = ann === 'strong'
  const gapAboveHit = ann === 'gaps' || ann === 'gap-above'
  const gapBelowHit = ann === 'gaps' || ann === 'gap-below'

  return (
    <FigureRoot ariaLabel="Linear 文档排版样张，可分别开关或悬停预览间距、字重、颜色与字号">
      <FigureCanvas>
        <div className="flex min-h-[30px] flex-wrap items-center justify-center gap-1.5" role="group" aria-label="切换排版属性">
          {LINEAR_LAYERS.map((layer) => {
            const pressed = state.locked[layer]
            const previewing = !pressed && (state.previewAll || state.previewLayer === layer)
            return (
              <button
                key={layer}
                type="button"
                aria-pressed={pressed}
                className={`${ACTION_BTN_BASE} ${
                  pressed
                    ? '!border-gray-12 !bg-gray-12 !text-gray-1 dark:!border-gray-12 dark:!bg-gray-12 dark:!text-gray-1'
                    : previewing
                      ? '!border-action/50 !bg-action/12 !text-gray-12'
                      : ''
                }`}
                onClick={() => toggleLayer(layer)}
                onPointerEnter={(e) => {
                  if ((e.pointerType === 'mouse' || e.pointerType === 'pen') && !pressed)
                    linearHierarchyStore.setState(prev => ({ ...prev, previewLayer: layer }))
                }}
                onPointerLeave={() => {
                  if (state.previewLayer === layer)
                    linearHierarchyStore.setState(prev => ({ ...prev, previewLayer: null }))
                }}
              >
                <LayerIcon layer={layer} />
                <span>{LAYER_LABELS[layer]}</span>
              </button>
            )
          })}
        </div>

        <FigureCard className="overflow-hidden px-[18px] pb-[22px] pt-5 @[480px]:min-h-[390px] @[480px]:px-7 @[480px]:py-[26px]">
          <div
            lang="zh-Hans"
            className="mx-auto max-w-[480px] select-text text-gray-11"
            style={{ fontFamily: FONT_STACKS.cjkSans }}
          >
            <div
              className={`transition-all duration-250 ease-out ${
                sizeOn ? 'text-[24px] leading-[32px] tracking-[-0.02em]' : 'text-[15px] leading-[24px]'
              } ${weightOn ? 'font-semibold' : 'font-[450]'} ${colorOn ? 'text-gray-12' : 'text-gray-11'}`}
            >
              迭代周期
            </div>

            <p
              className={`m-0 text-[15px] font-[450] leading-[24px] transition-all duration-250 ease-out ${
                spaceOn ? 'mt-3' : 'mt-2'
              }`}
            >
              新提交的问题会先进入
              {' '}
              <span
                className={`border-b transition-colors duration-150 ${
                  colorOn ? 'border-action/45 text-action' : 'border-transparent text-inherit'
                }`}
              >
                分拣区
              </span>
              ，周期结束时，尚未完成的工作会自动顺延到下一周期。
            </p>

            <div
              className={`transition-all duration-250 ease-out ${
                spaceOn ? 'mt-[26px]' : 'mt-2'
              } ${
                sizeOn ? 'text-[18px] leading-[26px] tracking-[-0.015em]' : 'text-[15px] leading-[24px]'
              } ${weightOn ? 'font-semibold' : 'font-[450]'} ${colorOn ? 'text-gray-12' : 'text-gray-11'}`}
            >
              范围与节奏
            </div>

            <p className="m-0 mt-2 text-[15px] font-[450] leading-[24px]">
              每个任务尽量拆小到能在单个周期内交付；尚未排期的想法先留在待办池里。
            </p>

            <div
              className={`relative text-[15px] transition-all duration-250 ease-out ${
                spaceOn ? 'mt-[22px]' : 'mt-2'
              } ${sizeOn ? 'leading-[22px]' : 'leading-[24px]'} ${
                weightOn ? 'font-semibold' : 'font-[450]'
              } ${colorOn ? 'text-gray-12' : 'text-gray-11'}`}
            >
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute bottom-full left-0 right-0 flex h-[22px] items-center justify-end rounded-[2px] bg-action/12 pr-1.5 transition-opacity duration-150 ${
                  gapAboveHit ? 'op-100' : 'op-0'
                }`}
              >
                <span
                  className="inline-flex h-4 items-center rounded-[3px] bg-gray-3 px-1.5 text-[10px] font-medium text-action dark:bg-gray-4"
                  style={{ fontFamily: FONT_STACKS.mono }}
                >
                  22px
                </span>
              </span>

              <span className="inline-flex flex-wrap items-center gap-2">
                <span
                  className={`rounded-[3px] transition-colors duration-150 ${
                    headingHit ? 'bg-action/14 px-1 -mx-1' : ''
                  }`}
                >
                  交接清单
                </span>
                {headingHit && (
                  <span
                    aria-hidden="true"
                    className="inline-flex h-[18px] items-center gap-1.5 rounded bg-gray-3 px-1.5 text-[10.5px] font-medium leading-none tabular-nums text-gray-10 dark:bg-gray-4 dark:text-gray-11"
                    style={{ fontFamily: FONT_STACKS.mono }}
                  >
                    {ann !== 'size' && <span className="text-gray-12">H4</span>}
                    <span>15px</span>
                    {ann !== 'size' && <span>600</span>}
                  </span>
                )}
              </span>

              <span
                aria-hidden="true"
                className={`pointer-events-none absolute left-0 right-0 top-full flex h-1.5 items-center justify-end rounded-[2px] bg-action/12 pr-1.5 transition-opacity duration-150 ${
                  gapBelowHit ? 'op-100' : 'op-0'
                }`}
              >
                <span
                  className="inline-flex h-4 items-center rounded-[3px] bg-gray-3 px-1.5 text-[10px] font-medium text-action dark:bg-gray-4"
                  style={{ fontFamily: FONT_STACKS.mono }}
                >
                  6px
                </span>
              </span>
            </div>

            <p
              className={`m-0 text-[15px] font-[450] leading-[24px] transition-all duration-250 ease-out ${
                spaceOn ? 'mt-1.5' : 'mt-2'
              }`}
            >
              <span
                className={`rounded-[3px] transition-colors duration-150 ${
                  bodyHit ? 'bg-action/14 px-0.5 -mx-0.5' : ''
                }`}
              >
                周期收尾之前，需要
                <strong
                  className={`rounded-[3px] transition-colors duration-150 ${
                    weightOn ? 'font-semibold' : 'font-[450]'
                  } ${colorOn ? 'text-gray-12' : 'text-inherit'} ${
                    strongHit ? 'bg-action/16 px-0.5 -mx-0.5' : ''
                  }`}
                >
                  确认三件事
                </strong>
                ：
              </span>
              {(bodyHit || strongHit) && (
                <span
                  aria-hidden="true"
                  className="ml-2 inline-flex h-[18px] items-center gap-1.5 rounded bg-gray-3 px-1.5 align-middle text-[10.5px] font-medium leading-none tabular-nums text-gray-10 dark:bg-gray-4 dark:text-gray-11"
                  style={{ fontFamily: FONT_STACKS.mono }}
                >
                  {strongHit
                    ? <span>600</span>
                    : (
                        <>
                          {ann !== 'size' && <span className="text-gray-12">正文</span>}
                          <span>15px</span>
                          {ann !== 'size' && <span>450</span>}
                        </>
                      )}
                </span>
              )}
            </p>

            <ul
              className={`m-0 flex list-none flex-col p-0 pr-[18px] transition-all duration-250 ease-out ${
                spaceOn ? 'mt-1 translate-x-[18px] gap-1' : 'mt-2 translate-x-0 gap-2'
              }`}
            >
              {[
                '把未完成的任务移入下一个周期',
                '分配分拣区里剩余的待处理事项',
                '在项目概览里发布一条简短进度更新',
              ].map(item => (
                <li key={item} className="relative text-[15px] font-[450] leading-[24px]">
                  <span
                    aria-hidden="true"
                    className={`absolute left-[-14px] top-[10px] h-1 w-1 rounded-full bg-gray-8 transition-opacity duration-150 ${
                      spaceOn ? 'op-100' : 'op-0'
                    }`}
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </FigureCard>
      </FigureCanvas>
    </FigureRoot>
  )
}

/* ==================== Fig 03: Settings Proximity ==================== */

const SETTINGS_ITEMS = [
  {
    title: '自动保存草稿',
    description: '将未发布的改动暂存在本地，刷新页面后自动恢复。',
    checked: true,
  },
  {
    title: '桌面通知',
    description: '文档收到新评论或提及你时，在系统通知中心提醒。',
    checked: true,
  },
  {
    title: '紧凑侧边栏',
    description: '收起辅助标签，在窄屏上留出更多正文区域。',
    checked: false,
  },
] as const

export function SettingsProximityFigure() {
  const [mode, setMode] = useState<'grouped' | 'uniform'>('grouped')
  const [hoveringControls, setHoveringControls] = useState(false)
  const [focusedControls, setFocusedControls] = useState(false)
  const [flashGuides, setFlashGuides] = useState(false)
  const timerRef = useRef<number | undefined>(undefined)

  useEffect(() => {
    return () => {
      if (timerRef.current !== undefined)
        window.clearTimeout(timerRef.current)
    }
  }, [])

  const showGuides = hoveringControls || focusedControls || flashGuides
  const isUniform = mode === 'uniform'
  const withinLabel = isUniform ? '12px' : '4px'
  const betweenLabel = isUniform ? '12px' : '24px'

  const handleModeChange = (next: 'grouped' | 'uniform') => {
    setMode(next)
    if (!hoveringControls) {
      setFlashGuides(true)
      if (timerRef.current !== undefined)
        window.clearTimeout(timerRef.current)
      timerRef.current = window.setTimeout(() => {
        setFlashGuides(false)
        timerRef.current = undefined
      }, 1400)
    }
  }

  return (
    <FigureRoot ariaLabel="对比无分隔线的设置面板在分组间距（项内 4px、项间 24px）与等距（全部 12px）下的归属清晰度">
      <FigureCanvas>
        <div
          className="flex min-h-[30px] items-center justify-center"
          onPointerEnter={(e) => {
            if (e.pointerType === 'mouse' || e.pointerType === 'pen')
              setHoveringControls(true)
          }}
          onPointerLeave={() => setHoveringControls(false)}
          onFocus={() => setFocusedControls(true)}
          onBlur={() => setFocusedControls(false)}
        >
          <SegmentedControl
            ariaLabel="设置面板间距模式"
            value={mode}
            onChange={handleModeChange}
            options={[
              { value: 'grouped', label: '分组间距' },
              { value: 'uniform', label: '等距' },
            ]}
          />
        </div>

        <FigureCard className="px-[18px] py-5 @[460px]:px-7 @[460px]:py-6">
          <div className="mx-auto flex max-w-[460px] flex-col">
            {SETTINGS_ITEMS.map((item, idx) => (
              <div
                key={item.title}
                className={`relative flex flex-col transition-[margin-top] duration-250 ease-out ${
                  idx > 0 ? (isUniform ? 'mt-3' : 'mt-6') : ''
                }`}
              >
                {idx > 0 && (
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute bottom-full left-0 right-11 flex items-center justify-end rounded-[2px] border-y border-dashed border-action/50 bg-action/12 pr-1.5 transition-all duration-200 ${
                      isUniform ? 'h-3' : 'h-6'
                    } ${showGuides ? 'op-100' : 'op-0'}`}
                  >
                    <span
                      className="text-[9.5px] font-medium leading-none tabular-nums text-action"
                      style={{ fontFamily: FONT_STACKS.mono }}
                    >
                      {betweenLabel}
                    </span>
                  </span>
                )}
                <div className="flex items-center justify-between gap-3.5">
                  <p className="m-0 text-[14px] font-medium leading-5 text-gray-12">{item.title}</p>
                  <span
                    aria-hidden="true"
                    className={`inline-flex h-[18px] w-[30px] shrink-0 items-center rounded-full p-0.5 ${
                      item.checked ? 'bg-gray-12' : 'bg-gray-6'
                    }`}
                  >
                    <span
                      className={`block h-3.5 w-3.5 rounded-full bg-white shadow-sm dark:bg-gray-2 ${
                        item.checked ? 'translate-x-3' : 'translate-x-0'
                      }`}
                    />
                  </span>
                </div>
                <p
                  className={`relative m-0 pr-11 text-[13px] leading-[19px] text-gray-9 transition-[margin-top] duration-250 ease-out dark:text-gray-11/80 ${
                    isUniform ? 'mt-3' : 'mt-1'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute bottom-full left-0 right-11 flex items-center justify-end rounded-[2px] border-y border-dashed pr-1.5 transition-all duration-200 ${
                      isUniform
                        ? 'h-3 border-action/50 bg-action/12'
                        : 'h-1 border-transparent bg-gray-5'
                    } ${showGuides ? 'op-100' : 'op-0'}`}
                  >
                    <span
                      className={`rounded-[2px] text-[9.5px] font-medium leading-none tabular-nums ${
                        isUniform
                          ? 'bg-transparent px-0 text-action'
                          : 'bg-white px-0.5 text-gray-10 dark:bg-gray-3 dark:text-gray-11'
                      }`}
                      style={{ fontFamily: FONT_STACKS.mono }}
                    >
                      {withinLabel}
                    </span>
                  </span>
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </FigureCard>
      </FigureCanvas>
    </FigureRoot>
  )
}

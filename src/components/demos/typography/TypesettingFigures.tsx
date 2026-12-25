import { useEffect, useMemo, useRef, useState } from 'react'
import { FONT_STACKS } from './fonts'
import {
  FigureCanvas,
  FigureCard,
  FigureRoot,
  RESIZE_ROW_CLASS,
  RESIZE_ROW_LABEL_CLASS,
  ResizableColumnStage,
} from './FigureShell'

/* ==================== Fig 10: Rag ==================== */

export function RagFigure() {
  const [moved, setMoved] = useState(false)

  return (
    <FigureRoot
      ariaLabel="行尾的起伏"
      caption={(
        <button
          type="button"
          aria-pressed={moved}
          onClick={() => setMoved(m => !m)}
          className="cursor-pointer rounded bg-transparent px-1.5 py-0.5 text-inherit transition-colors hover:text-gray-12"
        >
          点按卡片，比较
          {' '}
          <em className="italic text-gray-11">your</em>
          {' '}
          换行前后的留白。
        </button>
      )}
    >
      <FigureCanvas>
        <FigureCard
          className="grid min-h-[158px] cursor-pointer content-center justify-items-center px-3.5 py-7"
          role="button"
          tabIndex={0}
          aria-pressed={moved}
          aria-label="让 your 和 device 排在同一行"
          onClick={() => setMoved(m => !m)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              setMoved(m => !m)
            }
          }}
        >
          <p
            lang="en"
            className="relative m-0 w-max min-w-[15.125em] max-w-full select-none overflow-clip whitespace-nowrap border-r border-gray-5 text-[min(16px,4.6cqi)] font-normal leading-[1.75] text-gray-12 dark:border-gray-6"
            style={{ fontFamily: FONT_STACKS.georgia }}
          >
            Keep a copy of this folder on
            {moved
              ? (
                  <>
                    <span aria-hidden="true" className="relative inline-block align-middle">
                      <span className="absolute left-[0.25em] top-[-0.48em] h-[0.96em] w-[16em] [background-image:repeating-linear-gradient(-45deg,var(--gray-6)_0_1px,transparent_1px_4px)]" />
                    </span>
                    <br />
                  </>
                )
              : ' '}
            <span className="rounded-[2px] bg-action/14 px-0.5 text-action">your</span>
            {moved ? ' ' : <br />}
            device. Changes will sync
            <span aria-hidden="true" className="relative inline-block align-middle">
              <span className="absolute left-[0.25em] top-[-0.48em] h-[0.96em] w-[16em] [background-image:repeating-linear-gradient(-45deg,var(--gray-6)_0_1px,transparent_1px_4px)]" />
            </span>
            <br />
            automatically when you go online.
          </p>
        </FigureCard>
      </FigureCanvas>
    </FigureRoot>
  )
}

/* ==================== Fig 11: Justification (Knuth-Plass DP) ==================== */

const JUST_COPY = 'Keep a copy of this folder on your device. Changes will sync automatically when you go online.'

interface WordMetric {
  text: string
  width: number
  charCount: number
}

interface MeasuredParagraph {
  words: WordMetric[]
  spaceWidth: number
}

interface JustifiedLine {
  text: string
  wordSpacing: number
  letterSpacing: number
  isLast: boolean
}

function measureWords(text: string, measure: (s: string) => number): MeasuredParagraph {
  const tokens = text.trim().split(/\s+/).filter(Boolean)
  const spaceWidth = Math.max(2, measure(' '))
  return {
    words: tokens.map(word => ({
      text: word,
      width: Math.max(1, measure(word)),
      charCount: word.length,
    })),
    spaceWidth,
  }
}

function solveKnuthPlass(measured: MeasuredParagraph, maxWidth: number): JustifiedLine[] {
  const { words, spaceWidth } = measured
  const n = words.length
  if (n === 0 || maxWidth <= 0)
    return []

  const prefixW = new Float64Array(n + 1)
  const prefixChars = new Int32Array(n + 1)
  for (let i = 0; i < n; i++) {
    prefixW[i + 1] = (prefixW[i] ?? 0) + (words[i]?.width ?? 0)
    prefixChars[i + 1] = (prefixChars[i] ?? 0) + (words[i]?.charCount ?? 0)
  }

  const stretch = spaceWidth * 0.5
  const shrink = spaceWidth * 0.333
  const dp = new Float64Array(n + 1)
  const prev = new Int32Array(n + 1)
  const fitness = new Int8Array(n + 1)

  const fitClass = (ratio: number) => (ratio < -0.5 ? 0 : ratio <= 0.5 ? 1 : ratio <= 1 ? 2 : 3)

  const evalLine = (i: number, j: number, maxRatio: number) => {
    const gaps = j - i - 1
    const natural = (prefixW[j] ?? 0) - (prefixW[i] ?? 0) + gaps * spaceWidth
    const isLast = j === n
    const diff = maxWidth - natural

    if (diff < -(gaps * shrink) && j > i + 1)
      return { demerits: 0, fit: 1, overflow: true }
    if (isLast) {
      if (diff < 0 && j > i + 1)
        return { demerits: 0, fit: 1, overflow: true }
      return { demerits: 1 + (gaps === 0 && natural < maxWidth * 0.35 ? 1e5 : 0), fit: 1, overflow: false }
    }

    let ratio = 0
    if (gaps === 0) {
      ratio = diff <= 0 ? 0 : diff / Math.max(stretch, 1)
      if (ratio > maxRatio && natural < maxWidth)
        return null
    }
    else {
      ratio = diff >= 0 ? diff / (gaps * stretch) : diff / (gaps * shrink)
    }

    if (ratio < -1 || ratio > maxRatio)
      return null

    const badness = Math.min(1e4, 100 * Math.abs(ratio) ** 3)
    const fit = fitClass(ratio)
    const prevFit = fitness[i] ?? 1
    const fitnessPenalty = i > 0 && Math.abs(fit - prevFit) > 1 ? 3000 : 0
    return { demerits: (1 + badness) ** 2 + fitnessPenalty, fit, overflow: false }
  }

  const runDp = (maxRatio: number) => {
    dp.fill(Number.POSITIVE_INFINITY)
    prev.fill(-1)
    fitness.fill(1)
    dp[0] = 0
    for (let i = 0; i < n; i++) {
      const base = dp[i] ?? Number.POSITIVE_INFINITY
      if (!Number.isFinite(base))
        continue
      for (let j = i + 1; j <= n; j++) {
        const res = evalLine(i, j, maxRatio)
        if (!res)
          continue
        if (res.overflow)
          break
        const cost = base + res.demerits
        if (cost < (dp[j] ?? Number.POSITIVE_INFINITY)) {
          dp[j] = cost
          prev[j] = i
          fitness[j] = res.fit
        }
      }
    }
    return Number.isFinite(dp[n] ?? Number.POSITIVE_INFINITY) && (prev[n] ?? -1) !== -1
  }

  if (!runDp(2) && !runDp(5) && !runDp(20)) {
    const greedy: JustifiedLine[] = []
    let i = 0
    while (i < n) {
      let j = i + 1
      let w = words[i]?.width ?? 0
      while (j < n && w + spaceWidth + (words[j]?.width ?? 0) <= maxWidth) {
        w += spaceWidth + (words[j]?.width ?? 0)
        j++
      }
      const isLast = j === n
      const gaps = j - i - 1
      const extra = Math.max(0, maxWidth - w)
      greedy.push({
        text: words.slice(i, j).map(item => item.text).join(' '),
        wordSpacing: !isLast && gaps > 0 ? extra / gaps : 0,
        letterSpacing: 0,
        isLast,
      })
      i = j
    }
    return greedy
  }

  const breaks: number[] = []
  let cursor = n
  while (cursor > 0) {
    const p = prev[cursor] ?? -1
    if (p < 0 || p >= cursor)
      break
    breaks.push(cursor)
    cursor = p
  }
  breaks.reverse()

  const lines: JustifiedLine[] = []
  let start = 0
  for (let idx = 0; idx < breaks.length; idx++) {
    const end = breaks[idx] ?? n
    const isLast = idx === breaks.length - 1
    const gaps = end - start - 1
    const natural = (prefixW[end] ?? 0) - (prefixW[start] ?? 0) + gaps * spaceWidth
    const charSlots = Math.max(1, (prefixChars[end] ?? 0) - (prefixChars[start] ?? 0) + gaps - 1)
    const extra = maxWidth - natural
    let wordSpacing = 0
    let letterSpacing = 0

    if (!isLast && gaps > 0) {
      const softLimit = spaceWidth * 0.75
      const perGap = extra / gaps
      if (perGap > softLimit) {
        wordSpacing = softLimit
        const rem = extra - wordSpacing * gaps
        letterSpacing = Math.min(0.45, rem / charSlots)
        const leftover = extra - wordSpacing * gaps - letterSpacing * charSlots
        if (leftover > 0)
          wordSpacing += leftover / gaps
      }
      else {
        wordSpacing = Math.max(-shrink, perGap)
      }
    }

    lines.push({
      text: words.slice(start, end).map(item => item.text).join(' '),
      wordSpacing: Math.round(wordSpacing * 100) / 100,
      letterSpacing: Math.round(letterSpacing * 1000) / 1000,
      isLast,
    })
    start = end
  }

  return lines
}

function JustificationRows({
  width,
  measured,
  sampleRef,
}: {
  width: number
  measured: MeasuredParagraph | null
  sampleRef: React.RefObject<HTMLParagraphElement | null>
}) {
  const kpLines = useMemo(
    () => (measured ? solveKnuthPlass(measured, width) : []),
    [measured, width],
  )

  return (
    <>
      <div className={RESIZE_ROW_CLASS}>
        <span className={RESIZE_ROW_LABEL_CLASS}>左对齐</span>
        <p
          ref={sampleRef}
          lang="en"
          className="m-0 min-h-[4.5lh] text-left text-[15px] font-normal leading-[1.48] text-gray-12"
          style={{ fontFamily: FONT_STACKS.georgia }}
        >
          {JUST_COPY}
        </p>
      </div>
      <div className={RESIZE_ROW_CLASS}>
        <span className={RESIZE_ROW_LABEL_CLASS}>
          <span>两端对齐</span>
          <span className="text-[11px] font-normal text-gray-9 dark:text-gray-11/75">逐行断开</span>
        </span>
        <p
          lang="en"
          className="m-0 min-h-[4.5lh] text-justify text-[15px] font-normal leading-[1.48] text-gray-12"
          style={{ fontFamily: FONT_STACKS.georgia }}
        >
          {JUST_COPY}
        </p>
      </div>
      <div className={RESIZE_ROW_CLASS}>
        <span className={RESIZE_ROW_LABEL_CLASS}>
          <span>两端对齐</span>
          <span className="text-[11px] font-normal text-gray-9 dark:text-gray-11/75">整段断行</span>
        </span>
        <p
          lang="en"
          className="m-0 min-h-[4.5lh] text-justify text-[15px] font-normal leading-[1.48] text-gray-12"
          style={{ fontFamily: FONT_STACKS.georgia }}
        >
          {kpLines.length > 0
            ? kpLines.map((line, idx) => (
                <span
                  key={`${idx}-${line.text}`}
                  className="block whitespace-nowrap"
                  style={{
                    wordSpacing: `${line.wordSpacing}px`,
                    letterSpacing: `${line.letterSpacing}px`,
                  }}
                >
                  {line.text}
                </span>
              ))
            : JUST_COPY}
        </p>
      </div>
    </>
  )
}

export function JustificationFigure() {
  const sampleRef = useRef<HTMLParagraphElement>(null)
  const [measured, setMeasured] = useState<MeasuredParagraph | null>(null)

  useEffect(() => {
    const el = sampleRef.current
    const ctx = document.createElement('canvas').getContext('2d')
    if (!el || !ctx)
      return

    const measure = () => {
      const cs = getComputedStyle(el)
      ctx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`
      setMeasured(measureWords(JUST_COPY, text => ctx.measureText(text).width))
    }

    measure()
    document.fonts?.ready.then(measure)
  }, [])

  return (
    <FigureRoot
      ariaLabel="两端对齐与词距"
      caption="调整行宽，比较两种两端对齐方式下词与词之间的空隙。"
    >
      <ResizableColumnStage initialWidth={232}>
        {width => <JustificationRows width={width} measured={measured} sampleRef={sampleRef} />}
      </ResizableColumnStage>
    </FigureRoot>
  )
}

/* ==================== Fig 12: Nonbreaking Space ==================== */

export function NonbreakingSpaceFigure() {
  return (
    <FigureRoot ariaLabel="行宽为 166px 时的换行效果">
      <FigureCanvas>
        <FigureCard className="grid grid-cols-[1fr_1px_1fr] items-start gap-3 px-3.5 py-5 @[460px]:min-h-[164px] @[460px]:content-center @[460px]:gap-[18px] @[460px]:px-5 @[460px]:py-6">
          <div className="@container grid justify-items-center gap-3">
            <div className="flex flex-wrap items-center justify-center gap-1.5 text-[11.5px] text-gray-9 dark:text-gray-11/80">
              <span>手动换行</span>
              <code
                className="rounded bg-gray-3 px-1.5 py-0.5 text-[11px] text-gray-12 dark:bg-gray-4"
                style={{ fontFamily: FONT_STACKS.mono }}
              >
                &lt;br&gt;
              </code>
            </div>
            <p
              lang="zh-Hans"
              className="m-0 w-[min(166px,100cqi)] text-[min(15px,calc(100cqi*15/166))] leading-[1.68] text-gray-12"
              style={{ fontFamily: FONT_STACKS.cjkSans }}
            >
              请把这份备份文件存到你的
              <br />
              <span className="rounded-[2px] bg-action/14 px-0.5 text-action">128 GB</span>
              {' '}
              硬盘里。
            </p>
          </div>
          <div aria-hidden="true" className="self-stretch bg-gray-5" />
          <div className="@container grid justify-items-center gap-3">
            <div className="flex flex-wrap items-center justify-center gap-1.5 text-[11.5px] text-gray-9 dark:text-gray-11/80">
              <span>不换行空格</span>
              <code
                className="rounded bg-gray-3 px-1.5 py-0.5 text-[11px] text-gray-12 dark:bg-gray-4"
                style={{ fontFamily: FONT_STACKS.mono }}
              >
                &amp;nbsp;
              </code>
            </div>
            <p
              lang="zh-Hans"
              className="m-0 w-[min(166px,100cqi)] text-[min(15px,calc(100cqi*15/166))] leading-[1.68] text-gray-12"
              style={{ fontFamily: FONT_STACKS.cjkSans }}
            >
              请把这份备份文件存到你的
              {' '}
              <span className="rounded-[2px] bg-action/14 px-0.5 text-action">{'128\u00A0GB'}</span>
              {' '}
              硬盘里。
            </p>
          </div>
        </FigureCard>
      </FigureCanvas>
    </FigureRoot>
  )
}

/* ==================== Fig 13: Last Word ==================== */

const LAST_WORD_CASES = [
  { kind: 'heading' as const, label: '标题', lead: '把你最珍视的回忆留在', phrase: '同一个地方', modes: ['wrap', 'balance'] as const },
  { kind: 'body' as const, label: '正文', lead: '平时读文章你很少留意每一行在哪里断开，直到最后一行只剩下', phrase: '孤零零的两个字。', modes: ['wrap', 'pretty'] as const },
]

export function LastWordFigure() {
  return (
    <FigureRoot
      ariaLabel="标题与正文的末行"
      caption={(
        <>
          拖动边缘改变行宽，留意
          {' '}
          <em className="italic text-gray-11">同一个地方</em>
          {' '}
          和
          {' '}
          <em className="italic text-gray-11">孤零零的两个字</em>
          {' '}
          前面多了哪些字。
        </>
      )}
    >
      <ResizableColumnStage initialWidth={252}>
        {() => (
          <>
            {LAST_WORD_CASES.flatMap(group =>
              group.modes.map(mode => (
                <div key={`${group.kind}-${mode}`} className={RESIZE_ROW_CLASS}>
                  <span className={RESIZE_ROW_LABEL_CLASS}>
                    <span>{group.label}</span>
                    <span
                      className="text-[11px] font-normal text-gray-9 dark:text-gray-11/75"
                      style={{ fontFamily: FONT_STACKS.mono }}
                    >
                      {mode}
                    </span>
                  </span>
                  <p
                    lang="zh-Hans"
                    className={`m-0 text-gray-12 ${
                      group.kind === 'heading'
                        ? 'min-h-[2.8lh] text-[21px] font-semibold leading-[1.32]'
                        : 'min-h-[3.8lh] text-[14px] leading-[1.6]'
                    } ${mode === 'balance' ? 'text-balance' : mode === 'pretty' ? 'text-pretty' : 'text-wrap'}`}
                    style={{ fontFamily: FONT_STACKS.cjkSans }}
                  >
                    {group.lead}
                    <span className="rounded-[2px] bg-action/14 px-0.5 text-action">{group.phrase}</span>
                  </p>
                </div>
              )),
            )}
          </>
        )}
      </ResizableColumnStage>
    </FigureRoot>
  )
}

/* ==================== Fig 14: Tagline ==================== */

export function TaglineFigure() {
  return (
    <FigureRoot ariaLabel="同一则宣传语的两种断句">
      <div className="grid grid-cols-2 gap-2.5 p-3 @[480px]:gap-3 @[480px]:p-4">
        <FigureCard className="@container flex flex-col items-center justify-between gap-2 px-3 pb-[18px] pt-4">
          <span className="text-[11.5px] text-gray-9 dark:text-gray-11/80">两行等长</span>
          <p
            lang="zh-Hans"
            className="m-0 max-w-[9em] pb-1.5 pt-2.5 text-center text-[clamp(16px,8.5cqi,20px)] font-semibold leading-[1.35] text-balance text-gray-12"
            style={{ fontFamily: FONT_STACKS.cjkSans }}
          >
            本地测试已经全部通过，直接发吧。
          </p>
        </FigureCard>
        <FigureCard className="@container flex flex-col items-center justify-between gap-2 px-3 pb-[18px] pt-4">
          <span className="text-[11.5px] text-gray-9 dark:text-gray-11/80">一句一行</span>
          <p
            lang="zh-Hans"
            className="m-0 w-full pb-1.5 pt-2.5 text-center text-[clamp(16px,8.5cqi,20px)] font-semibold leading-[1.35] text-gray-12"
            style={{ fontFamily: FONT_STACKS.cjkSans }}
          >
            本地测试已经全部通过。
            <br />
            直接发吧。
          </p>
        </FigureCard>
      </div>
    </FigureRoot>
  )
}

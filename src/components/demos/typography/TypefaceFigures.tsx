import { useState } from 'react'
import { FONT_STACKS } from './fonts'
import { FigureCanvas, FigureCard, FigureRoot, SegmentedControl } from './FigureShell'

/* ==================== Fig 15: Typeface Pairings ==================== */

const PAIRINGS = [
  {
    id: 'noto-serif-sans',
    kind: 'prose' as const,
    heading: { name: '思源宋体', href: 'https://fonts.google.com/noto/specimen/Noto+Serif+SC', font: FONT_STACKS.cjkSerif, weight: 600 },
    body: { name: '思源黑体', href: 'https://fonts.google.com/noto/specimen/Noto+Sans+SC', font: FONT_STACKS.cjkSans },
  },
  {
    id: 'lxgw-wenkai-sans',
    kind: 'prose' as const,
    heading: { name: '霞鹜文楷', href: 'https://github.com/lxgw/LxgwWenKai', font: FONT_STACKS.cjkKai, weight: 400 },
    body: { name: '思源黑体', href: 'https://fonts.google.com/noto/specimen/Noto+Sans+SC', font: FONT_STACKS.cjkSans },
  },
  {
    id: 'zcool-xiaowei-sans',
    kind: 'prose' as const,
    heading: { name: '站酷小薇体', href: 'https://fonts.google.com/specimen/ZCOOL+XiaoWei', font: FONT_STACKS.cjkXiaoWei, weight: 400 },
    body: { name: '思源黑体', href: 'https://fonts.google.com/noto/specimen/Noto+Sans+SC', font: FONT_STACKS.cjkSans },
  },
  {
    id: 'noto-sans-mono',
    kind: 'code' as const,
    heading: { name: '思源黑体', href: 'https://fonts.google.com/noto/specimen/Noto+Sans+SC', font: FONT_STACKS.cjkSans, weight: 500 },
    body: { name: 'IBM Plex Mono', href: 'https://fonts.google.com/specimen/IBM+Plex+Mono', font: FONT_STACKS.mono },
  },
] as const

const CODE_SAMPLE = [
  'font-family: "IBM Plex Mono";',
  'font-size: 14px;',
  'line-height: 1.5;',
]

export function TypefacePairingsFigure() {
  return (
    <FigureRoot ariaLabel="四组免费开源中文字体的正文与界面代码搭配样张">
      <div className="grid grid-cols-1 gap-2.5 p-3 @[440px]:grid-cols-2 @[440px]:p-3.5">
        {PAIRINGS.map(pair => (
          <FigureCard key={pair.id} className="flex min-w-0 flex-col justify-between gap-3.5 px-4 pb-4 pt-3.5">
            <div className="flex flex-wrap items-baseline gap-1 text-[11.5px] font-medium text-gray-11">
              <a
                href={pair.heading.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-11 no-underline underline-offset-3 hover:text-gray-12 hover:underline"
              >
                {pair.heading.name}
              </a>
              <span className="select-none text-gray-8" aria-hidden="true">+</span>
              <a
                href={pair.body.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-normal text-gray-9 no-underline underline-offset-3 hover:text-gray-12 hover:underline dark:text-gray-11/75"
              >
                {pair.body.name}
              </a>
            </div>

            {pair.kind === 'prose'
              ? (
                  <div lang="zh-Hans">
                    <p
                      className="m-0 mb-1.5 text-[18.5px] leading-[1.3] text-balance text-gray-12"
                      style={{ fontFamily: pair.heading.font, fontWeight: pair.heading.weight }}
                    >
                      正文一栏该排多宽？
                    </p>
                    <p
                      className="m-0 text-[12.5px] leading-[1.6] text-gray-11"
                      style={{ fontFamily: pair.body.font }}
                    >
                      这取决于所用的字体、字号，以及视线折回时的舒适距离。
                    </p>
                  </div>
                )
              : (
                  <div lang="zh-Hans" className="flex flex-col gap-2">
                    <p
                      className="m-0 text-[16px] leading-[1.3] tabular-nums text-gray-12"
                      style={{ fontFamily: pair.heading.font, fontWeight: pair.heading.weight }}
                    >
                      版本发布 2.4.0
                    </p>
                    <div
                      className="overflow-x-auto rounded-lg bg-gray-3 px-2.5 py-2 text-[11.5px] leading-[1.52] text-gray-11 dark:bg-gray-4"
                      style={{ fontFamily: pair.body.font }}
                    >
                      {CODE_SAMPLE.map(line => (
                        <span key={line} className="block whitespace-nowrap">{line}</span>
                      ))}
                    </div>
                  </div>
                )}
          </FigureCard>
        ))}
      </div>
    </FigureRoot>
  )
}

/* ==================== Fig 16: iA Writer Widths ==================== */

type IaMode = 'mono' | 'duo' | 'quattro'

const IA_WORD = 'minimal world'
const IA_UNITS: Record<IaMode, Record<string, number>> = {
  mono: { 'm': 1, 'i': 1, 'n': 1, 'a': 1, 'l': 1, ' ': 1, 'w': 1, 'o': 1, 'r': 1, 'd': 1 },
  duo: { 'm': 1.5, 'i': 1, 'n': 1, 'a': 1, 'l': 1, ' ': 1, 'w': 1.5, 'o': 1, 'r': 1, 'd': 1 },
  quattro: { 'm': 1.5, 'i': 0.5, 'n': 1, 'a': 1, 'l': 0.5, ' ': 0.75, 'w': 1.5, 'o': 1, 'r': 0.75, 'd': 1 },
}

const IA_FRACTIONS: Record<number, string> = {
  0.5: '½',
  0.75: '¾',
  1: '1',
  1.5: '1½',
}

const IA_FONTS: Record<IaMode, string> = {
  mono: FONT_STACKS.iaMono,
  duo: FONT_STACKS.iaDuo,
  quattro: FONT_STACKS.iaQuattro,
}

export function IaWriterWidthFigure() {
  const [mode, setMode] = useState<IaMode>('duo')

  return (
    <FigureRoot
      ariaLabel="对比 iA Writer Mono、Duo 与 Quattro 三款字体的字符占宽变化"
      caption="以标准字符宽度为 1：Duo 将 m 和 w 放宽到 1.5，Quattro 再将 i 和 l 收窄到 0.5。"
    >
      <FigureCanvas>
        <div className="flex min-h-[30px] items-center justify-center">
          <SegmentedControl
            ariaLabel="切换 iA Writer 字宽版本"
            value={mode}
            onChange={setMode}
            options={[
              { value: 'mono', label: 'Mono' },
              { value: 'duo', label: 'Duo' },
              { value: 'quattro', label: 'Quattro' },
            ]}
          />
        </div>

        <FigureCard className="flex flex-col gap-4 px-3.5 pb-[18px] pt-5 @[480px]:gap-5 @[480px]:px-5 @[480px]:pb-5 @[480px]:pt-6">
          <div className="flex justify-center overflow-x-auto py-0.5">
            <div lang="en" className="inline-flex items-stretch text-[min(32px,6.2cqi)] leading-none" style={{ fontFamily: IA_FONTS[mode] }}>
              {[...IA_WORD].map((ch, idx) => {
                const unit = IA_UNITS[mode][ch] ?? 1
                const isSpace = ch === ' '
                const changed = !isSpace && unit !== 1
                return (
                  <span
                    key={`${ch}-${idx}`}
                    className={`relative inline-flex shrink-0 flex-col items-center transition-[width,background-color] duration-250 ease-out ${
                      changed ? 'rounded bg-action/12' : ''
                    }`}
                    style={{ width: `${(unit * 0.6).toFixed(3)}em` }}
                  >
                    {idx > 0 && <span aria-hidden="true" className="absolute bottom-0.5 left-0 top-0.5 w-px bg-gray-5" />}
                    <span className={`flex h-[1.35em] w-full items-center justify-center ${isSpace ? 'text-transparent' : 'text-gray-12'}`}>
                      {isSpace ? '\u00A0' : ch}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`mb-[3px] mt-1 text-[10px] leading-none tabular-nums ${
                        changed ? 'font-semibold text-action' : 'text-gray-8'
                      }`}
                      style={{ fontFamily: FONT_STACKS.mono }}
                    >
                      {isSpace ? '\u00A0' : (IA_FRACTIONS[unit] ?? String(unit))}
                    </span>
                  </span>
                )
              })}
            </div>
          </div>

          <div aria-hidden="true" className="h-px w-full bg-gray-5" />

          <div className="flex min-h-12 items-center">
            <p lang="en" className="m-0 text-[14px] leading-[1.65] text-gray-11" style={{ fontFamily: IA_FONTS[mode] }}>
              My mother still writes me a letter twice a month and mails it on her way to the library.
            </p>
          </div>
        </FigureCard>
      </FigureCanvas>
    </FigureRoot>
  )
}

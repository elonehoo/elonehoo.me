import { useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from 'react'
import { Globe, moveIcons } from './icons'
import { Land } from './land'
import { LANGS, LANG_NAMES, LANG_TAGS, lettersOf, WORDS, type Lang } from './words'
import styles from './country-menu.module.css'

const stroke = {
  width: 18,
  height: 18,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
} as const

const bars = (count: number) => (
  <svg width={count * 4.5 - 2} height="12" viewBox={`0 0 ${count * 4.5 - 2} 12`} fill="currentColor" aria-hidden="true">
    {Array.from({ length: count }, (_, index) => <rect key={index} data-move="bar" x={index * 4.5} width="2.5" height="12" rx=".6" />)}
  </svg>
)

function measure(node: HTMLElement | null | undefined, tell: (width: number) => void) {
  if (!node)
    return

  const read = () => {
    if (node.offsetWidth)
      tell(node.offsetWidth)
  }
  const watch = new ResizeObserver(read)
  read()
  watch.observe(node)
  return () => watch.disconnect()
}

function Word({ text, lang, late = 0, fit = false }: { text: string, lang: Lang, late?: number, fit?: boolean }) {
  const [words, setWords] = useState([{ id: 0, text, lang }])
  const last = words[words.length - 1]

  if (last.text !== text)
    setWords([...words, { id: last.id + 1, text, lang }])

  const box = useRef<HTMLSpanElement>(null)
  const [width, setWidth] = useState<number>()

  useEffect(() => {
    if (words.length < 2)
      return
    const timer = window.setTimeout(() => setWords(all => all.filter(word => word.id >= last.id)), 900)
    return () => window.clearTimeout(timer)
  }, [last.id, words.length])

  useLayoutEffect(() => {
    if (!fit)
      return
    return measure(box.current?.lastElementChild as HTMLElement | null, setWidth)
  }, [fit, last.id])

  return (
    <span ref={box} className={styles.word} style={{ width, '--late': `${late}ms` } as CSSProperties}>
      <span className={styles.said}>{text}</span>
      {words.map(word => (
        <span
          key={word.id}
          className={styles.letters}
          lang={LANG_TAGS[word.lang]}
          dir={word.lang === 'ar' ? 'rtl' : undefined}
          data-out={word !== last || undefined}
          data-new={word.id > 0 || undefined}
          aria-hidden="true"
        >
          {lettersOf(word.text).map((letter, index) => <span key={index} style={{ '--i': index } as CSSProperties}>{letter}</span>)}
        </span>
      ))}
    </span>
  )
}

const ROW = 32
const PAD = 4
const ROWS = 7

function LangReel({ langs, lang, label, turn, onOver, onPick }: {
  langs: readonly Lang[]
  lang: Lang
  label: string
  turn: number
  onOver: (lang: Lang | null) => void
  onPick: (lang: Lang) => void
}) {
  const rows = Math.min(langs.length, ROWS)
  const end = (langs.length - rows) * ROW
  const [open, setOpen] = useState(false)
  const at = langs.indexOf(lang)
  const [over, setOver] = useState(at)
  const [wide, setWide] = useState(66)
  const id = useId()
  const root = useRef<HTMLSpanElement>(null)
  const names = useRef<(HTMLSpanElement | null)[]>([])
  const list = useRef<HTMLSpanElement>(null)
  const tall = rows * ROW + PAD * 2
  const [top, setTop] = useState(() => Math.min(end, Math.max(0, (at - rows + 1) * ROW)))

  const reveal = (index: number) => {
    const box = list.current
    if (box)
      box.scrollTop = Math.min(index * ROW, Math.max(box.scrollTop, (index - rows + 1) * ROW))
  }

  useLayoutEffect(() => {
    if (list.current)
      list.current.scrollTop = top
    // The initial position is derived from the first selected language.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useLayoutEffect(() => measure(names.current[at], width => setWide(width + 40)), [at])

  useEffect(() => {
    if (!open)
      return
    const away = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node))
        setOpen(false)
    }
    document.addEventListener('pointerdown', away)
    return () => document.removeEventListener('pointerdown', away)
  }, [open])

  const eyed = open && over !== at ? langs[over] : null
  useEffect(() => onOver(eyed), [eyed, onOver, turn])

  const pick = (index: number) => {
    setOpen(false)
    setOver(index)
    if (index !== at)
      onPick(langs[index])
    root.current?.focus({ preventScroll: true })
  }

  const onKeyDown = (event: KeyboardEvent<HTMLSpanElement>) => {
    if (event.key === 'Escape') {
      setOpen(false)
      return
    }
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      if (!open) {
        setOver(at)
        setOpen(true)
      }
      else {
        const next = (over + (event.key === 'ArrowDown' ? 1 : -1) + langs.length) % langs.length
        setOver(next)
        reveal(next)
      }
    }
    else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      if (open)
        pick(over)
      else {
        setOver(at)
        setOpen(true)
      }
    }
    else if (event.key === 'Tab') {
      setOpen(false)
    }
  }

  const shift = open ? 'none' : `translateY(${14 - (at * ROW - top + ROW / 2 + PAD)}px)`

  return (
    <span
      ref={root}
      className={styles.reel}
      data-open={open || undefined}
      style={{ width: open ? 148 : wide, height: open ? tall : 28 }}
      role="combobox"
      tabIndex={0}
      aria-label={label}
      aria-expanded={open}
      aria-haspopup="listbox"
      aria-controls={id}
      aria-activedescendant={open ? `${id}-${langs[over]}` : undefined}
      onKeyDown={onKeyDown}
      onClick={() => {
        if (!open) {
          setOver(at)
          setOpen(true)
        }
      }}
    >
      <span
        id={id}
        role="listbox"
        aria-label={label}
        ref={list}
        tabIndex={-1}
        className={styles.names}
        style={{ transform: shift, height: tall }}
        data-above={open && top > 1 || undefined}
        data-below={open && top < end - 1 || undefined}
        onScroll={event => setTop(event.currentTarget.scrollTop)}
      >
        <span className={styles.over} aria-hidden="true" style={{ transform: `translateY(${over * ROW}px)` }} />
        {langs.map((code, index) => (
          <span
            key={code}
            id={`${id}-${code}`}
            data-lang={code}
            role="option"
            aria-selected={index === at}
            lang={LANG_TAGS[code]}
            className={styles.name}
            data-on={index === at || undefined}
            onPointerDown={() => {
              if (open)
                setOver(index)
            }}
            onPointerMove={() => {
              if (open && over !== index)
                setOver(index)
            }}
            onClick={event => {
              if (open) {
                event.stopPropagation()
                pick(index)
              }
            }}
          >
            <span ref={node => { names.current[index] = node }}>{LANG_NAMES[code]}</span>
            <svg {...stroke} width="16" height="16" strokeWidth={2}><path d="m5 12.5 4.5 4.500L19 7.500" /></svg>
          </span>
        ))}
      </span>
      <Globe turn={turn} className={styles.globe} />
    </span>
  )
}

export function CountryMenu({ langs = LANGS, first = 'en', dark = false, eager = false, stay = false, onReady }: {
  langs?: readonly Lang[]
  first?: Lang
  dark?: boolean
  eager?: boolean
  stay?: boolean
  onReady?: () => void
}) {
  const [lang, setLang] = useState<Lang>(first)
  const [columns, setColumns] = useState(3)
  const [night, setNight] = useState(dark)
  const [turn, setTurn] = useState(0)
  const [soon, setSoon] = useState<Lang | null>(null)
  const card = useRef<HTMLDivElement>(null)
  const whole = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = document.documentElement
    const sync = () => setNight(root.classList.contains('dark'))
    const watch = new MutationObserver(sync)
    sync()
    watch.observe(root, { attributes: true, attributeFilter: ['class'] })
    return () => watch.disconnect()
  }, [])

  const pick = (next: Lang) => {
    setLang(next)
    setTurn(value => value + 1)
  }

  useEffect(() => {
    const menu = card.current
    if (!turn || !menu || window.matchMedia('(prefers-reduced-motion: reduce)').matches)
      return

    const moves: Animation[] = [menu.animate([
      { transform: 'none' },
      { transform: 'scale(.982)', offset: .28 },
      { transform: 'scale(1.005)', offset: .66 },
      { transform: 'none' },
    ], { duration: 720, easing: 'ease-in-out' })]
    ;[...menu.querySelectorAll<HTMLElement>('[data-row]')].reverse().forEach((row, index) => moves.push(row.animate([
      { transform: 'none' },
      { transform: 'translateY(-3px)', offset: .38 },
      { transform: 'none' },
    ], { duration: 560, delay: 60 + index * 45, easing: 'ease-in-out' })))
    if (whole.current)
      moves.push(...moveIcons(whole.current))
    return () => moves.forEach(move => move.cancel())
  }, [turn])

  const say = (key: keyof typeof WORDS) => WORDS[key][lang]
  const row = (icon: ReactNode, text: ReactNode) => <button type="button" className={styles.item} data-row>{icon}{text}</button>

  return (
    <div ref={whole} className={styles.set} data-dark={night || undefined} data-country-menu>
      <div className={styles.head}>
        <span className={styles.link}><Word text={say('pricing')} lang={lang} late={150} fit /></span>
        <span className={styles.login}><Word text={say('login')} lang={lang} late={170} fit /></span>
        <span className={styles.trigger}><svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true"><path data-move="line" d="M3.500 7.250h13" /><path data-move="line" d="M3.500 12.750h13" /></svg></span>
      </div>
      <div className={styles.hang}>
        <div ref={card} className={styles.menu} data-dark={night || undefined}>
          <Land lang={lang} turn={turn} soon={soon} eager={eager ? langs : undefined} stay={stay} onReady={onReady} />
          {row(<svg {...stroke}><circle data-move="ring" cx="12" cy="12" r="9" strokeDasharray="57 0" /><path data-move="star" d="M12 7.5c.4 2.6 1.900 4.100 4.500 4.500-2.600.4-4.100 1.900-4.500 4.500-.4-2.600-1.900-4.100-4.500-4.500 2.600-.4 4.100-1.900 4.500-4.500Z" /></svg>, <span>MCP</span>)}
          {row(<svg {...stroke} data-move="bubble"><path d="M4 5.5h16v10H9l-5 4z" />{[8.4, 12, 15.6].map(x => <circle key={x} data-move="dot" cx={x} cy="10.5" r="1.15" fill="currentColor" stroke="none" opacity="0" />)}</svg>, <Word text={say('feedback')} lang={lang} late={110} />)}
          {row(<span className={styles.mark} data-move="x"><svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" /></svg></span>, <Word text={say('follow')} lang={lang} late={85} />)}
          <div className={styles.rule} />
          <div className={styles.setting} data-row>
            <Word text={say('theme')} lang={lang} late={60} />
            <span className={`${styles.seg} ${styles.theme}`} role="group" aria-label={say('theme')}>
              <span className={styles.thumb} aria-hidden="true" />
              <button type="button" aria-label="Light" data-mode="light" data-on={!night || undefined} onClick={() => setNight(false)}><svg {...stroke} width="16" height="16"><circle cx="12" cy="12" r="4" /><path data-move="rays" d="M12 2v2M12 20v2M4.900 4.900l1.400 1.400M17.700 17.700l1.400 1.400M2 12h2M20 12h2M4.900 19.100l1.400-1.400M17.700 6.300l1.400-1.400" /></svg></button>
              <button type="button" aria-label="Dark" data-mode="dark" data-on={night || undefined} onClick={() => setNight(true)}><svg {...stroke} width="16" height="16" data-move="moon"><path d="M20 14.500A8 8 0 0 1 9.500 4a8 8 0 1 0 10.500 10.500Z" /></svg></button>
            </span>
          </div>
          <div className={styles.setting} data-row>
            <Word text={say('columns')} lang={lang} late={35} />
            <span className={styles.seg} role="group" aria-label={say('columns')}>
              <span className={styles.thumb} aria-hidden="true" style={{ transform: columns === 3 ? 'translateX(100%)' : undefined }} />
              {[2, 3].map(count => <button key={count} type="button" aria-label={String(count)} data-on={columns === count || undefined} onClick={() => setColumns(count)}>{bars(count)}</button>)}
            </span>
          </div>
          <div className={styles.setting} data-row>
            <Word text={say('language')} lang={lang} late={10} />
            <LangReel langs={langs} onOver={setSoon} lang={lang} turn={turn} label={say('language')} onPick={pick} />
          </div>
        </div>
      </div>
    </div>
  )
}

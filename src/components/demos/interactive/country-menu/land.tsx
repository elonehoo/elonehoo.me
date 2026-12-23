import { useEffect, useRef, useState } from 'react'
import { LANDS, type Burst, type Part } from './lands'
import type { Lang } from './words'
import styles from './country-menu.module.css'

const smooth = (a: number, b: number, value: number) => {
  const t = Math.min(1, Math.max(0, (value - a) / (b - a)))
  return t * t * (3 - 2 * t)
}
const glide = (t: number) => t <= 0 ? 0 : 1 - (1 + t * 7.5) * Math.exp(-t * 7.5)
const STAY = 1.8
const AWAY = .56
const WAIT = .1
const chance = (index: number, salt: number) => {
  const value = Math.sin(index * 127.1 + salt * 311.7) * 43758.5453
  return value - Math.floor(value)
}
const WIDE = 232
const TALL = 124

function clean(node: HTMLElement) {
  const canvas = node as HTMLCanvasElement
  const pen = canvas.getContext('2d')
  if (!pen)
    return null
  const scaleWidth = Math.round(WIDE * Math.max(1, Math.min(8, canvas.getBoundingClientRect().width / WIDE * window.devicePixelRatio)))
  if (Math.abs(canvas.width / scaleWidth - 1) > .08) {
    canvas.width = scaleWidth
    canvas.height = Math.round(scaleWidth * TALL / WIDE)
  }
  const sharp = canvas.width / WIDE
  pen.setTransform(1, 0, 0, 1, 0, 0)
  pen.clearRect(0, 0, canvas.width, canvas.height)
  pen.setTransform(sharp, 0, 0, sharp, 0, 0)
  pen.imageSmoothingQuality = 'high'
  return pen
}

function paper(node: HTMLElement) {
  const sheet = node.previousElementSibling as HTMLImageElement
  const pen = sheet.complete && sheet.naturalWidth ? clean(node) : null
  return pen && { pen, sheet }
}

const BURJ = { x: 203, left: 179, top: 6, wide: 48, high: 118 }
let lampField: { pen: CanvasRenderingContext2D, image: ImageData } | null = null

function lamps(pen: CanvasRenderingContext2D, sheet: HTMLImageElement, time: number) {
  if (time <= 0)
    return
  const { x: middle, left, top, wide, high } = BURJ
  if (!lampField) {
    const small = document.createElement('canvas')
    small.width = wide
    small.height = high
    const ink = small.getContext('2d')
    if (!ink)
      return
    lampField = { pen: ink, image: ink.createImageData(wide, high) }
  }
  const { data } = lampField.image
  const front = smooth(0, .6, time) * 1.15
  for (let index = 0; index < wide * high; index++) {
    const x = index % wide
    const height = 1 - Math.floor(index / wide) / high
    const seed = chance(index, 1)
    const wave = (.5 + .5 * Math.sin((height * 1.7 - time * 1.25) * Math.PI * 2)) ** 5
    const turn = (.5 + .5 * Math.sin((height * 2.6 + x / wide * 1.3 - time * .9) * Math.PI * 2)) ** 8
    const beat = (time * (1.1 + chance(index, 2) * 1.7) + seed) % 1
    const flash = beat < .34 ? Math.sin(beat / .34 * Math.PI) ** 2 : 0
    const bright = Math.min(1, wave * .85 + flash)
    data[index * 4] = 255
    data[index * 4 + 1] = 196 + 52 * bright
    data[index * 4 + 2] = 104 + 126 * bright
    data[index * 4 + 3] = 255 * smooth(0, .1, front - height) * Math.min(1, .2 + wave * .95 + turn * .45 + flash)
  }
  lampField.pen.putImageData(lampField.image, 0, 0)
  pen.imageSmoothingEnabled = false
  pen.drawImage(lampField.pen.canvas, left, top, wide, high)
  pen.imageSmoothingEnabled = true
  pen.globalCompositeOperation = 'destination-in'
  pen.drawImage(sheet, 0, 0, WIDE, TALL)
  pen.globalCompositeOperation = 'source-over'
  for (let index = 0; index < 9; index++) {
    const own = time * 2.1 + index / 9
    const round = Math.floor(own)
    const progress = own - round
    const height = .06 + chance(index, round + 21) * .86
    if (height > front - .1)
      continue
    const x = middle + (chance(index, round + 41) - .5) * 2 * ((1 - height) * 10 + .6)
    const y = top + (1 - height) * high
    const shine = Math.sin(progress * Math.PI) ** 2
    const radius = 2.2 + chance(index, round + 61) * 2.2
    const bloom = pen.createRadialGradient(x, y, 0, x, y, radius)
    bloom.addColorStop(0, 'rgb(255 244 214)')
    bloom.addColorStop(.25, 'rgb(255 214 130 / .6)')
    bloom.addColorStop(1, 'rgb(255 190 80 / 0)')
    pen.globalAlpha = shine
    pen.fillStyle = bloom
    pen.fillRect(x - radius, y - radius, radius * 2, radius * 2)
    pen.strokeStyle = '#fffaf0'
    pen.lineWidth = .28
    pen.beginPath()
    pen.moveTo(x - radius * .9 * shine, y)
    pen.lineTo(x + radius * .9 * shine, y)
    pen.moveTo(x, y - radius * 1.2 * shine)
    pen.lineTo(x, y + radius * 1.2 * shine)
    pen.stroke()
  }
  pen.globalAlpha = 1
}

function lines(pen: CanvasRenderingContext2D, sheet: HTMLImageElement, time: number) {
  if (time <= 0)
    return
  const front = TALL - smooth(0, .6, time) * (TALL + 24)
  const glow = pen.createLinearGradient(0, front, 0, front + 22)
  glow.addColorStop(0, 'rgb(255 236 190 / 0)')
  glow.addColorStop(.35, 'rgb(255 246 224)')
  glow.addColorStop(1, 'rgb(255 205 120 / .62)')
  pen.fillStyle = glow
  pen.fillRect(0, front, WIDE, TALL - front + 1)
  for (let index = 0; index < 2; index++) {
    const y = TALL + 24 - (((time - .55) * 130 + index * 86) % 172)
    const run = pen.createLinearGradient(0, y - 5, 0, y + 24)
    if (time < .55 || y < front)
      continue
    run.addColorStop(0, 'rgb(255 250 236 / 0)')
    run.addColorStop(.2, 'rgb(255 250 236)')
    run.addColorStop(1, 'rgb(255 250 236 / 0)')
    pen.fillStyle = run
    pen.fillRect(0, y - 5, WIDE, 29)
  }
  pen.globalCompositeOperation = 'destination-in'
  pen.drawImage(sheet, 0, 0, WIDE, TALL)
  pen.globalCompositeOperation = 'source-over'
}

function trail(pen: CanvasRenderingContext2D, sheet: HTMLImageElement, part: Extract<Part, { kind: 'smoke' }>, time: number, out: number) {
  const side = sheet.naturalHeight
  const speed = (part.to - part.from) / part.takes
  const STEP = 2.1
  const each = part.frames / 3
  for (const [number, plane] of [...part.planes.entries()].sort((left, right) => Math.abs(right[0] - 3) - Math.abs(left[0] - 3))) {
    for (let index = 0; index < 120; index++) {
      const at = -10 + (index + chance(index, number + 40) * .7) * STEP
      const age = time - (at - plane.x - part.from) / speed
      if (age <= 0)
        continue
      const own = chance(index, number + 50)
      const swell = 1 - Math.exp(-age * 1.9)
      const size = 1.4 + swell * (4.6 + own * 3.4)
      const long = 1 + 1.9 * Math.exp(-age * 9)
      const stir = Math.min(1, age * 1.15) ** 1.4
      const wave = Math.sin(at * .085 + number * 1.7 + time * .8) * 1.5 + Math.sin(at * .23 + number * 2.9 - time * 1.6) * .8 + (chance(index, number + 60) - .5) * 2.2
      const x = at + 5.5 * (1 - Math.exp(-age * 7)) + age * 2.5 + (chance(index, number + 70) - .5) * stir * 3
      const y = plane.y + wave * stir - age * age * .5 - out * 5
      pen.globalAlpha = smooth(0, .03, age) * (.95 - .72 * smooth(.1, 1.6, age)) * (plane.colour === 1 ? .8 : 1) * (1 - out)
      pen.save()
      pen.translate(x, y)
      pen.scale(long, 1)
      pen.rotate(own * 6.28 + (chance(index, number + 80) - .5) * age * 1.6)
      pen.drawImage(sheet, (plane.colour * each + Math.floor(chance(index, number + 90) * each)) * side, 0, side, side, -size / 2, -size / 2, size, size)
      pen.restore()
    }
  }
  pen.globalAlpha = 1
}

function burst(pen: CanvasRenderingContext2D, { x, y, r, colour }: Burst, time: number, number: number) {
  const UP = .2
  const LIFE = 1.05
  if (time <= 0 || time >= UP + LIFE)
    return
  pen.strokeStyle = pen.fillStyle = colour
  pen.lineCap = 'round'
  if (time < UP) {
    const progress = time / UP
    const at = y + 34 * (1 - progress) ** 2
    for (let index = 0; index < 5; index++) {
      pen.globalAlpha = progress * (1 - index / 5)
      pen.lineWidth = .7 - index * .1
      pen.beginPath()
      pen.moveTo(x, at + index * 2.4 * (1.2 - progress))
      pen.lineTo(x, at + (index + 1) * 2.4 * (1.2 - progress))
      pen.stroke()
    }
    pen.globalAlpha = 1
    return
  }
  const progress = (time - UP) / LIFE
  const reach = (value: number) => 1 - Math.exp(-4.6 * Math.max(0, value))
  const drop = (value: number) => r * .42 * Math.max(0, value) ** 2
  if (progress < .16) {
    const flash = pen.createRadialGradient(x, y, 0, x, y, r * .5)
    flash.addColorStop(0, colour)
    flash.addColorStop(1, 'rgb(255 255 255 / 0)')
    pen.globalAlpha = .5 * (1 - progress / .16)
    pen.fillStyle = flash
    pen.fillRect(x - r, y - r, r * 2, r * 2)
    pen.fillStyle = colour
  }
  for (let index = 0; index < 84; index++) {
    const up = 1 - 2 * (index + .5) / 84
    const round = Math.sqrt(1 - up * up)
    const angle = index * 2.39996 + number
    const own = .84 + chance(index, number + 3) * .2
    const dx = Math.cos(angle) * round * r * own
    const dy = up * r * own
    const life = progress / (.72 + chance(index, number + 5) * .28)
    if (life >= 1)
      continue
    const near = .5 + (Math.sin(angle) * round + 1) * .25
    const fade = (1 - smooth(.5, 1, life)) * near
    const spark = life > .4 ? Math.max(0, Math.sin(time * (13 + chance(index, 8) * 9) + index * 1.9)) ** 2 * smooth(.4, .55, life) * (1 - smooth(.8, 1, life)) : 0
    for (let piece = 0; piece < 3; piece++) {
      const p = progress - piece * .035
      const q = p - .035
      if (q < -.01)
        break
      pen.globalAlpha = fade * (1 - piece * .32)
      pen.lineWidth = (.62 - piece * .15) * near
      pen.beginPath()
      pen.moveTo(x + dx * reach(p), y + dy * reach(p) + drop(p))
      pen.lineTo(x + dx * reach(q), y + dy * reach(q) + drop(q))
      pen.stroke()
    }
    if (spark > .02) {
      pen.globalAlpha = spark
      pen.beginPath()
      pen.arc(x + dx * reach(progress), y + dy * reach(progress) + drop(progress), .42, 0, 7)
      pen.fill()
    }
  }
  pen.globalAlpha = 1
}

function run(node: HTMLElement, time: number, leaving: number) {
  const head = smooth(0, .8, time) * 135
  const tail = leaving < 0 ? -35 : smooth(0, .54, leaving) * 135 - 35
  const mask = head >= 135 && leaving < 0
    ? 'none'
    : `linear-gradient(90deg, transparent ${tail.toFixed(2)}%, #000 ${(tail + 35).toFixed(2)}%, #000 ${(Math.max(tail + 35, head - 35)).toFixed(2)}%, transparent ${Math.max(tail + 35, head).toFixed(2)}%)`
  node.style.maskImage = mask
  node.style.setProperty('-webkit-mask-image', mask)
}

function pose(parts: Part[], nodes: (HTMLElement | null)[], since: number, leaving: number) {
  parts.forEach((part, index) => {
    const node = nodes[index]
    if (!node)
      return
    const time = since - part.late
    const out = leaving < 0 ? 0 : Math.pow(smooth(0, .44, leaving - Math.max(0, .16 - part.late) * .7), 1.2)
    if (part.kind === 'rise' || part.kind === 'spin') {
      const down = (1 - glide(time)) * 104 + out * 104
      node.style.opacity = String(smooth(0, .4, time))
      if (part.kind === 'rise')
        node.style.transform = `translateY(${down.toFixed(3)}%)`
      else {
        node.style.transformOrigin = `${part.x}px ${part.y}px`
        node.style.transform = `translateY(${(down * 1.24).toFixed(3)}px) rotate(${(since * part.speed).toFixed(2)}deg)`
      }
    }
    else if (part.kind === 'lay') {
      run(node, time, leaving)
    }
    else if (part.kind === 'float') {
      const y = (1 - smooth(0, 1, time)) * 24 - since * 1.6 - out * 14
      const x = Math.sin(since * .9 + part.sway * 2) * 1.6
      node.style.transform = `translate(${x.toFixed(3)}px, ${y.toFixed(3)}px)`
      node.style.opacity = String(smooth(0, .55, time) * (1 - out))
    }
    else if (part.kind === 'fall') {
      node.style.transform = `translate(${(-Math.max(0, time) * part.x + Math.sin(since * 3) * 1.5).toFixed(3)}px, ${(Math.max(0, time) * part.y).toFixed(3)}px)`
      node.style.opacity = String(smooth(0, .3, time) * (1 - out))
    }
    else if (part.kind === 'cross') {
      const progress = Math.max(0, time) / part.takes
      node.style.transform = `translate(${(part.from + (part.to - part.from) * progress).toFixed(3)}px, ${(Math.sin(since * 5) * part.bob - (part.climb ?? 0) * progress + (part.climb ? out * 130 + (1 - glide(time)) * 130 : 0)).toFixed(3)}px)`
      node.style.opacity = String(smooth(0, .35, time))
      node.style.clipPath = part.climb ? '' : `inset(0 0 ${(out * 100).toFixed(1)}% 0)`
    }
    else if (part.kind === 'birds') {
      const page = paper(node)
      if (!page)
        return
      const { pen, sheet } = page
      const side = sheet.naturalWidth / part.frames
      for (const bird of part.flock) {
        const progress = (since - bird.late) / bird.takes
        if (progress <= 0 || progress >= 1)
          continue
        const frame = Math.floor(((progress * bird.takes * bird.beat + bird.late * 7) % 1) * part.frames)
        const x = bird.from[0] + (bird.to[0] - bird.from[0]) * progress
        const y = bird.from[1] + (bird.to[1] - bird.from[1]) * progress - Math.sin(progress * Math.PI) * bird.lift
        pen.globalAlpha = 1 - out
        pen.drawImage(sheet, frame * side, 0, side, side, x - bird.size / 2, y - bird.size / 2 - out * 20, bird.size, bird.size)
      }
    }
    else if (part.kind === 'petals') {
      const page = paper(node)
      if (!page || time <= 0)
        return
      const { pen, sheet } = page
      const side = sheet.naturalWidth / part.frames
      for (let number = 0; number < part.count; number++) {
        const near = chance(number, 1)
        const size = 3.2 + near * near * 5.2
        const fall = 30 + near * 42
        const drift = 20 + near * 30
        const begin = chance(number, 2) * 1.1 - .35
        const own = time - Math.max(0, begin)
        if (own <= 0)
          continue
        const x = chance(number, 3) * (WIDE + 60) - drift * own + Math.sin(own * (2.6 + chance(number, 4) * 2) + number) * (2 + near * 3)
        const y = -8 + Math.max(0, -begin) * 210 * chance(number, 5) + fall * own * (1 + own * .12) + Math.cos(own * 3.4 + number) * 1.6
        const frame = Math.floor(((own * (.7 + chance(number, 6) * .9) + chance(number, 7)) % 1) * part.frames)
        pen.save()
        pen.globalAlpha = smooth(0, .4, own) * (1 - out)
        pen.translate(x, y)
        pen.rotate(chance(number, 8) * 6.28 + own * (chance(number, 9) - .5) * 3)
        pen.drawImage(sheet, frame * side, 0, side, side, -size / 2, -size / 2, size, size)
        pen.restore()
      }
    }
    else if (part.kind === 'lights') {
      const page = paper(node)
      if (!page)
        return
      node.style.transform = `translateY(${((1 - glide(time)) * 104 + out * 104).toFixed(3)}%)`
      node.style.opacity = String(1 - out)
      ;(part.show === 'lamps' ? lamps : lines)(page.pen, page.sheet, time - .3)
    }
    else if (part.kind === 'smoke') {
      const page = paper(node)
      if (page && time > 0)
        trail(page.pen, page.sheet, part, time, out)
    }
    else if (part.kind === 'fireworks') {
      const pen = clean(node)
      if (!pen)
        return
      node.style.opacity = String(1 - out)
      part.bursts.forEach((one, number) => burst(pen, one, time - one.late, number))
    }
    else {
      const canvas = node as HTMLCanvasElement
      const sheet = canvas.previousElementSibling as HTMLImageElement
      const pen = canvas.getContext('2d')
      if (!pen || !sheet.complete || !sheet.naturalWidth)
        return
      const width = sheet.naturalWidth
      const height = sheet.naturalHeight / part.frames
      const frame = (Math.max(0, since) * 9) % part.frames
      const first = Math.floor(frame)
      const second = (first + 1) % part.frames
      if (canvas.width !== width) {
        canvas.width = width
        canvas.height = height
      }
      pen.globalAlpha = 1
      pen.globalCompositeOperation = 'copy'
      pen.drawImage(sheet, 0, first * height, width, height, 0, 0, width, height)
      pen.globalCompositeOperation = 'source-over'
      pen.globalAlpha = frame - first
      pen.drawImage(sheet, 0, second * height, width, height, 0, 0, width, height)
      run(canvas.parentElement!, time, leaving)
    }
  })
}

export function Land({ lang, turn, soon, eager, stay = false, onReady }: {
  lang: Lang
  turn: number
  soon: Lang | null
  eager?: readonly Lang[]
  stay?: boolean
  onReady?: () => void
}) {
  const [held, setHeld] = useState<readonly Lang[]>(eager ?? (stay ? [lang] : []))
  const missing = [soon, turn ? lang : null].find(code => code && !held.includes(code))
  const displayed = missing ? [...held, missing] : held
  const stage = useRef<HTMLDivElement>(null)
  const play = useRef<(code: Lang) => void>(null)
  const first = useRef(lang)

  useEffect(() => {
    if (missing)
      setHeld(current => current.includes(missing) ? current : [...current, missing])
  }, [missing])

  useEffect(() => {
    const land = Array.from(stage.current!.children, node => node as HTMLElement).find(node => node.dataset.land === soon)
    if (!land || land.style.visibility === 'visible')
      return
    for (const part of land.querySelectorAll<HTMLElement>('img, canvas, span')) {
      for (const key of ['transform', 'opacity', 'clip-path', 'mask-image', '-webkit-mask-image'])
        part.style.removeProperty(key)
    }
    land.style.visibility = 'visible'
    land.style.opacity = '.001'
    return () => {
      if (land.style.opacity) {
        land.style.opacity = ''
        land.style.visibility = 'hidden'
      }
    }
  }, [soon])

  useEffect(() => {
    const root = stage.current!
    let wanted: Lang | null = null
    let shown: Lang | null = null
    let nodes: HTMLElement[] = []
    let since = 0
    let leaving = -1
    let last = 0
    let frame = 0
    let live = true

    const decoded = (from: Element) => Promise.all(Array.from(from.querySelectorAll('img'), image => image.decode().catch(() => {})))
    const landOf = (code: Lang) => root.querySelector<HTMLElement>(`[data-land="${code}"]`)
    const show = (code: Lang | null) => {
      shown = code
      leaving = -1
      for (const land of root.children) {
        const element = land as HTMLElement
        if (element.dataset.land === code) {
          element.style.visibility = 'visible'
          element.style.opacity = ''
        }
        else if (!element.style.opacity) {
          element.style.visibility = 'hidden'
        }
      }
      nodes = code ? Array.from(landOf(code)!.querySelectorAll<HTMLElement>('[data-part]')) : []
    }
    const draw = (time: number) => {
      const passed = Math.min(.05, (time - (last || time)) / 1000)
      last = time
      since += passed
      if (leaving < 0 && !stay && since > STAY)
        leaving = 0
      if (leaving >= 0 && (leaving += shown === wanted ? passed : passed * 2) > AWAY) {
        const gone = shown
        show(null)
        if (wanted && wanted !== gone)
          call(wanted)
        return
      }
      if (shown)
        pose(LANDS[shown], nodes, since, leaving)
      frame = requestAnimationFrame(draw)
    }
    const call = async (code: Lang, from = -WAIT) => {
      const land = landOf(code)
      const asked = performance.now()
      if (!land)
        return
      await decoded(land)
      if (!live || shown || wanted !== code || performance.now() - asked > 2500)
        return
      show(code)
      since = from
      last = 0
      frame = requestAnimationFrame(draw)
    }

    play.current = code => {
      wanted = code
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches)
        return
      if (!shown)
        void call(code)
      else if (shown !== code && leaving < 0)
        leaving = 0
    }
    if (stay) {
      wanted = first.current
      void call(wanted, 1.2)
    }
    return () => {
      live = false
      cancelAnimationFrame(frame)
    }
  }, [stay])

  useEffect(() => {
    if (turn)
      play.current?.(lang)
  }, [lang, turn])

  useEffect(() => {
    let live = true
    if (onReady)
      void Promise.all(Array.from(stage.current!.querySelectorAll('img'), image => image.decode().catch(() => {}))).then(() => {
        if (live)
          onReady()
      })
    return () => { live = false }
  }, [onReady])

  return (
    <div ref={stage} className={styles.land} aria-hidden="true">
      {displayed.map(code => (
        <div key={code} data-land={code} style={{ visibility: 'hidden' }}>
          {LANDS[code].map(part => part.kind === 'fireworks'
            ? <span key={part.kind} className={styles.run}><canvas data-part /></span>
            : part.kind === 'birds' || part.kind === 'petals' || part.kind === 'lights' || part.kind === 'smoke'
              ? <span key={part.src} className={styles.run}><img src={part.src} alt="" /><canvas data-part /></span>
              : part.kind === 'sea'
                ? <span key={part.src} className={styles.sea}><img src={part.src} alt="" /><canvas data-part style={{ height: part.high }} /></span>
                : <img key={part.src} src={part.src} alt="" data-part />)}
        </div>
      ))}
    </div>
  )
}

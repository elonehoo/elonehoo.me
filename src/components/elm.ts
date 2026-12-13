export const treeSize = 208
export const driftSpace = 112
const greens = ['#133914', '#215319', '#36681c', '#4b7b1e', '#649226', '#84a838', '#a8c451', '#d0df7c']
const bark = ['#291c14', '#3d291c', '#563925', '#70492f', '#956440', '#b9855a', '#d2a174']

type BranchPoint = [x: number, y: number, width: number]
type Crown = [x: number, y: number, radiusX: number, radiusY: number, light: number]

function drawElm() {
  // Seed the foliage so the same elm appears on every visit.
  let seed = 94
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647
  const grain = Float32Array.from({ length: 128 * 128 }, () => random() * 2 - 1)
  function noise(x: number, y: number) {
    const col = Math.floor(x)
    const row = Math.floor(y)
    const i = row * 128 + col
    const dx = x - col
    const dy = y - row
    return (grain[i] * (1 - dx) + grain[i + 1] * dx) * (1 - dy)
      + (grain[i + 128] * (1 - dx) + grain[i + 129] * dx) * dy
  }

  function layer(width: number, height: number) {
    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height
    return canvas.getContext('2d')!
  }

  function foliage(ctx: CanvasRenderingContext2D, ...crowns: Crown[]) {
    for (const [cx, cy, rx, ry, light] of crowns) {
      const offset = random() * 64
      for (let y = cy - ry - 5; y <= cy + ry + 5; y++) {
        for (let x = cx - rx - 5; x <= cx + rx + 5; x++) {
          const dx = (x - cx) / rx
          const dy = (y - cy) / ry
          const d = dx * dx + dy * dy
          // Break up each ellipse at two scales: clumps of leaves and individual pixels.
          const tuft = noise((x + y / 1.8) / 6 + offset, y / 5)
          const fleck = noise((x + y / 3) / 2.9, y / 1.8) + random() - 0.5
          if (d > 1 + (tuft * 6 + fleck * 7) / Math.min(rx, ry))
            continue

          const sun = 1.8 * (1 - d) - dx * 2.7 - dy * 3.85
          const tone = Math.round(Math.max(light + sun + tuft * 2.4, 0.15 + tuft * 0.55) + fleck * 1.2)
          ctx.fillStyle = greens[Math.max(0, Math.min(7, tone))]
          ctx.fillRect(x, y, 1, 1)
        }
      }
    }
  }

  function branch(ctx: CanvasRenderingContext2D, ...points: BranchPoint[]) {
    for (let i = 1; i < points.length; i++) {
      const [x, y, width] = points[i - 1]
      const [endX, endY, endWidth] = points[i]
      const dx = endX - x
      const dy = endY - y
      const vertical = Math.abs(dy) > Math.abs(dx)
      const steps = Math.max(Math.abs(dx), Math.abs(dy))
      for (let j = 0; j <= steps; j++) {
        const t = j / steps
        const w = Math.round(width + (endWidth - width) * t)
        for (let k = 0; k < w; k++) {
          const offset = k - w / 2
          const shade = (1 - k / w) ** 2 * (y + dy * t > 171 ? 6 : 3) + random() - 0.6
          ctx.fillStyle = bark[Math.max(0, Math.round(shade))]
          const px = x + dx * t + (vertical ? offset : 0)
          const py = y + dy * t + (vertical ? 0 : offset)
          ctx.fillRect(Math.round(px), Math.round(py), 1, 1)
        }
      }
    }
  }

  const ground = layer(treeSize, treeSize)
  for (let i = 0; i < 6; i++) {
    ground.fillStyle = greens[i > 2 ? 1 : 2]
    ground.fillRect(43 + i * 8, 198 + i, 122 - i * 16, 1)
    ground.fillStyle = greens[i > 2 ? 2 : 4]
    ground.fillRect(43 + i * 8, 198 + i, 43 - i * 8, 1)
  }
  branch(ground, [94, 197, 7], [101, 190, 10], [104, 169, 12])
  branch(ground, [112, 198, 4], [103, 188, 7], [104, 168, 11])
  branch(ground, [101, 197, 19], [102, 193, 13], [103, 181, 11], [105, 171, 13], [104, 165, 15],
    [105, 151, 9], [109, 136, 6], [107, 105, 4], [118, 49, 1])
  branch(ground, [103, 168, 8], [93, 157, 6], [79, 149, 3], [60, 139, 1])
  branch(ground, [95, 159, 4], [80, 157, 3], [61, 150, 2], [45, 149, 1])
  branch(ground, [106, 164, 7], [115, 154, 5], [126, 147, 4], [138, 142, 2], [161, 137, 1])
  branch(ground, [116, 154, 4], [129, 147, 3], [155, 146, 1])
  for (let i = 0; i < 82; i++) {
    const x = Math.floor(72 + random() * 64)
    const y = Math.floor(194 + random() * 5)
    ground.fillStyle = greens[Math.floor(random() * 7)]
    ground.fillRect(x, y, 2, 1)
  }

  // The inner canopy and all the wood stay attached to the trunk, even during a shake.
  foliage(ground, [110, 62, 46, 40, -4], [99, 97, 75, 35, -4], [65, 117, 42, 22, -3],
    [150, 115, 40, 24, -4], [138, 141, 26, 14, -3], [85, 132, 22, 18, -4])
  branch(ground, [106, 150, 6], [103, 131, 5], [90, 102, 3], [74, 86, 2], [47, 71, 1])
  branch(ground, [94, 109, 4], [81, 88, 3], [78, 65, 1])
  branch(ground, [97, 101, 4], [105, 87, 3], [134, 72, 1])
  branch(ground, [108, 146, 5], [118, 117, 3], [140, 96, 2], [159, 89, 1])
  branch(ground, [110, 135, 3], [121, 131, 2], [134, 131, 2], [155, 122, 1])
  branch(ground, [98, 129, 3], [78, 128, 3], [56, 124, 2], [47, 118, 1])
  branch(ground, [110, 144, 4], [108, 116, 2], [116, 94, 1])

  const crowns: Crown[] = [
    [106, 19, 15, 13, 1], [96, 26, 22, 12, 2], [120, 23, 14, 11, 1],
    [135, 34, 15, 13, 0], [141, 44, 18, 12, -1], [122, 35, 16, 11, 1],
    [94, 35, 25, 12, 1], [91, 46, 15, 7, 0], [67, 43, 16, 8, 1],
    [57, 53, 13, 7, 0], [144, 56, 21, 9, -3],

    [64, 69, 22, 17, 2], [43, 72, 16, 12, 2], [35, 86, 14, 11, 1],
    [65, 78, 18, 10, 2], [59, 87, 15, 7, 0], [91, 69, 14, 13, 0],
    [154, 78, 27, 16, -3], [142, 69, 17, 13, 0], [139, 83, 13, 10, 1],
    [120, 65, 24, 15, 2], [107, 74, 22, 11, 1], [113, 82, 17, 8, 0],
    [166, 101, 17, 12, -3], [181, 106, 15, 10, -2], [170, 118, 19, 12, -1],
    [168, 130, 18, 10, -1], [150, 139, 20, 10, -3], [139, 148, 17, 8, -3],

    [34, 110, 19, 11, 2], [51, 116, 23, 11, 1], [38, 121, 20, 11, 2],
    [32, 130, 16, 8, 1], [67, 106, 19, 9, 1], [75, 117, 14, 8, 0],
    [91, 105, 17, 9, 1], [132, 103, 21, 11, -1], [109, 115, 18, 9, 1],
    [78, 139, 26, 12, 2], [57, 144, 16, 10, 0], [56, 151, 14, 7, -1],
  ]
  const twigs = crowns.map((crown) => {
    const [x, y, rx, ry] = crown
    const left = x - rx - 5
    const top = y - ry - 5
    const tip = layer(rx * 2 + 11, ry * 2 + 11)
    tip.translate(-left, -top)
    foliage(tip, crown)

    // Each twig hinges on the lower, trunk-facing side of its leaf cluster.
    const pivotX = x + Math.round((treeSize / 2 - x) * rx / 100)
    const pivotY = y + Math.round(ry * 0.6)
    return {
      canvas: tip.canvas,
      pivotX,
      pivotY,
      dx: left - pivotX,
      dy: top - pivotY,
      phase: noise(x / 2, y / 2) * Math.PI,
      speed: 2.1 + noise(x / 3, y / 3),
    }
  })
  return { trunk: ground.canvas, twigs }
}

export function createElm(ctx: CanvasRenderingContext2D) {
  const { trunk, twigs } = drawElm()
  ctx.imageSmoothingEnabled = false

  function leaf(born: number) {
    const twig = twigs[Math.floor(Math.random() * twigs.length)]
    const x = twig.pivotX + Math.random() * 14 - 7
    const y = twig.pivotY - Math.random() * 10
    const duration = (201 - y) / (16 + Math.random() * 10)
    return {
      born,
      x,
      y,
      duration,
      drift: Math.min(x + driftSpace - 10, duration * (15 + Math.random() * 12)),
      spin: 2.6 + Math.random() * 2,
      color: 1 + Math.floor(Math.random() * 6),
    }
  }

  const start = performance.now() / 1000
  let leaves = Array.from({ length: 12 }, (_, i) => leaf(start - (i + 1) / 2))
  let nextLeaf = 0
  let lastShake = -Infinity

  function shake() {
    lastShake = performance.now() / 1000
    for (let i = 0; i < 36; i++)
      leaves.push(leaf(lastShake + Math.random() * 0.4))
    leaves = leaves.slice(-120)
  }

  function paint(time: number) {
    ctx.clearRect(0, 0, ctx.canvas.width, treeSize)
    ctx.drawImage(trunk, driftSpace, 0)
    for (const { canvas, pivotX, pivotY, dx, dy, phase, speed } of twigs) {
      const wind = 0.5 + 0.5 * Math.sin(time * 1.3 + pivotX / 32)
      const flutter = (0.015 + 0.03 * wind) * Math.sin(time * speed + phase)
      const age = Math.max(0, time - lastShake - (165 - pivotY) / 1000)
      const recoil = age < 1.4 ? Math.sin(age * (10 + speed * 3)) * Math.exp(-age * 3.5) * 0.12 : 0
      ctx.save()
      ctx.translate(driftSpace + pivotX, pivotY)
      ctx.rotate(time ? flutter + recoil : 0)
      ctx.drawImage(canvas, dx, dy)
      ctx.restore()
    }
    if (!time)
      return

    if (time >= nextLeaf) {
      leaves.push(leaf(time))
      nextLeaf = time + 0.25 + Math.random() * 0.5
    }
    leaves = leaves.filter(({ born, duration }) => time - born < duration + 2)
    for (const { born, x, y, drift, duration, spin, color } of leaves) {
      const age = time - born
      if (age < 0)
        continue
      const flight = Math.min(age, duration)
      const progress = flight / duration
      const turn = flight * spin + x
      const flutter = Math.sin(turn)
      const px = Math.round(driftSpace + x - drift * progress + 3 * flutter)
      const lift = 2 * Math.sin(Math.PI * progress) * Math.cos(turn)
      const py = Math.round(y + (201 - y) * progress ** 1.15 + lift)
      ctx.globalAlpha = Math.min(1, duration + 2 - age)
      ctx.fillStyle = greens[color]
      ctx.fillRect(px, py, 2, 1)
      ctx.fillStyle = greens[color - 1]
      ctx.fillRect(px + 1, py + Math.round(flutter), 2, 1)
    }
    ctx.globalAlpha = 1
  }

  return { paint, shake }
}

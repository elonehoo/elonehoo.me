import { useEffect, useRef, useState } from 'react'
import { createElm, driftSpace, treeSize } from './elm'

export function PixelTree() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [interactiveTree, setInteractiveTree] = useState<ReturnType<typeof createElm> | null>(null)

  useEffect(() => {
    const ctx = canvas.current?.getContext('2d')
    if (!ctx)
      return

    const elm = createElm(ctx)
    const motion = window.matchMedia('(min-width: 768px) and (min-height: 420px) and (prefers-reduced-motion: no-preference)')
    let frame = 0
    let previous = -1

    function animate(now: number) {
      const tick = Math.floor(now * 20 / 1000)
      if (tick !== previous) {
        elm.paint(now / 1000)
        previous = tick
      }
      frame = requestAnimationFrame(animate)
    }

    function update() {
      cancelAnimationFrame(frame)
      setInteractiveTree(motion.matches ? elm : null)
      if (motion.matches)
        animate(performance.now())
      else
        elm.paint(0)
    }

    update()
    motion.addEventListener('change', update)
    return () => {
      cancelAnimationFrame(frame)
      motion.removeEventListener('change', update)
    }
  }, [])

  return (
    <div className="pixel-tree">
      <canvas ref={canvas} width={treeSize + driftSpace} height={treeSize} aria-hidden="true" />
      {interactiveTree && (
        <button
          type="button"
          aria-label="摇一摇榆树"
          className="pointer-events-auto absolute inset-0 cursor-pointer rounded-full bg-transparent"
          onClick={interactiveTree.shake}
          onDoubleClick={event => event.stopPropagation()}
        />
      )}
    </div>
  )
}

import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Termômetro fixo na lateral: o mercúrio desce e esfria (vermelho para azul)
 * conforme a página é rolada. Funciona como indicador de progresso de leitura.
 */
export default function Thermometer() {
  const fill = useRef<HTMLDivElement>(null)
  const bulb = useRef<HTMLDivElement>(null)
  const label = useRef<HTMLSpanElement>(null)
  const { pathname } = useLocation()

  useEffect(() => {
    let raf = 0

    const update = () => {
      raf = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      const color = `hsl(${Math.round(4 + p * 201)} 78% 48%)`
      if (fill.current) {
        fill.current.style.height = `${100 - p * 78}%`
        fill.current.style.backgroundColor = color
      }
      if (bulb.current) bulb.current.style.backgroundColor = color
      if (label.current) label.current.textContent = `${Math.round(38 - p * 20)}°`
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    const t = window.setTimeout(update, 300)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      window.clearTimeout(t)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [pathname])

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center xl:flex"
    >
      <span
        ref={label}
        className="mb-2 rounded bg-white px-1.5 font-display text-lg font-bold leading-6 text-navy shadow-sm ring-1 ring-navy/10"
      >
        38°
      </span>
      <div className="relative">
        <div
          className="absolute -left-2.5 bottom-0 top-0 w-1.5"
          style={{
            backgroundImage:
              'repeating-linear-gradient(to bottom, rgba(10,37,64,.45) 0 1px, transparent 1px 12px)',
          }}
        />
        <div className="relative h-[40vh] w-3 overflow-hidden rounded-t-full bg-white ring-1 ring-navy/20">
          <div ref={fill} className="absolute inset-x-0 bottom-0 bg-hose" style={{ height: '100%' }} />
        </div>
      </div>
      <div ref={bulb} className="-mt-px h-6 w-6 rounded-full bg-hose ring-1 ring-navy/20" />
    </div>
  )
}

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'

const EASE = [0.22, 1, 0.36, 1]
const AUTOPLAY_MS = 5200
const SWIPE_PX = 50

/*
 * Each slide takes one of four roles depending on where it sits relative to the
 * active slide. Positions are relative to the card's own width, so the fan
 * scales with the gallery on every breakpoint.
 */
const ROLES = {
  center: { x: '0%', y: 0, rotate: 0, scale: 1, opacity: 1, zIndex: 30 },
  right: { x: '50%', y: 26, rotate: 8, scale: 0.76, opacity: 1, zIndex: 20 },
  left: { x: '-50%', y: 26, rotate: -8, scale: 0.76, opacity: 1, zIndex: 20 },
  back: { x: '0%', y: 40, rotate: 0, scale: 0.6, opacity: 0, zIndex: 10 },
}

function roleOf(i, active, n) {
  const rel = (((i - active) % n) + n) % n
  if (rel === 0) return 'center'
  if (rel === 1) return 'right'
  if (rel === n - 1) return 'left'
  return 'back'
}

/**
 * Fanned, overlapping carousel of rounded student photos.
 * Autoplays (paused on hover, keyboard focus, hidden tab and reduced motion),
 * supports swipe / drag, arrow keys and dot indicators.
 */
export function HeroGallery({ slides }) {
  const reduce = useReducedMotion()
  const n = slides.length
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const dragged = useRef(false)

  const go = useCallback((i) => setActive(((i % n) + n) % n), [n])
  const next = useCallback(() => setActive((a) => (a + 1) % n), [n])
  const prev = useCallback(() => setActive((a) => (a - 1 + n) % n), [n])

  useEffect(() => {
    if (reduce || paused) return
    const id = setInterval(() => {
      if (!document.hidden) next()
    }, AUTOPLAY_MS)
    return () => clearInterval(id)
  }, [reduce, paused, next, active])

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); next() }
    if (e.key === 'ArrowLeft') { e.preventDefault(); prev() }
  }

  const onDragEnd = (_, info) => {
    const dx = info.offset.x + info.velocity.x * 0.15
    if (dx < -SWIPE_PX) next()
    else if (dx > SWIPE_PX) prev()
    // swallow the click that follows a drag
    dragged.current = Math.abs(info.offset.x) > 6
  }

  const current = slides[active]

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Students learning with PrepCheck"
      tabIndex={0}
      onKeyDown={onKeyDown}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="relative mx-auto h-full w-full rounded-[32px] outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
    >
      {/* swipe surface */}
      <motion.div
        className="absolute inset-0 z-40 cursor-grab touch-pan-y active:cursor-grabbing"
        drag={n > 1 ? 'x' : false}
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.18}
        dragSnapToOrigin
        onDragStart={() => setPaused(true)}
        onDragEnd={onDragEnd}
        onClick={() => {
          if (dragged.current) dragged.current = false
        }}
        aria-hidden="true"
      />

      {/* cards */}
      <ul className="absolute inset-0">
        {slides.map((s, i) => {
          const role = roleOf(i, active, n)
          return (
            <motion.li
              key={s.src}
              aria-hidden={role !== 'center'}
              className="absolute inset-x-0 bottom-[14%] mx-auto w-[56%] origin-bottom"
              initial={false}
              animate={ROLES[role]}
              transition={reduce ? { duration: 0 } : { duration: 0.85, ease: EASE }}
            >
              <div
                className={`overflow-hidden rounded-t-[999px] rounded-b-[30px] border-[5px] border-white bg-brand-50 transition-shadow duration-500 ${
                  role === 'center'
                    ? 'shadow-[0_40px_70px_-30px_rgb(30_45_140_/_0.55)]'
                    : 'shadow-[0_24px_50px_-28px_rgb(30_45_140_/_0.45)]'
                }`}
              >
                <motion.img
                  src={s.src}
                  alt={role === 'center' ? s.alt : ''}
                  draggable="false"
                  loading={i === 0 ? 'eager' : 'lazy'}
                  fetchPriority={i === 0 ? 'high' : 'auto'}
                  decoding="async"
                  className="aspect-[4/5] w-full object-cover select-none"
                  style={{ objectPosition: s.position ?? 'center' }}
                  animate={{ scale: role === 'center' ? 1.0 : 1.12 }}
                  transition={{ duration: 1.2, ease: EASE }}
                />
              </div>
            </motion.li>
          )
        })}
      </ul>

      {/* caption for the active slide */}
      <div className="pointer-events-none absolute inset-x-0 bottom-[8%] z-[45] flex justify-center" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={current.caption}
            className="inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-[13px] font-semibold text-ink shadow-float ring-1 ring-white backdrop-blur sm:text-[14px]"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            <span className="size-2 rounded-full bg-brand" aria-hidden="true" />
            {current.caption}
          </motion.span>
        </AnimatePresence>
      </div>

      {/* indicators */}
      <div className="absolute inset-x-0 bottom-0 z-[45] flex items-center justify-center gap-1.5">
        {slides.map((s, i) => (
          <button
            key={s.src}
            type="button"
            onClick={() => go(i)}
            aria-label={`Show photo ${i + 1} of ${n}: ${s.caption}`}
            aria-current={i === active}
            className="group grid h-6 place-items-center px-0.5"
          >
            <span
              className={`block h-2 rounded-full transition-all duration-500 ${
                i === active ? 'w-7 bg-brand' : 'w-2 bg-brand/25 group-hover:bg-brand/50'
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  )
}

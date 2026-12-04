import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const jitter = (min, max) => min + Math.random() * (max - min)

/**
 * GhostType — a headline that writes itself with AI-style ghost completions.
 *
 * Timeline: types the opening up to `suggestAt`, shows the rest of the headline as a
 * faded "ghost" completion, then inks it in with a left-to-right sweep.
 *
 * The final text is always laid out (untyped glyphs are transparent), so the
 * animation never reflows the page. Screen readers get the plain text.
 *
 * `accentFrom` (optional) colours glyphs from that index on in the brand colour, and
 * `accentDecoration` is rendered inside that word (e.g. an underline) once typing ends.
 */
export function GhostType({
  lines,
  suggestAt,
  startDelay = 350,
  typeSpeed = [38, 72],
  accentFrom = Infinity,
  accentDecoration = null,
  className = '',
}) {
  const reduce = useReducedMotion()

  // Flatten lines → words → chars, giving every glyph (and every space) a global index.
  const { model, total, fullText } = useMemo(() => {
    let i = 0
    const model = lines.map((line, li) => {
      const words = line.split(' ').map((word, wi, arr) => {
        const chars = [...word].map((ch) => ({ ch, i: i++ }))
        const space = wi < arr.length - 1 ? { ch: ' ', i: i++ } : null
        return { chars, space }
      })
      const lineBreak = li < lines.length - 1 ? { ch: ' ', i: i++ } : null
      return { words, lineBreak }
    })
    return { model, total: i, fullText: lines.join(' ') }
  }, [lines])

  const [typed, setTyped] = useState(reduce ? total : 0)
  const [ghostEnd, setGhostEnd] = useState(0)
  const [accepting, setAccepting] = useState(false)
  const [caret, setCaret] = useState(!reduce)

  useEffect(() => {
    if (reduce) return
    let cancelled = false
    const run = async () => {
      await sleep(startDelay)
      // 1. type the opening
      for (let n = 0; n < suggestAt; n++) {
        if (cancelled) return
        setTyped(n + 1)
        await sleep(jitter(...typeSpeed))
      }
      // 2. the rest of the headline appears as a faded ghost completion
      await sleep(160)
      if (cancelled) return
      setGhostEnd(total)
      await sleep(900)
      if (cancelled) return
      // 3. ink sweeps across the ghost text
      setAccepting(true)
      setTyped(total)
      await sleep((total - suggestAt) * 14 + 1800)
      if (!cancelled) setCaret(false)
    }
    run()
    return () => {
      cancelled = true
    }
    // run once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const charClass = (i) => {
    if (i < typed) return i >= accentFrom ? 'text-brand' : 'text-ink'
    if (i < ghostEnd) return 'text-ink/22 animate-[ghost-pulse_1.6s_ease-in-out_infinite]'
    return 'text-transparent'
  }
  const charStyle = (i) => (accepting && i >= suggestAt ? { transitionDelay: `${(i - suggestAt) * 14}ms` } : undefined)

  const Caret = () => (
    <span className="relative inline-block h-[0.82em] w-0 align-[-0.04em]" aria-hidden="true">
      <AnimatePresence>
        {caret && (
          <motion.span
            key="bar"
            className="absolute top-0 left-[0.02em] h-full w-[3px] rounded-full bg-brand"
            initial={{ opacity: 0 }}
            animate={{ opacity: [1, 1, 0, 0] }}
            exit={{ opacity: 0, transition: { duration: 0.3 } }}
            transition={{ duration: 1, repeat: Infinity, times: [0, 0.5, 0.5, 1] }}
          />
        )}
      </AnimatePresence>
    </span>
  )

  const renderChar = ({ ch, i }) => (
    <span key={i}>
      {caret && typed === i && <Caret />}
      <span className={`transition-colors duration-300 ${charClass(i)}`} style={charStyle(i)}>
        {ch}
      </span>
    </span>
  )

  return (
    <span className={className}>
      <span className="sr-only">{fullText}</span>
      <span aria-hidden="true">
        {model.map((line, li) => (
          <span key={li} className="sm:block">
            {line.words.map((w, wi) => (
              <span key={wi}>
                {w.chars[0]?.i === accentFrom ? (
                  <span className="relative inline-block whitespace-nowrap">
                    {w.chars.map(renderChar)}
                    {!caret && accentDecoration}
                  </span>
                ) : (
                  <span className="inline-block whitespace-nowrap">{w.chars.map(renderChar)}</span>
                )}
                {w.space && renderChar(w.space)}
              </span>
            ))}
            {line.lineBreak && renderChar(line.lineBreak)}
          </span>
        ))}
        {caret && typed >= total && <Caret />}
      </span>
    </span>
  )
}

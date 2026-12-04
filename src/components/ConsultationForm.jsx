import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  CircleCheck,
  Globe,
  Layers,
  LoaderCircle,
  LockKeyhole,
  Mail,
  MessageSquareText,
  Phone,
  RotateCcw,
  UserRound,
} from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { CURRICULA, SUBJECT_GROUPS, SUBJECT_OTHER } from '../data/courses'
import { fakeSubmit, validateEmail } from '../hooks/useEmailForm'
import { useDemo } from './DemoContext'
import { Field, Select } from './ui/FormControls'
import { inputCls } from '../lib/formStyles'

const GRADES = ['Grade 1–3', 'Grade 4–6', 'Grade 7–8', 'Grade 9–10', 'Grade 11–12']
const PHONE_RE = /^\+?[\d\s()-]{7,20}$/
const MAX_MSG = 500
const EMPTY = { name: '', email: '', phone: '', subject: '', grade: '', curriculum: '', message: '' }

function validate(v) {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Please enter your full name.'
  const em = validateEmail(v.email)
  if (em) e.email = em
  if (!v.phone.trim()) e.phone = 'Please enter a contact number.'
  else if (!PHONE_RE.test(v.phone.trim())) e.phone = 'Please enter a valid phone number.'
  if (!v.subject) e.subject = 'Please choose a program or subject.'
  return e
}

/** Input with a leading icon. */
function IconInput({ icon: Icon, children }) {
  return (
    <div className="relative">
      <Icon className="pointer-events-none absolute top-1/2 left-3.5 z-10 size-[18px] -translate-y-1/2 text-navy/70" strokeWidth={1.7} aria-hidden="true" />
      {children}
    </div>
  )
}

const req = <span className="text-red-500">*</span>

/**
 * "Book Your Free Consultation" form used by the homepage consultation section.
 * Shares the page-wide booking flow: any CTA calling openDemo(prefill) scrolls here,
 * pre-fills subject / curriculum and focuses the first field.
 */
export function ConsultationForm() {
  const uid = useId()
  const { request } = useDemo()
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | submitting | success
  const [highlight, setHighlight] = useState([])
  const nameRef = useRef(null)

  // Apply a prefill requested by a CTA elsewhere on the page.
  const [appliedVersion, setAppliedVersion] = useState(0)
  if (request.version !== appliedVersion) {
    setAppliedVersion(request.version)
    const { subject, curriculum } = request.prefill
    setStatus('idle')
    setValues((v) => ({ ...v, ...(subject && { subject }), ...(curriculum && { curriculum }) }))
    setHighlight(Object.keys(request.prefill))
  }

  useEffect(() => {
    if (!request.version) return
    const t1 = setTimeout(() => nameRef.current?.focus({ preventScroll: true }), 450)
    const t2 = setTimeout(() => setHighlight([]), 1800)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [request.version])

  const set = (k) => (e) => {
    setValues((v) => ({ ...v, [k]: e.target.value }))
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const errs = validate(values)
    setErrors(errs)
    const firstKey = Object.keys(errs)[0]
    if (firstKey) {
      document.getElementById(`${uid}-${firstKey}`)?.focus()
      return
    }
    setStatus('submitting')
    await fakeSubmit(1100)
    setStatus('success')
  }

  const reset = () => {
    setValues(EMPTY)
    setErrors({})
    setStatus('idle')
    setTimeout(() => nameRef.current?.focus(), 50)
  }

  const a11y = (k) => ({
    id: `${uid}-${k}`,
    'aria-invalid': errors[k] ? 'true' : undefined,
    'aria-describedby': errors[k] ? `${uid}-${k}-error` : undefined,
  })
  const withIcon = (err, hl) => `${inputCls(err, hl)} h-12 pl-11`

  return (
    <div className="relative rounded-[28px] bg-white/95 p-5 text-left text-ink shadow-[0_40px_80px_-36px_rgb(20_40_140_/_0.55)] ring-1 ring-white backdrop-blur sm:p-8">
      <AnimatePresence mode="wait" initial={false}>
        {status === 'success' ? (
          <motion.div
            key="ok"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="flex min-h-[520px] flex-col items-center justify-center py-6 text-center"
            role="status"
          >
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 260, damping: 14, delay: 0.1 }}
              className="grid size-16 place-items-center rounded-full bg-brand-50 text-brand"
            >
              <CircleCheck className="size-8" aria-hidden="true" />
            </motion.span>
            <h3 className="heading-lg mt-5 text-[26px] text-navy">You’re all set!</h3>
            <p className="mt-2 max-w-[360px] text-[14.5px] leading-6 text-muted">
              Thanks, {values.name.trim().split(' ')[0]}! We’ve sent a confirmation to <strong className="text-ink">{values.email}</strong>.
              An academic advisor will call you on <strong className="text-ink">{values.phone}</strong> within one working day to schedule
              your free {values.subject} consultation.
            </p>
            <button
              type="button"
              onClick={reset}
              className="mt-6 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[14px] font-semibold text-brand transition-colors hover:bg-brand-50"
            >
              <RotateCcw className="size-3.5" aria-hidden="true" /> Book for another child
            </button>
          </motion.div>
        ) : (
          <motion.form key="form" noValidate onSubmit={onSubmit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} aria-labelledby={`${uid}-title`}>
            <h3 id={`${uid}-title`} className="heading-lg text-[clamp(1.5rem,2.6vw,1.9rem)] text-navy">
              Book Your Free Consultation
            </h3>
            <p className="mt-2 text-[14.5px] leading-[22px] text-muted">
              Share a few details and our academic advisor will get in touch shortly to schedule your session.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <Field id={`${uid}-name`} label={<>Parent / Student Name {req}</>} error={errors.name} className="sm:col-span-2">
                <IconInput icon={UserRound}>
                  <input ref={nameRef} {...a11y('name')} autoComplete="name" className={withIcon(errors.name)} value={values.name} onChange={set('name')} placeholder="Enter full name" />
                </IconInput>
              </Field>
              <Field id={`${uid}-email`} label={<>Email Address {req}</>} error={errors.email}>
                <IconInput icon={Mail}>
                  <input {...a11y('email')} type="email" autoComplete="email" className={withIcon(errors.email)} value={values.email} onChange={set('email')} placeholder="Enter your email" />
                </IconInput>
              </Field>
              <Field id={`${uid}-phone`} label={<>Contact Number {req}</>} error={errors.phone}>
                <IconInput icon={Phone}>
                  <input {...a11y('phone')} type="tel" autoComplete="tel" className={withIcon(errors.phone)} value={values.phone} onChange={set('phone')} placeholder="Enter your number" />
                </IconInput>
              </Field>
              <Field id={`${uid}-subject`} label={<>Interested Program / Subject {req}</>} error={errors.subject} className="sm:col-span-2">
                <IconInput icon={Layers}>
                  <Select {...a11y('subject')} className={withIcon(errors.subject, highlight.includes('subject'))} value={values.subject} onChange={set('subject')}>
                    <option value="">Select a program or subject</option>
                    {SUBJECT_GROUPS.map((g) => (
                      <optgroup key={g.label} label={g.label}>
                        {g.options.map((o) => <option key={o}>{o}</option>)}
                      </optgroup>
                    ))}
                    <option>{SUBJECT_OTHER}</option>
                  </Select>
                </IconInput>
              </Field>
              <Field id={`${uid}-grade`} label="Child’s Grade" optional>
                <IconInput icon={BookOpen}>
                  <Select {...a11y('grade')} className={withIcon(false)} value={values.grade} onChange={set('grade')}>
                    <option value="">Select grade</option>
                    {GRADES.map((g) => <option key={g}>{g}</option>)}
                  </Select>
                </IconInput>
              </Field>
              <Field id={`${uid}-curriculum`} label="Curriculum" optional>
                <IconInput icon={Globe}>
                  <Select {...a11y('curriculum')} className={withIcon(false, highlight.includes('curriculum'))} value={values.curriculum} onChange={set('curriculum')}>
                    <option value="">Select curriculum</option>
                    {CURRICULA.map((c) => <option key={c}>{c}</option>)}
                  </Select>
                </IconInput>
              </Field>
              <Field id={`${uid}-message`} label="Message" optional className="sm:col-span-2">
                <div className="relative">
                  <MessageSquareText className="pointer-events-none absolute top-3.5 left-3.5 size-[18px] text-navy/70" strokeWidth={1.7} aria-hidden="true" />
                  <textarea
                    {...a11y('message')}
                    rows={3}
                    maxLength={MAX_MSG}
                    value={values.message}
                    onChange={set('message')}
                    placeholder="Tell us about your goals, questions or any specific needs…"
                    className={`${inputCls()} h-auto min-h-[96px] resize-y py-3 pl-11 leading-[21px]`}
                  />
                </div>
              </Field>
            </div>

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="group mt-6 inline-flex h-14 w-full items-center justify-center gap-2.5 rounded-full bg-[linear-gradient(90deg,#2c41d6,#384fe9_45%,#4f6bff)] text-[16px] font-semibold text-white shadow-[0_18px_36px_-14px_rgb(56_79_233_/_0.75)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_22px_44px_-14px_rgb(56_79_233_/_0.85)] active:translate-y-0 disabled:pointer-events-none disabled:opacity-75"
            >
              {status === 'submitting' ? (
                <>
                  <LoaderCircle className="size-5 animate-spin" aria-hidden="true" /> Booking your consultation…
                </>
              ) : (
                <>
                  <CalendarDays className="size-5" aria-hidden="true" />
                  Book a Free Consultation
                  <ArrowRight className="size-5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                </>
              )}
            </button>
            <p className="mt-4 text-center text-[12.5px] leading-[18px] text-muted">
              <LockKeyhole className="mr-1.5 inline size-3.5 align-[-2px] text-navy" aria-hidden="true" />
              <span>
                Your information is safe and will only be used to schedule your consultation. See our{' '}
                <Link to="/privacy-policy" className="font-semibold text-brand hover:underline">Privacy Policy</Link>.
              </span>
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}

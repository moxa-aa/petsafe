import { useRef, useState } from 'react'
import { ArrowLeft, HeartHandshake, ChevronRight } from 'lucide-react'
import { useApp } from '../store.jsx'
import { LANGS } from '../i18n.js'
import { CloudEdge, PawOutline, Photo } from '../ui.jsx'

const SLIDES = [
  { img: 'pet-cat-hero', emoji: '🐈', title: 'ob1_title', sub: 'ob1_sub' },
  { img: 'pet-dog-hero', emoji: '🐕', title: 'ob2_title', sub: 'ob2_sub' },
  { img: 'pets-duo', emoji: '🐈🐕', title: 'ob3_title', sub: 'ob3_sub' },
]

export default function Onboarding() {
  const { t, go, lang, setLang } = useApp()
  const [i, setI] = useState(0)
  const last = i === SLIDES.length - 1
  const s = SLIDES[i]

  const next = () => (last ? go('pairing') : setI(i + 1))
  const prev = () => i > 0 && setI(i - 1)

  // свайп по картинке
  const sx = useRef(null)
  const onDown = (e) => (sx.current = e.clientX)
  const onUp = (e) => {
    if (sx.current == null) return
    const dx = e.clientX - sx.current
    if (dx < -40 && !last) setI(i + 1)
    if (dx > 40) prev()
    sx.current = null
  }

  const cycleLang = () => {
    const idx = LANGS.findIndex((l) => l.id === lang)
    setLang(LANGS[(idx + 1) % LANGS.length].id)
  }

  return (
    <div className="flex h-full w-full flex-col overflow-hidden bg-white">
      {/* голубой блок с облачным краем: занимает всё свободное место */}
      <div
        className="relative min-h-[230px] flex-1 bg-sky"
        style={{ touchAction: 'pan-y' }}
        onPointerDown={onDown}
        onPointerUp={onUp}
      >
        <CloudEdge className="absolute -bottom-[42px] left-0 z-[1] h-[46px] w-full" />

        <div className="absolute left-6 top-[calc(var(--top)+10px)] z-10 text-[30px] font-medium tracking-tight">
          Pet<span className="ml-0.5 bg-sky-deep/70 px-1">Safe</span>
        </div>
        <button
          onClick={cycleLang}
          className="absolute right-5 top-[calc(var(--top)+12px)] z-10 rounded-full bg-white/80 px-3 py-1.5 text-[13px] font-semibold active:scale-95"
        >
          {LANGS.find((l) => l.id === lang).short}
        </button>

        {/* белые лапки */}
        <PawOutline className="absolute right-6 top-[calc(var(--top)+58px)] h-20 w-20 rotate-[18deg]" width={3.2} />
        <PawOutline className="absolute right-24 top-[calc(var(--top)+40px)] h-12 w-12 -rotate-12 opacity-80" width={3.6} />
        <PawOutline className="absolute bottom-16 left-4 h-10 w-10 rotate-[-28deg] opacity-60" width={4} />

        <div key={i} className="fade-in absolute inset-x-0 bottom-[-34px] top-[calc(var(--top)+54px)] z-[2] flex items-center justify-center">
          <Photo
            name={s.img}
            emoji={s.emoji}
            emojiSize={150}
            className="float-y h-full max-h-[360px] w-full max-w-[360px] drop-shadow-[0_24px_30px_rgba(40,90,130,0.25)]"
          />
        </div>
      </div>

      {/* текст */}
      <div className="relative z-[3] shrink-0 px-7 pt-12">
        <div className="mb-4 flex gap-1.5">
          {SLIDES.map((_, k) => (
            <button
              key={k}
              onClick={() => setI(k)}
              aria-label={`slide ${k + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${k === i ? 'w-7 bg-ink' : 'w-2 bg-ink/15'}`}
            />
          ))}
        </div>
        <h1 key={`t${i}`} className="fade-in whitespace-pre-line text-[clamp(34px,6.2dvh,46px)] font-medium leading-[1.02] tracking-tight">
          {t(s.title)}
        </h1>
        <p key={`s${i}`} className="fade-in mt-3 max-w-[300px] text-[15px] leading-snug text-muted">
          {t(s.sub)}
        </p>
      </div>

      {/* кнопки */}
      <div className="flex shrink-0 items-center gap-3 px-6 pb-[max(28px,env(safe-area-inset-bottom))] pt-6">
        <button
          onClick={prev}
          aria-label="back"
          className={`grid h-[60px] w-[60px] shrink-0 place-items-center rounded-full bg-cloud transition active:scale-90 ${i === 0 ? 'opacity-50' : ''}`}
        >
          <ArrowLeft size={22} />
        </button>
        <SlidePill label={last ? t('lets_go') : t('next')} onDone={next} draggable={last} />
      </div>
    </div>
  )
}

/** Чёрная «таблетка» с голубым кружком: на последнем слайде её можно потянуть */
function SlidePill({ label, onDone, draggable }) {
  const ref = useRef(null)
  const [dx, setDx] = useState(0)
  const [dragging, setDragging] = useState(false)
  const drag = useRef(null)

  const max = () => (ref.current ? ref.current.offsetWidth - 60 : 200)

  const down = (e) => {
    if (!draggable) return
    drag.current = { x: e.clientX, moved: false }
    setDragging(true)
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const move = (e) => {
    if (!drag.current) return
    const d = Math.max(0, Math.min(max(), e.clientX - drag.current.x))
    if (d > 4) drag.current.moved = true
    setDx(d)
  }
  const up = () => {
    if (!drag.current) return
    const { moved } = drag.current
    drag.current = null
    setDragging(false)
    if (!moved || dx > max() * 0.6) {
      setDx(max())
      setTimeout(onDone, 180)
    } else setDx(0)
  }

  return (
    <div
      ref={ref}
      onClick={(e) => !e.target.closest('[data-knob]') && onDone()}
      className="relative flex h-[60px] flex-1 cursor-pointer select-none items-center rounded-full bg-ink p-1.5 text-white active:scale-[0.99]"
    >
      <span className="flex-1 pl-14 text-center text-[16px] font-medium">{label}</span>
      <span className="flex pr-4">
        {[0, 1, 2].map((k) => (
          <ChevronRight
            key={k}
            size={16}
            className="-ml-2"
            style={{ animation: `chevrons 1.4s ${k * 0.18}s infinite` }}
          />
        ))}
      </span>
      <span
        data-knob
        onClick={() => !draggable && onDone()}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        className="absolute left-1.5 top-1.5 grid h-12 w-12 touch-none place-items-center rounded-full bg-sky text-ink"
        style={{ transform: `translateX(${dx}px)`, transition: dragging ? 'none' : 'transform .3s cubic-bezier(.2,.8,.2,1)' }}
      >
        <HeartHandshake size={22} />
      </span>
    </div>
  )
}

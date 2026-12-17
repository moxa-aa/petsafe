import { useEffect, useState } from 'react'
import { ArrowLeft, Check, Loader2 } from 'lucide-react'
import { useApp } from '../store.jsx'
import { CircleBtn, Icon3D, PawOutline, Photo } from '../ui.jsx'

// Экран «Ошейник подключён» — по мотивам «Tido's Tracker Is Ready»
export default function Pairing() {
  const { t, go, pet, petName, petId, sim } = useApp()
  const [done, setDone] = useState(0)

  useEffect(() => {
    if (done >= 4) return
    const id = setTimeout(() => setDone((d) => d + 1), done === 0 ? 900 : 650)
    return () => clearTimeout(id)
  }, [done])

  const ready = done >= 4
  const rows = [
    { icon: 'signal', label: t('pair_bt') },
    { icon: 'location', label: t('pair_gps') },
    { icon: 'heart', label: t('pair_sensors') },
    { icon: 'battery', label: t('pair_battery', { v: sim.battery }) },
  ]

  return (
    <div className="flex h-full w-full flex-col overflow-hidden bg-gradient-to-b from-sky-soft via-white to-white">
      <div className="flex shrink-0 items-center justify-between px-5 pt-[calc(var(--top)+6px)]">
        <CircleBtn onClick={() => go('onboarding')} label="back">
          <ArrowLeft size={20} />
        </CircleBtn>
        <span className="rounded-full bg-white px-4 py-2 text-[13px] font-medium shadow-sm">PetSafe · {petName(petId)}</span>
        <span className="w-12" />
      </div>

      <div className="shrink-0 pt-3 text-center">
        <h1 className="whitespace-pre-line text-[clamp(30px,4.9dvh,38px)] font-medium leading-[1.05] tracking-tight">
          {ready ? t('pair_title') : t('pair_connecting')}
        </h1>
        <p className="mt-1.5 px-6 text-[15px] text-muted">{t('pair_sub', { name: petName(petId) })}</p>
      </div>

      {/* питомец на голубом облаке: растягивается под высоту экрана */}
      <div className="relative min-h-[150px] flex-1">
        <div className="absolute left-1/2 top-[12%] aspect-square h-[70%] max-h-[190px] -translate-x-1/2 rounded-full bg-sky/50" />
        {!ready && (
          <div
            className="absolute left-1/2 top-[12%] aspect-square h-[70%] max-h-[190px] -translate-x-1/2 rounded-full bg-sky"
            style={{ animation: 'pulse-ring 1.8s ease-out infinite' }}
          />
        )}
        <svg viewBox="0 0 390 110" preserveAspectRatio="none" className="absolute bottom-[-4px] left-0 h-[34%] max-h-[100px] w-full">
          <path
            fill="#a7d8f2"
            d="M0 70c20-28 52-30 74-14 14-30 56-36 78-10 20-26 64-28 86 0 22-22 60-16 74 10 26-14 60-6 78 18v36H0z"
          />
          <path fill="#c9e8f8" d="M0 96c30-20 60-18 84-4 26-22 70-22 96 0 28-20 72-18 98 2 28-16 74-14 112 4v16H0z" />
        </svg>
        {/* модуль ошейника с сигналом */}
        <div className="float-y absolute right-6 top-[6%] z-10 grid h-[68px] w-[68px] place-items-center rounded-[22px] bg-white shadow-[0_12px_30px_rgba(40,70,100,0.16)]">
          {!ready && (
            <span className="absolute inset-0 rounded-[22px] bg-mint-deep/30" style={{ animation: 'pulse-ring 1.6s ease-out infinite' }} />
          )}
          <Photo name="collar-module" emoji="📟" emojiSize={32} className="relative h-[54px] w-[54px]" />
        </div>
        <PawOutline className="absolute left-8 top-[8%] h-10 w-10 -rotate-12" stroke="#a7d8f2" width={4} />
        <PawOutline className="absolute left-14 top-[48%] h-8 w-8 rotate-12" stroke="#a7d8f2" width={4} />
        <Photo
          name={pet.img.sitting}
          emoji={pet.emoji}
          emojiSize={120}
          className="float-y absolute bottom-1 left-1/2 aspect-square h-[94%] max-h-[230px] -translate-x-1/2 drop-shadow-[0_18px_24px_rgba(40,90,130,0.25)]"
        />
      </div>

      {/* чек-лист */}
      <div className="mx-5 shrink-0 rounded-[28px] bg-white p-1.5 shadow-[0_10px_40px_rgba(40,70,100,0.1)]">
        {rows.map((r, k) => (
          <div key={k} className="flex items-center gap-3 rounded-2xl px-3 py-[clamp(4px,0.9dvh,8px)]">
            <Icon3D name={r.icon} size={30} />
            <span className={`flex-1 text-[14px] font-medium transition ${done > k ? 'text-ink' : 'text-muted'}`}>{r.label}</span>
            {done > k ? (
              <span className="pop-in grid h-6 w-6 place-items-center rounded-full bg-mint-deep text-white">
                <Check size={14} strokeWidth={3} />
              </span>
            ) : (
              <Loader2 size={18} className={`text-muted ${done === k ? 'animate-spin' : 'opacity-30'}`} />
            )}
          </div>
        ))}
      </div>

      <div className="shrink-0 px-5 pb-[max(24px,env(safe-area-inset-bottom))] pt-4">
        <button
          disabled={!ready}
          onClick={() => go('home')}
          className="h-[60px] w-full rounded-full bg-sky text-[17px] font-semibold text-ink transition active:scale-[0.98] disabled:opacity-40"
        >
          {t('start_tracking')}
        </button>
      </div>
    </div>
  )
}

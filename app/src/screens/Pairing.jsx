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
    <div className="relative h-full w-full overflow-hidden bg-gradient-to-b from-sky-soft via-white to-white">
      <div className="absolute inset-x-5 top-[calc(var(--top)+6px)] z-10 flex items-center justify-between">
        <CircleBtn onClick={() => go('onboarding')} label="back">
          <ArrowLeft size={20} />
        </CircleBtn>
        <span className="rounded-full bg-white px-4 py-2 text-[13px] font-medium shadow-sm">PetSafe · {petName(petId)}</span>
        <span className="w-12" />
      </div>

      <div className="absolute inset-x-0 top-[calc(var(--top)+78px)] text-center">
        <h1 className="whitespace-pre-line text-[38px] font-medium leading-[1.05] tracking-tight">
          {ready ? t('pair_title') : t('pair_connecting')}
        </h1>
        <p className="mt-2 text-[15px] text-muted">{t('pair_sub', { name: petName(petId) })}</p>
      </div>

      {/* питомец на голубом облаке */}
      <div className="absolute inset-x-0 top-[244px] h-[248px]">
        <div className="absolute left-1/2 top-[34px] h-[184px] w-[184px] -translate-x-1/2 rounded-full bg-sky/50" />
        {!ready && (
          <div
            className="absolute left-1/2 top-[34px] h-[184px] w-[184px] -translate-x-1/2 rounded-full bg-sky"
            style={{ animation: 'pulse-ring 1.8s ease-out infinite' }}
          />
        )}
        <svg viewBox="0 0 390 110" className="absolute bottom-[-6px] left-0 w-full">
          <path
            fill="#a7d8f2"
            d="M0 70c20-28 52-30 74-14 14-30 56-36 78-10 20-26 64-28 86 0 22-22 60-16 74 10 26-14 60-6 78 18v36H0z"
          />
          <path fill="#c9e8f8" d="M0 96c30-20 60-18 84-4 26-22 70-22 96 0 28-20 72-18 98 2 28-16 74-14 112 4v16H0z" />
        </svg>
        {/* модуль ошейника с сигналом */}
        <div className="float-y absolute right-7 top-[26px] z-10 grid h-[74px] w-[74px] place-items-center rounded-[24px] bg-white shadow-[0_12px_30px_rgba(40,70,100,0.16)]">
          {!ready && (
            <span className="absolute inset-0 rounded-[24px] bg-mint-deep/30" style={{ animation: 'pulse-ring 1.6s ease-out infinite' }} />
          )}
          <Photo name="collar-module" emoji="📟" emojiSize={34} className="relative h-[58px] w-[58px]" />
        </div>
        <PawOutline className="absolute left-8 top-6 h-10 w-10 -rotate-12" stroke="#a7d8f2" width={4} />
        <PawOutline className="absolute left-14 top-[120px] h-8 w-8 rotate-12" stroke="#a7d8f2" width={4} />
        <Photo
          name={pet.img.sitting}
          emoji={pet.emoji}
          emojiSize={130}
          className="float-y absolute bottom-2 left-1/2 h-[218px] w-[218px] -translate-x-1/2 drop-shadow-[0_18px_24px_rgba(40,90,130,0.25)]"
        />
      </div>

      {/* чек-лист */}
      <div className="absolute inset-x-5 top-[500px] rounded-[28px] bg-white p-2 shadow-[0_10px_40px_rgba(40,70,100,0.1)]">
        {rows.map((r, k) => (
          <div key={k} className="flex items-center gap-3 rounded-2xl px-3 py-2">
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

      <div className="absolute inset-x-5 bottom-[max(30px,env(safe-area-inset-bottom))]">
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

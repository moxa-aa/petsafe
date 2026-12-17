import { useEffect, useState } from 'react'
import {
  Heart, Thermometer, MapPin, Footprints, Moon, BatteryMedium, ShieldCheck, CircleCheck,
  TriangleAlert, Siren, Bell, Stethoscope, CalendarHeart, Radio, Volume2, Search, House,
  HeartPulse, UserRound, Signal, Wifi, BatteryFull, PawPrint, Phone, Map as MapIcon, X,
} from 'lucide-react'
import { useApp } from './store.jsx'
import { PETS } from './data.js'

const base = import.meta.env.BASE_URL
export const imgSrc = (name) => `${base}img/${name}.webp`

// ---------- картинки из Nano Banana с запасным вариантом ----------
const ICONS = {
  heart: { I: Heart, c: ['#ffd6df', '#ff7a95'] },
  thermometer: { I: Thermometer, c: ['#ffe2cf', '#ff9a5c'] },
  location: { I: MapPin, c: ['#d6efff', '#5fb6e8'] },
  activity: { I: Footprints, c: ['#ece0ff', '#a07ef0'] },
  sleep: { I: Moon, c: ['#e0e4ff', '#7c86e8'] },
  battery: { I: BatteryMedium, c: ['#d5f5e5', '#2fbf86'] },
  shield: { I: ShieldCheck, c: ['#d6efff', '#5fb6e8'] },
  'status-ok': { I: CircleCheck, c: ['#d5f5e5', '#2fbf86'] },
  warning: { I: TriangleAlert, c: ['#fff0c7', '#f2a516'] },
  sos: { I: Siren, c: ['#ffe3e3', '#ff5a5f'] },
  bell: { I: Bell, c: ['#fff0c7', '#f2a516'] },
  vet: { I: Stethoscope, c: ['#d5f5e5', '#2fbf86'] },
  calendar: { I: CalendarHeart, c: ['#fbe0f1', '#f08cc8'] },
  signal: { I: Radio, c: ['#d6efff', '#5fb6e8'] },
  sound: { I: Volume2, c: ['#ece0ff', '#a07ef0'] },
  search: { I: Search, c: ['#ffe3e3', '#ff5a5f'] },
  home: { I: House, c: ['#d6efff', '#5fb6e8'] },
}

/** 3D-иконка: ищет public/img/icon-<name>.png, если файла нет — рисует иконку lucide */
export function Icon3D({ name, size = 48, className = '' }) {
  const [failed, setFailed] = useState(false)
  const spec = ICONS[name] || ICONS.heart
  if (failed) {
    const { I, c } = spec
    return (
      <span
        className={`inline-grid place-items-center rounded-[30%] shadow-[inset_0_-3px_6px_rgba(0,0,0,0.08)] ${className}`}
        style={{ width: size, height: size, background: `linear-gradient(145deg, ${c[0]}, #fff)` }}
      >
        <I size={size * 0.52} color={c[1]} strokeWidth={2.2} fill={name === 'heart' ? c[1] : 'none'} />
      </span>
    )
  }
  return (
    <img
      src={imgSrc(`icon-${name}`)}
      alt=""
      draggable={false}
      onError={() => setFailed(true)}
      className={`object-contain drop-shadow-[0_8px_12px_rgba(0,0,0,0.08)] ${className}`}
      style={{ width: size, height: size }}
    />
  )
}

/** Фото питомца/продукта. Пока PNG нет — показывает эмодзи на мягком фоне */
export function Photo({ name, emoji = '🐾', className = '', style, emojiSize = 64 }) {
  const [failed, setFailed] = useState(false)
  if (failed)
    return (
      <div className={`grid place-items-center ${className}`} style={style}>
        <span style={{ fontSize: emojiSize, lineHeight: 1 }}>{emoji}</span>
      </div>
    )
  return (
    <img
      src={imgSrc(name)}
      alt=""
      draggable={false}
      onError={() => setFailed(true)}
      className={`object-contain select-none ${className}`}
      style={style}
    />
  )
}

/** Круглый аватар питомца */
export function PetAvatar({ petId, size = 48, ring = 'white', className = '' }) {
  const pet = PETS[petId]
  const [failed, setFailed] = useState(false)
  return (
    <div
      className={`relative shrink-0 overflow-hidden rounded-full bg-sky-soft grid place-items-center ${className}`}
      style={{ width: size, height: size, boxShadow: ring ? `0 0 0 3px ${ring}` : 'none' }}
    >
      {failed ? (
        <span style={{ fontSize: size * 0.55 }}>{pet.emoji}</span>
      ) : (
        <img
          src={imgSrc(pet.img.avatar)}
          alt=""
          onError={() => setFailed(true)}
          className="absolute inset-0 h-full w-full object-cover"
          style={{ transform: 'scale(1.3) translateY(8%)' }}
        />
      )}
    </div>
  )
}

// ---------- декор ----------
export function PawOutline({ className = '', stroke = 'white', width = 3 }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" stroke={stroke} strokeWidth={width}>
      <ellipse cx="16" cy="26" rx="6" ry="8" transform="rotate(-20 16 26)" />
      <ellipse cx="27" cy="14" rx="6" ry="8" transform="rotate(-6 27 14)" />
      <ellipse cx="40" cy="14" rx="6" ry="8" transform="rotate(8 40 14)" />
      <ellipse cx="50" cy="27" rx="6" ry="8" transform="rotate(22 50 27)" />
      <path d="M33 32c-10 0-17 11-17 17 0 5 4 8 8 8 4 0 6-2 9-2s5 2 9 2c4 0 8-3 8-8 0-6-7-17-17-17z" />
    </svg>
  )
}

/** Облачный край, как у голубого блока на первом экране примера */
export function CloudEdge({ color = '#a7d8f2', className = '' }) {
  return (
    <svg viewBox="0 0 390 70" preserveAspectRatio="none" className={className}>
      <path
        fill={color}
        d="M0 0h390v22c-14 0-22 14-38 14-12 0-18-12-32-12-16 0-20 28-44 28-20 0-24-22-42-22-16 0-20 30-46 30-24 0-28-26-46-26-16 0-20 18-36 18-14 0-18-14-32-14-16 0-22 18-40 18C18 56 10 40 0 40z"
      />
    </svg>
  )
}

// ---------- статус-бар iPhone ----------
function useClock() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 15000)
    return () => clearInterval(id)
  }, [])
  return `${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}`
}

export function StatusBar({ dark = false }) {
  const time = useClock()
  return (
    <div className={`phone-only absolute inset-x-0 top-0 z-40 flex h-[50px] items-center justify-between px-8 pt-1 text-[15px] font-semibold pointer-events-none ${dark ? 'text-white' : 'text-ink'}`}>
      <span className="w-14 text-center">{time}</span>
      <span className="flex items-center gap-1.5">
        <Signal size={16} strokeWidth={2.6} />
        <Wifi size={16} strokeWidth={2.6} />
        <BatteryFull size={22} strokeWidth={2} />
      </span>
    </div>
  )
}

// ---------- кнопки ----------
export function CircleBtn({ children, onClick, className = '', badge, label }) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      className={`relative grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-ink transition active:scale-90 ${className}`}
    >
      {children}
      {badge ? (
        <span className="absolute right-2.5 top-2.5 h-2.5 w-2.5 rounded-full bg-coral ring-2 ring-white" />
      ) : null}
    </button>
  )
}

export function LevelChip({ level, className = '' }) {
  const { t } = useApp()
  const cls = {
    ok: 'bg-mint text-mint-deep',
    warn: 'bg-amber text-amber-deep',
    danger: 'bg-coral-soft text-coral',
  }[level]
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${cls} ${className}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${level === 'ok' ? 'bg-mint-deep' : level === 'warn' ? 'bg-amber-deep' : 'bg-coral animate-pulse'}`} />
      {t(`lvl_${level}`)}
    </span>
  )
}

// ---------- нижнее меню (чёрная «таблетка») ----------
export function BottomNav() {
  const { screen, go, t } = useApp()
  const items = [
    { id: 'home', I: House, label: t('nav_home') },
    { id: 'map', I: MapIcon, label: t('nav_map') },
    { id: 'health', I: HeartPulse, label: t('nav_health') },
    { id: 'profile', I: UserRound, label: t('nav_profile') },
  ]
  return (
    <nav className="absolute inset-x-0 bottom-0 z-30 flex justify-center pb-[max(20px,env(safe-area-inset-bottom))] pointer-events-none">
      <div className="pointer-events-auto flex items-center gap-1.5 rounded-full bg-ink p-1.5 shadow-[0_12px_30px_rgba(20,20,20,0.3)]">
        {items.map(({ id, I, label }) => {
          const active = screen === id
          return (
            <button
              key={id}
              onClick={() => go(id)}
              aria-label={label}
              className={`grid h-[50px] w-[50px] place-items-center rounded-full transition-all duration-300 active:scale-90 ${
                active ? 'bg-sky text-ink' : 'text-white/80 hover:text-white'
              }`}
            >
              <I size={22} strokeWidth={2} />
            </button>
          )
        })}
      </div>
    </nav>
  )
}

// ---------- всплывающее уведомление (как push в iOS) ----------
export function PushBanner() {
  const { banner, setBanner, t, petName, go } = useApp()
  if (!banner) return null
  return (
    <div className="absolute inset-x-3 top-12 z-[60] slide-down" key={banner.id}>
      <button
        onClick={() => {
          setBanner(null)
          go('alerts')
        }}
        className="flex w-full items-center gap-3 rounded-[22px] bg-white/85 p-3 text-left shadow-[0_12px_40px_rgba(20,20,20,0.18)] backdrop-blur-xl"
      >
        <AppIcon size={40} />
        <span className="min-w-0 flex-1">
          <span className="flex items-center justify-between text-[11px] font-medium uppercase tracking-wide text-muted">
            PetSafe <span className="normal-case tracking-normal">{t('just_now')}</span>
          </span>
          <span className="block truncate text-[14px] font-semibold">
            {t(banner.key, { name: petName(banner.petId), ...banner.params })}
          </span>
          <span className="block truncate text-[12px] text-muted">
            {t(banner.desc, { name: petName(banner.petId), ...banner.params })}
          </span>
        </span>
      </button>
    </div>
  )
}

// ---------- окно экстренной тревоги ----------
export function EmergencyModal() {
  const { emergency, setEmergency, t, petName, go, setPetId, showToast, runScenario } = useApp()
  if (!emergency) return null
  const { petId, metric, value } = emergency
  const name = petName(petId)
  const title = t(`a_${metric}_danger`, { name, v: value })
  const desc = t(`a_${metric}_d`, { name, v: value, r: `${PETS[petId].hr.ok[0]}–${PETS[petId].hr.ok[1]}` })
  return (
    <div className="absolute inset-0 z-[70] flex items-end bg-ink/40 backdrop-blur-[3px] fade-in">
      <div className="sheet-up relative w-full rounded-t-[36px] bg-white px-6 pb-9 pt-4 text-center">
        <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-cloud" />
        <button
          onClick={() => setEmergency(null)}
          aria-label="close"
          className="absolute right-5 top-5 grid h-9 w-9 place-items-center rounded-full bg-cloud"
        >
          <X size={18} />
        </button>
        <div className="relative mx-auto mb-2 mt-2 grid h-32 w-32 place-items-center">
          <span className="absolute inset-3 rounded-full bg-coral/25" style={{ animation: 'pulse-ring 1.6s ease-out infinite' }} />
          <span className="absolute inset-0 rounded-full bg-coral-soft" />
          <Icon3D name="sos" size={86} className="relative shake" />
        </div>
        <div className="mb-1 flex items-center justify-center gap-2">
          <PetAvatar petId={petId} size={28} ring={false} />
          <span className="text-[13px] font-semibold uppercase tracking-wider text-coral">{t('alarm')}</span>
        </div>
        <h2 className="text-[26px] font-semibold leading-tight">{title}</h2>
        <p className="mx-auto mt-2 max-w-[290px] text-[14px] text-muted">{desc}</p>
        <div className="mt-6 grid gap-2.5">
          <button
            onClick={() => showToast(t('calling_vet'))}
            className="flex h-14 items-center justify-center gap-2 rounded-full bg-coral text-[16px] font-semibold text-white shadow-[0_10px_24px_rgba(255,90,95,0.35)] active:scale-[0.98]"
          >
            <Phone size={19} /> {t('call_vet')}
          </button>
          <button
            onClick={() => {
              setPetId(petId)
              setEmergency(null)
              go('map')
            }}
            className="flex h-14 items-center justify-center gap-2 rounded-full bg-ink text-[16px] font-semibold text-white active:scale-[0.98]"
          >
            <MapPin size={19} /> {t('show_on_map')}
          </button>
          <button
            onClick={() => runScenario(null, petId)}
            className="h-12 text-[15px] font-medium text-muted active:scale-[0.98]"
          >
            {t('im_here')}
          </button>
        </div>
      </div>
    </div>
  )
}

export function AppIcon({ size = 40 }) {
  const [failed, setFailed] = useState(false)
  if (failed)
    return (
      <span className="grid shrink-0 place-items-center rounded-xl bg-sky" style={{ width: size, height: size }}>
        <PawPrint size={size / 2} className="text-white" fill="white" />
      </span>
    )
  return (
    <img
      src={imgSrc('app-icon')}
      alt=""
      onError={() => setFailed(true)}
      className="shrink-0 rounded-[24%] object-cover"
      style={{ width: size, height: size }}
    />
  )
}

export function Toast() {
  const { toast } = useApp()
  if (!toast) return null
  return (
    <div key={toast.id} className="pointer-events-none absolute inset-x-0 bottom-28 z-[80] flex justify-center px-6 fade-in">
      <div className="rounded-full bg-ink px-5 py-3 text-center text-[14px] font-medium text-white shadow-xl">{toast.text}</div>
    </div>
  )
}

export function SectionHead({ title, action, onAction }) {
  return (
    <div className="mb-3 flex items-center justify-between">
      <h3 className="text-[19px] font-medium">{title}</h3>
      {action && (
        <button onClick={onAction} className="flex items-center gap-1 text-[13px] text-muted active:opacity-60">
          {action} <span className="text-[15px]">›</span>
        </button>
      )}
    </div>
  )
}


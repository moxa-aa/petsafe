import { useMemo } from 'react'
import { MapContainer, TileLayer, Circle, Marker } from 'react-leaflet'
import { MapPin, Bell, ChevronDown, Globe, ArrowUpRight, Plus } from 'lucide-react'
import { useApp } from '../store.jsx'
import { LANGS } from '../i18n.js'
import { HOME, PET_IDS, PETS, ZONE_RADIUS } from '../data.js'
import { CircleBtn, Icon3D, LevelChip, PetAvatar, SectionHead } from '../ui.jsx'
import { TILE_URL, ZONE_STYLE, petIcon, homeIcon, FlyTo } from '../map.jsx'

export const CARD_STYLE = {
  hr: { bg: 'bg-lilac', border: 'border-lilac-deep/40', icon: 'heart' },
  temp: { bg: 'bg-pink', border: 'border-pink-deep/40', icon: 'thermometer' },
  activity: { bg: 'bg-sky-soft', border: 'border-sky-deep/40', icon: 'activity' },
  sleep: { bg: 'bg-mint', border: 'border-mint-deep/30', icon: 'sleep' },
}

export function useMetricValues() {
  const { sim, t, n, status } = useApp()
  const sleepH = Math.floor(sim.sleepH)
  const sleepM = Math.round((sim.sleepH % 1) * 60)
  return {
    hr: { value: Math.round(sim.hr), unit: t('u_bpm'), level: status.hr },
    temp: { value: n(sim.temp, 1), unit: '°C', level: status.temp },
    activity: { value: n(sim.distanceKm, 1), unit: t('u_km'), level: 'ok', sub: t('active_min', { v: sim.activeMin }) },
    sleep: { value: t('u_h').length > 1 ? `${sleepH} ${t('u_h')} ${sleepM}` : `${sleepH}${t('u_h')} ${sleepM}`, unit: t('u_min'), level: 'ok' },
  }
}

export function distText(t, n, d) {
  return d >= 1000 ? `${n(d / 1000, 1)} ${t('u_km')}` : `${Math.round(d)} ${t('u_m')}`
}

export function placeKey(status) {
  if (status.dist < 40) return 'place_home'
  return { ok: 'place_zone', warn: 'place_border', danger: 'place_out' }[status.zone]
}

export default function Home() {
  const { t, n, go, lang, setLang, petId, setPetId, petName, status, sims, evaluate, alerts, setHealthMetric, showToast, sim } = useApp()
  const metrics = useMetricValues()
  const unread = alerts.some((a) => !a.read)
  const name = petName(petId)

  const cycleLang = () => {
    const idx = LANGS.findIndex((l) => l.id === lang)
    setLang(LANGS[(idx + 1) % LANGS.length].id)
  }

  const statusIcon = { ok: 'status-ok', warn: 'warning', danger: 'sos' }[status.overall]

  return (
    <div className="h-full overflow-y-auto no-scrollbar pb-32">
      {/* голубая шапка */}
      <header
        className={`rounded-b-[40px] px-5 pb-6 pt-[calc(var(--top)+6px)] transition-colors duration-500 ${
          status.overall === 'danger' ? 'bg-[#ffc9c9]' : status.overall === 'warn' ? 'bg-[#ffe6a8]' : 'bg-sky'
        }`}
      >
        <div className="flex items-center gap-3">
          <CircleBtn onClick={() => go('map')} label="map">
            <MapPin size={20} />
          </CircleBtn>
          <button onClick={() => go('map')} className="min-w-0 flex-1 text-left">
            <div className="truncate text-[12px] text-ink/55">{t('now')} · {t(placeKey(status))}</div>
            <div className="flex items-center gap-1 text-[16px] font-medium">
              <span className="truncate">{t('district')}</span>
              <ChevronDown size={16} className="shrink-0" />
            </div>
          </button>
          <CircleBtn onClick={cycleLang} label="language">
            <span className="flex flex-col items-center leading-none">
              <Globe size={16} />
              <span className="mt-0.5 text-[9px] font-bold">{LANGS.find((l) => l.id === lang).short}</span>
            </span>
          </CircleBtn>
          <CircleBtn onClick={() => go('alerts')} badge={unread} label="alerts">
            <Bell size={20} />
          </CircleBtn>
        </div>

        <h1 className="mt-6 whitespace-pre-line text-[38px] font-medium leading-[1.04] tracking-tight">
          {t(`title_${status.overall}`, { name })}
        </h1>

        <button
          onClick={() => go('health')}
          className="mt-5 flex h-[58px] w-full items-center gap-3 rounded-full bg-white pl-2 pr-5 text-left active:scale-[0.99]"
        >
          <Icon3D name={statusIcon} size={42} className={status.overall === 'danger' ? 'shake' : ''} />
          <span className="flex-1 truncate text-[15px] text-ink/80">{t(`status_${status.overall}`)}</span>
          <span className="text-[12px] text-muted">{t('updated_now')}</span>
        </button>
      </header>

      <div className="px-5 pt-6">
        {/* питомцы — как «Categories» */}
        <SectionHead title={t('my_pets')} action={t('view_all')} onAction={() => go('profile')} />
        <div className="no-scrollbar -mx-5 flex gap-2.5 overflow-x-auto px-5 pb-1">
          {PET_IDS.map((id) => {
            const active = id === petId
            const lvl = evaluate(PETS[id], sims[id]).overall
            return (
              <button
                key={id}
                onClick={() => setPetId(id)}
                className={`relative flex h-[56px] shrink-0 items-center gap-2.5 rounded-full pl-1.5 pr-5 text-[15px] font-medium transition active:scale-95 ${
                  active ? 'bg-ink text-white' : 'bg-cloud text-ink'
                }`}
              >
                <PetAvatar petId={id} size={44} ring={active ? '#141414' : '#f2f4f7'} />
                {petName(id)}
                {lvl !== 'ok' && (
                  <span className={`absolute right-2 top-2 h-2.5 w-2.5 rounded-full ${lvl === 'danger' ? 'bg-coral animate-pulse' : 'bg-amber-deep'}`} />
                )}
              </button>
            )
          })}
          <button
            onClick={() => showToast(t('coming_soon'))}
            className="flex h-[56px] shrink-0 items-center gap-2 rounded-full border-2 border-dashed border-ink/10 pl-2 pr-5 text-[15px] text-muted active:scale-95"
          >
            <span className="grid h-10 w-10 place-items-center rounded-full bg-cloud">
              <Plus size={18} />
            </span>
            {t('add')}
          </button>
        </div>

        {/* показатели — как «Best Selling Items» */}
        <div className="mt-6">
          <SectionHead title={t('vitals')} action={t('details')} onAction={() => go('health')} />
          <div className="grid grid-cols-2 gap-3">
            {['hr', 'temp', 'activity', 'sleep'].map((m) => {
              const st = CARD_STYLE[m]
              const v = metrics[m]
              return (
                <button
                  key={m}
                  onClick={() => {
                    setHealthMetric(m)
                    go('health')
                  }}
                  className={`relative rounded-[30px] border-2 p-1.5 text-left transition active:scale-[0.97] ${st.bg} ${st.border} ${
                    v.level === 'danger' ? '!border-coral' : ''
                  }`}
                >
                  <div className="px-2.5 pb-2 pt-2">
                    <div className="truncate pr-8 text-[14px] font-medium">{t(`m_${m}`)}</div>
                    <div className="mt-1">
                      <LevelChip level={v.level} className="!px-2 !py-0.5 !text-[10px]" />
                    </div>
                    <div className="mt-1.5 text-[21px] font-semibold leading-none tabular-nums">
                      {v.value} <span className="text-[12px] font-medium text-ink/55">{v.unit}</span>
                    </div>
                  </div>
                  <span className="absolute right-2.5 top-2.5 grid h-9 w-9 place-items-center rounded-full bg-white">
                    <ArrowUpRight size={18} />
                  </span>
                  <div className="grid h-[96px] place-items-center rounded-[24px] bg-white/85">
                    <Icon3D name={st.icon} size={74} className={m === 'hr' ? 'animate-pulse' : ''} />
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* карта — как в «Tido» */}
        <div className="mt-6">
          <SectionHead title={t('location')} action={t('nav_map')} onAction={() => go('map')} />
          <button onClick={() => go('map')} className="block w-full rounded-[30px] bg-cloud p-1.5 text-left active:scale-[0.99]">
            <div className="flex items-center gap-3 px-3 py-2.5">
              <Icon3D name={status.zone === 'ok' ? 'shield' : 'search'} size={40} />
              <div className="min-w-0 flex-1">
                <div className={`text-[15px] font-medium ${status.zone === 'danger' ? 'text-coral' : ''}`}>{t(placeKey(status))}</div>
                <div className="text-[12px] text-muted">{t('from_home', { v: distText(t, n, status.dist) })} · {t('safe_zone_r', { v: ZONE_RADIUS })}</div>
              </div>
            </div>
            <div className="pointer-events-none relative h-[150px] overflow-hidden rounded-[24px]">
              <MiniMap petId={petId} pos={sim.pos} level={status.zone} />
            </div>
          </button>
        </div>

        {/* баннер — как «free delivery coupons» */}
        <div className="mt-4 flex items-center gap-3 rounded-[26px] bg-cloud p-3">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white">
            <Icon3D name="calendar" size={30} />
          </span>
          <span className="flex-1 whitespace-pre-line text-[13px] leading-snug">{t('vet_banner')}</span>
          <button onClick={() => showToast(t('booked'))} className="rounded-full bg-sky px-4 py-2.5 text-[13px] font-semibold active:scale-95">
            {t('book')}
          </button>
        </div>
      </div>
    </div>
  )
}

function MiniMap({ petId, pos, level }) {
  const icon = useMemo(() => petIcon(petId, level, false, 44), [petId, level])
  return (
    <MapContainer
      center={pos}
      zoom={16}
      zoomControl={false}
      dragging={false}
      scrollWheelZoom={false}
      doubleClickZoom={false}
      touchZoom={false}
      keyboard={false}
      className="h-full w-full"
    >
      <TileLayer url={TILE_URL} />
      <Circle center={HOME} radius={ZONE_RADIUS} pathOptions={ZONE_STYLE} />
      <Marker position={HOME} icon={homeIcon} />
      <Marker position={pos} icon={icon} />
      <FlyTo pos={pos} zoom={16} deps={[petId, level]} />
    </MapContainer>
  )
}

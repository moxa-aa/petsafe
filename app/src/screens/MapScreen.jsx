import { useEffect, useMemo, useState } from 'react'
import { MapContainer, TileLayer, Circle, Marker, Polyline, useMap } from 'react-leaflet'
import { ChevronDown, LocateFixed, BatteryMedium, X } from 'lucide-react'
import { useApp } from '../store.jsx'
import { HOME, PET_IDS, ZONE_RADIUS } from '../data.js'
import { Icon3D, LevelChip, PetAvatar } from '../ui.jsx'
import { TILE_URL, TILE_ATTR, ZONE_STYLE, PATH_STYLE, petIcon, homeIcon, FlyTo, Follow } from '../map.jsx'
import { distText, placeKey } from './Home.jsx'

export default function MapScreen() {
  const { t, n, petId, setPetId, petName, sim, status, lostMode, setLostMode, showToast } = useApp()
  const [recenter, setRecenter] = useState(0)
  const icon = useMemo(() => petIcon(petId, status.zone, lostMode), [petId, status.zone, lostMode])
  const secs = (Math.floor(sim.updatedAt / 1000) % 3) + 1

  const switchPet = () => {
    const idx = PET_IDS.indexOf(petId)
    setPetId(PET_IDS[(idx + 1) % PET_IDS.length])
  }

  return (
    <div className="relative h-full w-full">
      <MapContainer center={sim.pos} zoom={16} zoomControl={false} className="absolute inset-0 z-0 h-full w-full">
        <TileLayer url={TILE_URL} attribution={TILE_ATTR} />
        <Circle center={HOME} radius={ZONE_RADIUS} pathOptions={ZONE_STYLE} />
        <Polyline positions={sim.path} pathOptions={PATH_STYLE} />
        <Marker position={HOME} icon={homeIcon} />
        <Marker position={sim.pos} icon={icon} />
        <FlyTo pos={sim.pos} zoom={16} deps={[petId, recenter]} />
        <Follow pos={sim.pos} on={lostMode || status.zone !== 'ok'} />
        <FixSize />
      </MapContainer>

      {/* шапка */}
      <div className="absolute inset-x-4 top-[calc(var(--top)+4px)] z-10">
        <button
          onClick={switchPet}
          className="flex w-full items-center gap-3 rounded-[28px] bg-white p-2 pr-3 text-left shadow-[0_10px_30px_rgba(20,20,20,0.12)] active:scale-[0.99]"
        >
          <PetAvatar petId={petId} size={46} ring="#dff1fb" />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1 text-[16px] font-semibold">
              {petName(petId)} <ChevronDown size={15} />
            </div>
            <div className="flex items-center gap-1.5 text-[12px] text-muted">
              <span className="h-2 w-2 rounded-full bg-mint-deep" /> {t('online')}
            </div>
          </div>
          <span className="flex items-center gap-1 rounded-full bg-cloud px-2.5 py-1.5 text-[12px] font-semibold">
            <BatteryMedium size={15} className="text-mint-deep" /> {sim.battery}%
          </span>
        </button>

        {lostMode && (
          <div className="fade-in mt-2 flex items-center gap-3 rounded-[22px] bg-coral p-3 text-white shadow-lg">
            <span className="relative grid h-9 w-9 shrink-0 place-items-center">
              <span className="absolute inset-0 rounded-full bg-white/40" style={{ animation: 'pulse-ring 1.4s infinite' }} />
              <span className="h-3 w-3 rounded-full bg-white" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="text-[14px] font-semibold">{t('lost_on')}</div>
              <div className="text-[11px] leading-tight text-white/85">{t('lost_desc')}</div>
            </div>
            <button onClick={() => setLostMode(false)} aria-label="off" className="grid h-8 w-8 place-items-center rounded-full bg-white/20">
              <X size={16} />
            </button>
          </div>
        )}
      </div>

      {/* нижняя панель */}
      <div className="sheet-up absolute inset-x-0 bottom-0 z-10 rounded-t-[36px] bg-white px-5 pb-[calc(96px+env(safe-area-inset-bottom))] pt-3 shadow-[0_-10px_40px_rgba(20,20,20,0.1)]">
        <button
          onClick={() => setRecenter((r) => r + 1)}
          aria-label="recenter"
          className="absolute -top-16 right-4 grid h-12 w-12 place-items-center rounded-full bg-white shadow-[0_8px_20px_rgba(20,20,20,0.15)] active:scale-90"
        >
          <LocateFixed size={20} />
        </button>
        <div className="mx-auto mb-4 h-1.5 w-11 rounded-full bg-cloud" />
        <div className="flex items-center gap-3">
          <Icon3D name={status.zone === 'ok' ? 'location' : 'search'} size={48} />
          <div className="min-w-0 flex-1">
            <div className={`text-[21px] font-semibold leading-tight ${status.zone === 'danger' ? 'text-coral' : ''}`}>
              {t(placeKey(status))}
            </div>
            <div className="text-[13px] text-muted">{t('updated_ago', { v: secs })}</div>
          </div>
          <LevelChip level={status.zone} />
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2">
          <Stat label={t('from_home', { v: '' }).trim()} value={distText(t, n, status.dist)} />
          <Stat label={t('today')} value={`${n(sim.distanceKm, 1)} ${t('u_km')}`} />
          <Stat label={t('zone')} value={`${ZONE_RADIUS} ${t('u_m')}`} />
        </div>

        <div className="mt-4 flex gap-2.5">
          <button
            onClick={() => showToast(t('call_pet_toast'))}
            className="flex h-14 flex-1 items-center justify-center gap-2 rounded-full bg-cloud text-[15px] font-semibold active:scale-[0.98]"
          >
            <Icon3D name="sound" size={28} /> {t('call_pet')}
          </button>
          <button
            onClick={() => setLostMode(!lostMode)}
            className={`flex h-14 flex-[1.4] items-center justify-center gap-2 rounded-full text-[15px] font-semibold active:scale-[0.98] ${
              lostMode ? 'bg-ink text-white' : 'bg-coral text-white shadow-[0_10px_24px_rgba(255,90,95,0.35)]'
            }`}
          >
            {lostMode ? t('turn_off') : t('lost_pet')}
          </button>
        </div>
      </div>
    </div>
  )
}

function Stat({ label, value }) {
  return (
    <div className="rounded-[20px] bg-cloud px-3 py-2.5">
      <div className="truncate text-[11px] text-muted first-letter:uppercase">{label}</div>
      <div className="mt-0.5 text-[16px] font-semibold tabular-nums">{value}</div>
    </div>
  )
}

// Leaflet иногда неверно считает размер внутри анимированного контейнера
function FixSize() {
  const map = useMap()
  useEffect(() => {
    const id = setTimeout(() => map.invalidateSize(), 450)
    return () => clearTimeout(id)
  }, [map])
  return null
}

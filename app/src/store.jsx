import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { translate, fmtNum } from './i18n.js'
import {
  HOME, PETS, PET_IDS, TEMP_RULES, ZONE_RADIUS, LEVEL_RANK,
  distanceM, levelOf, offsetM, worst, zoneLevel,
} from './data.js'

const Ctx = createContext(null)
export const useApp = () => useContext(Ctx)

const TICK_MS = 1000

// ---------- начальное состояние питомца ----------
function initialSim(pet) {
  // небольшой «маршрут прогулки», чтобы на карте сразу был след
  const path = []
  for (let i = 0; i < 28; i++) {
    const a = (i / 28) * Math.PI * 2
    path.push(offsetM(pet.start, Math.cos(a) * 70 + Math.sin(a * 3) * 15, Math.sin(a) * 45))
  }
  const pos = path[path.length - 1]
  return {
    hr: pet.hr.base,
    temp: TEMP_RULES.base,
    pos,
    path,
    battery: pet.battery,
    activeMin: pet.activeMin,
    distanceKm: pet.distanceKm,
    sleepH: pet.sleepH,
    updatedAt: Date.now(),
  }
}

export function evaluate(pet, sim) {
  const dist = distanceM(HOME, sim.pos)
  const hr = levelOf(sim.hr, pet.hr.ok, pet.hr.warn)
  const temp = levelOf(sim.temp, TEMP_RULES.ok, TEMP_RULES.warn)
  const zone = zoneLevel(dist)
  return { hr, temp, zone, dist, overall: worst(hr, temp, zone) }
}

const rand = (a, b) => a + Math.random() * (b - a)

function step(pet, sim, scenario) {
  const next = { ...sim, updatedAt: Date.now() }

  // пульс
  const hrTarget = scenario === 'tachy' ? pet.hr.tachy : pet.hr.base
  next.hr = sim.hr + (hrTarget - sim.hr) * 0.22 + rand(-4, 4)

  // температура
  const tTarget = scenario === 'fever' ? TEMP_RULES.fever : TEMP_RULES.base
  next.temp = sim.temp + (tTarget - sim.temp) * 0.22 + rand(-0.03, 0.03)

  // движение
  const dHome = distanceM(HOME, sim.pos)
  let dx, dy
  if (scenario === 'escape' && dHome < 460) {
    // уходит от дома
    const [lat, lng] = sim.pos
    let vx = (lng - HOME[1]) * 111320 * Math.cos((lat * Math.PI) / 180)
    let vy = lat - HOME[0]
    vy *= 111320
    const len = Math.hypot(vx, vy) || 1
    dx = (vx / len) * 26 + rand(-5, 5)
    dy = (vy / len) * 26 + rand(-5, 5)
  } else if (scenario !== 'escape' && dHome > ZONE_RADIUS * 0.95) {
    // возвращается к своей обычной точке
    const dStart = distanceM(pet.start, sim.pos)
    const [lat, lng] = sim.pos
    const vx = (pet.start[1] - lng) * 111320 * Math.cos((lat * Math.PI) / 180)
    const vy = (pet.start[0] - lat) * 111320
    const len = Math.hypot(vx, vy) || 1
    const sp = Math.min(30, dStart)
    dx = (vx / len) * sp
    dy = (vy / len) * sp
  } else if (scenario === 'escape') {
    dx = rand(-3, 3)
    dy = rand(-3, 3)
  } else {
    // спокойная прогулка рядом со своей точкой
    const dStart = distanceM(pet.start, sim.pos)
    const ang = rand(0, Math.PI * 2)
    const sp = rand(1, 5)
    dx = Math.cos(ang) * sp
    dy = Math.sin(ang) * sp
    if (dStart > 60) {
      const [lat, lng] = sim.pos
      dx += (pet.start[1] - lng) * 111320 * 0.08
      dy += (pet.start[0] - lat) * 111320 * 0.08
    }
  }
  next.pos = offsetM(sim.pos, dx, dy)
  const moved = Math.hypot(dx, dy)
  next.distanceKm = sim.distanceKm + moved / 1000
  if (moved > 2 && Math.random() < 0.2) next.activeMin = sim.activeMin + 1
  next.path = [...sim.path.slice(-60), next.pos]
  if (Math.random() < 0.004) next.battery = Math.max(5, sim.battery - 1)
  return next
}

// короткий сигнал тревоги
function beep() {
  try {
    const AC = window.AudioContext || window.webkitAudioContext
    const ctx = new AC()
    ;[0, 0.28].forEach((t, i) => {
      const o = ctx.createOscillator()
      const g = ctx.createGain()
      o.type = 'sine'
      o.frequency.value = i ? 660 : 880
      g.gain.setValueAtTime(0.0001, ctx.currentTime + t)
      g.gain.exponentialRampToValueAtTime(0.25, ctx.currentTime + t + 0.02)
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + t + 0.24)
      o.connect(g).connect(ctx.destination)
      o.start(ctx.currentTime + t)
      o.stop(ctx.currentTime + t + 0.26)
    })
    setTimeout(() => ctx.close(), 800)
  } catch {
    /* звук не обязателен */
  }
}

function seedAlerts() {
  const at = (daysAgo, h, m) => {
    const d = new Date()
    d.setDate(d.getDate() - daysAgo)
    d.setHours(h, m, 0, 0)
    return d.getTime()
  }
  return [
    { id: 's1', key: 'a_zone_back', desc: 'a_zone_back_d', petId: 'simba', kind: 'location', level: 'ok', icon: 'shield', ts: at(0, 14, 20), read: false },
    { id: 's2', key: 'a_battery', desc: 'a_battery_d', petId: 'badi', kind: 'device', level: 'warn', icon: 'battery', ts: at(0, 11, 5), read: false },
    { id: 's3', key: 'a_hr_play', desc: 'a_hr_play_d', petId: 'simba', kind: 'health', level: 'warn', icon: 'heart', ts: at(1, 18, 40), read: true },
    { id: 's4', key: 'a_vet', desc: 'a_vet_d', petId: 'simba', kind: 'health', level: 'ok', icon: 'calendar', ts: at(1, 9, 0), read: true },
  ]
}

export function AppProvider({ children }) {
  const [lang, setLangState] = useState(() => localStorage.getItem('petsafe-lang') || 'ru')
  const [screen, setScreen] = useState('onboarding')
  const [petId, setPetId] = useState('simba')
  const [healthMetric, setHealthMetric] = useState('hr')
  const [sims, setSims] = useState(() => Object.fromEntries(PET_IDS.map((id) => [id, initialSim(PETS[id])])))
  const [scenarios, setScenarios] = useState({})
  const [alerts, setAlerts] = useState(seedAlerts)
  const [banner, setBanner] = useState(null)
  const [emergency, setEmergency] = useState(null)
  const [toast, setToast] = useState(null)
  const [lostMode, setLostMode] = useState(false)
  const [notif, setNotif] = useState({ health: true, zone: true, battery: true })

  const simsRef = useRef(sims)
  const scenariosRef = useRef(scenarios)
  const levelsRef = useRef({})
  const notifRef = useRef(notif)
  const langRef = useRef(lang)
  useEffect(() => {
    scenariosRef.current = scenarios
    notifRef.current = notif
    langRef.current = lang
  }, [scenarios, notif, lang])

  const t = useCallback((key, params) => translate(lang, key, params), [lang])
  const n = useCallback((v, d) => fmtNum(lang, v, d), [lang])
  const petName = useCallback((id) => PETS[id].name[lang], [lang])

  const setLang = (l) => {
    setLangState(l)
    localStorage.setItem('petsafe-lang', l)
    document.documentElement.lang = l
  }

  const showToast = useCallback((text) => {
    setToast({ text, id: Math.random() })
  }, [])
  useEffect(() => {
    if (!toast) return
    const id = setTimeout(() => setToast(null), 2600)
    return () => clearTimeout(id)
  }, [toast])

  useEffect(() => {
    if (!banner) return
    const id = setTimeout(() => setBanner(null), 4500)
    return () => clearTimeout(id)
  }, [banner])

  const pushAlert = useCallback((a) => {
    const alert = { id: Math.random().toString(36).slice(2), ts: Date.now(), read: false, ...a }
    setAlerts((list) => [alert, ...list].slice(0, 30))
    if (a.level !== 'danger') setBanner(alert)
  }, [])

  // ---------- главный цикл симуляции ----------
  useEffect(() => {
    const id = setInterval(() => {
      const prev = simsRef.current
      const next = {}
      for (const pid of PET_IDS) next[pid] = step(PETS[pid], prev[pid], scenariosRef.current[pid])
      simsRef.current = next
      setSims(next)

      // переходы между уровнями → уведомления и тревога
      for (const pid of PET_IDS) {
        const pet = PETS[pid]
        const ev = evaluate(pet, next[pid])
        const old = levelsRef.current[pid] || { hr: 'ok', temp: 'ok', zone: 'ok', overall: 'ok' }
        const L = langRef.current
        const distTxt = ev.dist >= 1000 ? `${fmtNum(L, ev.dist / 1000, 1)} ${translate(L, 'u_km')}` : `${Math.round(ev.dist)} ${translate(L, 'u_m')}`
        let danger = null

        for (const m of ['hr', 'temp', 'zone']) {
          if (LEVEL_RANK[ev[m]] <= LEVEL_RANK[old[m]]) continue
          const kind = m === 'zone' ? 'location' : 'health'
          if (m === 'zone' ? !notifRef.current.zone : !notifRef.current.health) continue
          const lvl = ev[m]
          const value =
            m === 'hr' ? Math.round(next[pid].hr) : m === 'temp' ? fmtNum(L, next[pid].temp, 1) : distTxt
          const a = {
            key: `a_${m}_${lvl}`,
            desc: `a_${m}_d`,
            params: { v: value, r: `${pet.hr.ok[0]}–${pet.hr.ok[1]}` },
            petId: pid,
            kind,
            level: lvl,
            icon: m === 'hr' ? 'heart' : m === 'temp' ? 'thermometer' : lvl === 'danger' ? 'search' : 'location',
          }
          pushAlert(a)
          if (lvl === 'danger') danger = { petId: pid, metric: m, value }
        }
        if (ev.overall === 'ok' && old.overall !== 'ok') {
          pushAlert({ key: 'a_normal', desc: 'a_normal_d', petId: pid, kind: 'health', level: 'ok', icon: 'status-ok' })
        }
        if (danger) {
          setEmergency(danger)
          beep()
          navigator.vibrate?.([250, 120, 250])
        }
        levelsRef.current[pid] = ev
      }
    }, TICK_MS)
    return () => clearInterval(id)
  }, [pushAlert])

  const runScenario = useCallback(
    (sc, pid = petId) => {
      setScenarios((s) => ({ ...s, [pid]: sc }))
      if (!sc) {
        setEmergency(null)
        setLostMode(false)
      }
    },
    [petId],
  )

  const go = useCallback((s) => setScreen(s), [])

  const value = useMemo(
    () => ({
      lang, setLang, t, n, petName,
      screen, go,
      petId, setPetId, pet: PETS[petId],
      healthMetric, setHealthMetric,
      sims, sim: sims[petId], status: evaluate(PETS[petId], sims[petId]), evaluate,
      scenarios, runScenario,
      alerts, setAlerts, pushAlert,
      banner, setBanner,
      emergency, setEmergency,
      toast, showToast,
      lostMode, setLostMode,
      notif, setNotif,
    }),
    [lang, t, n, petName, screen, go, petId, healthMetric, sims, scenarios, runScenario, alerts, pushAlert, banner, emergency, toast, showToast, lostMode, notif],
  )

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

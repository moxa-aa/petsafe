import { useEffect, useState } from 'react'
import { useApp } from './store.jsx'
import { AppIcon, BottomNav, EmergencyModal, PushBanner, StatusBar, Toast, imgSrc } from './ui.jsx'
import Onboarding from './screens/Onboarding.jsx'
import Pairing from './screens/Pairing.jsx'
import Home from './screens/Home.jsx'
import MapScreen from './screens/MapScreen.jsx'
import Health from './screens/Health.jsx'
import Alerts from './screens/Alerts.jsx'
import Profile from './screens/Profile.jsx'

const SCREENS = { onboarding: Onboarding, pairing: Pairing, home: Home, map: MapScreen, health: Health, alerts: Alerts, profile: Profile }
const WITH_NAV = ['home', 'map', 'health', 'profile']

const MOBILE_QUERY = '(max-width: 519px)'

// телефон: приложение во весь экран; компьютер: рамка iPhone
function useIsMobile() {
  const [m, setM] = useState(() => window.matchMedia(MOBILE_QUERY).matches)
  useEffect(() => {
    const mq = window.matchMedia(MOBILE_QUERY)
    const on = () => setM(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return m
}

// масштаб рамки телефона под высоту экрана ноутбука/проектора
function usePhoneScale() {
  const calc = () => Math.min(1, (window.innerHeight - 32) / 864)
  const [s, setS] = useState(calc)
  useEffect(() => {
    const on = () => setS(calc())
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [])
  return s
}

function ScreenLayers({ framed }) {
  const { screen } = useApp()
  const Screen = SCREENS[screen]
  return (
    <>
      {framed && (
        <>
          <div className="absolute left-1/2 top-[11px] z-50 h-[34px] w-[120px] -translate-x-1/2 rounded-full bg-black" />
          <StatusBar />
        </>
      )}
      <div key={screen} className="screen-in absolute inset-0">
        <Screen />
      </div>
      {WITH_NAV.includes(screen) && <BottomNav />}
      <PushBanner />
      <EmergencyModal />
      <Toast />
      {framed && (
        <div className="pointer-events-none absolute bottom-2 left-1/2 z-[90] h-[5px] w-[134px] -translate-x-1/2 rounded-full bg-ink/90" />
      )}
    </>
  )
}

export default function App() {
  const { t, runScenario } = useApp()
  const mobile = useIsMobile()
  const scale = usePhoneScale()

  // горячие клавиши для защиты: 1 — жар, 2 — пульс, 3 — побег, 0 — норма
  useEffect(() => {
    const on = (e) => {
      if (e.target.tagName === 'INPUT') return
      const map = { 1: 'fever', 2: 'tachy', 3: 'escape', 0: null }
      if (e.key in map) runScenario(map[e.key])
    }
    window.addEventListener('keydown', on)
    return () => window.removeEventListener('keydown', on)
  }, [runScenario])

  if (mobile) {
    return (
      <div className="phone-screen fixed inset-0 overflow-hidden bg-white">
        <ScreenLayers framed={false} />
      </div>
    )
  }

  return (
    <div className="flex min-h-full w-full items-center justify-center gap-20">
      {/* подпись слева — только на широком экране */}
      <aside className="hidden max-w-[340px] xl:block">
        <div className="mb-6 flex items-center gap-3">
          <AppIcon size={52} />
          <span className="text-[28px] font-semibold tracking-tight">
            Pet<span className="rounded-md bg-sky px-1">Safe</span>
          </span>
        </div>
        <h1 className="whitespace-pre-line text-[44px] font-medium leading-[1.05] tracking-tight">{t('caption_title')}</h1>
        <p className="mt-5 text-[17px] leading-relaxed text-muted">{t('caption_sub')}</p>
        <div className="mt-8 flex items-center gap-4 rounded-3xl bg-white/70 p-4 backdrop-blur">
          <img src={imgSrc('qr')} alt="QR" className="h-[112px] w-[112px] shrink-0 rounded-2xl bg-white p-1.5" />
          <div className="text-[14px] leading-snug text-ink/70">
            <b className="text-[16px] text-ink">{t('scan_title')}</b>
            <br />
            {t('scan_sub')}
            <div className="mt-1.5 text-[12px] text-muted">moxa-aa.github.io/petsafe</div>
          </div>
        </div>
        <div className="mt-3 rounded-3xl bg-white/50 p-4 text-[13px] leading-relaxed text-ink/70 backdrop-blur">
          <b className="text-ink">Pet helpers</b> · TISA MBA 2026
          <br />
          Мирходжаева Сафина, Эркинова Солиха, Хуршудян Натэлла, Нариманов Камрон
        </div>
      </aside>

      {/* телефон */}
      <div style={{ width: 390 * scale, height: 844 * scale }} className="shrink-0">
        <div className="origin-top-left" style={{ transform: `scale(${scale})`, width: 390, height: 844 }}>
          <div className="relative h-[844px] w-[390px] rounded-[60px] bg-white p-[11px] shadow-[0_40px_80px_-20px_rgba(40,70,100,0.35),0_0_0_1.5px_#dfe5ea]">
            <div className="phone-screen framed relative h-full w-full overflow-hidden rounded-[50px] bg-white">
              <ScreenLayers framed />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

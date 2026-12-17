import { useEffect, useState } from 'react'
import { PawPrint } from 'lucide-react'
import { useApp } from './store.jsx'
import { BottomNav, EmergencyModal, PushBanner, StatusBar, Toast } from './ui.jsx'
import Onboarding from './screens/Onboarding.jsx'
import Pairing from './screens/Pairing.jsx'
import Home from './screens/Home.jsx'
import MapScreen from './screens/MapScreen.jsx'
import Health from './screens/Health.jsx'
import Alerts from './screens/Alerts.jsx'
import Profile from './screens/Profile.jsx'

const SCREENS = { onboarding: Onboarding, pairing: Pairing, home: Home, map: MapScreen, health: Health, alerts: Alerts, profile: Profile }
const WITH_NAV = ['home', 'map', 'health', 'profile']
const BLUE_TOP = ['onboarding', 'home']

// масштаб рамки телефона под высоту экрана ноутбука/проектора
function usePhoneScale() {
  const calc = () => (window.innerWidth < 520 ? 1 : Math.min(1, (window.innerHeight - 32) / 864))
  const [s, setS] = useState(calc)
  useEffect(() => {
    const on = () => setS(calc())
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [])
  return s
}

export default function App() {
  const { screen, t, runScenario } = useApp()
  const scale = usePhoneScale()
  const Screen = SCREENS[screen]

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

  return (
    <div className="flex min-h-full w-full items-center justify-center gap-20 max-[519px]:block">
      {/* подпись слева — только на широком экране */}
      <aside className="hidden max-w-[340px] xl:block">
        <div className="mb-6 flex items-center gap-3">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-sky-deep">
            <PawPrint className="text-white" fill="white" size={24} />
          </span>
          <span className="text-[28px] font-semibold tracking-tight">
            Pet<span className="rounded-md bg-sky px-1">Safe</span>
          </span>
        </div>
        <h1 className="whitespace-pre-line text-[44px] font-medium leading-[1.05] tracking-tight">{t('caption_title')}</h1>
        <p className="mt-5 text-[17px] leading-relaxed text-muted">{t('caption_sub')}</p>
        <div className="mt-8 rounded-3xl bg-white/60 p-5 text-[14px] leading-relaxed text-ink/70 backdrop-blur">
          <b className="text-ink">Pet helpers</b> · TISA MBA 2026
          <br />
          Мирходжаева Сафина, Эркинова Солиха, Хуршудян Натэлла, Нариманов Камрон
        </div>
      </aside>

      {/* телефон */}
      <div style={{ width: 390 * scale, height: 844 * scale }} className="shrink-0 max-[519px]:!h-[100dvh] max-[519px]:!w-full">
        <div
          className="origin-top-left max-[519px]:!transform-none max-[519px]:h-full"
          style={{ transform: `scale(${scale})`, width: 390, height: 844 }}
        >
          <div className="relative h-[844px] w-[390px] rounded-[60px] bg-white p-[11px] shadow-[0_40px_80px_-20px_rgba(40,70,100,0.35),0_0_0_1.5px_#dfe5ea] max-[519px]:h-full max-[519px]:w-full max-[519px]:rounded-none max-[519px]:p-0 max-[519px]:shadow-none">
            <div className="phone-screen relative h-full w-full overflow-hidden rounded-[50px] bg-white max-[519px]:rounded-none">
              {/* Dynamic Island */}
              <div className="phone-only absolute left-1/2 top-[11px] z-50 h-[34px] w-[120px] -translate-x-1/2 rounded-full bg-black" />
              <StatusBar dark={false} key={BLUE_TOP.includes(screen) ? 'b' : 'w'} />

              <div key={screen} className="screen-in absolute inset-0">
                <Screen />
              </div>

              {WITH_NAV.includes(screen) && <BottomNav />}
              <PushBanner />
              <EmergencyModal />
              <Toast />

              {/* полоска «домой» */}
              <div className="phone-only pointer-events-none absolute bottom-2 left-1/2 z-[90] h-[5px] w-[134px] -translate-x-1/2 rounded-full bg-ink/90" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

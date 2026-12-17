import { Flame, HeartPulse, Footprints, RotateCcw, Play } from 'lucide-react'
import { useApp } from '../store.jsx'
import { LANGS } from '../i18n.js'
import { PET_IDS, ZONE_RADIUS } from '../data.js'
import { CloudEdge, Icon3D, PawOutline, PetAvatar, Photo } from '../ui.jsx'

export default function Profile() {
  const { t, n, lang, setLang, pet, petId, setPetId, petName, sim, notif, setNotif, runScenario, scenarios, go } = useApp()
  const age = pet.age.years ? t('years', { v: pet.age.years }) : t('months', { v: pet.age.months })
  const active = scenarios[petId]

  const demo = [
    { id: 'fever', label: t('d_fever'), I: Flame, key: '1' },
    { id: 'tachy', label: t('d_tachy'), I: HeartPulse, key: '2' },
    { id: 'escape', label: t('d_escape'), I: Footprints, key: '3' },
  ]

  return (
    <div className="h-full overflow-y-auto no-scrollbar pb-32">
      {/* голубая шапка с питомцем */}
      <div className="relative h-[300px] bg-sky">
        <CloudEdge className="absolute -bottom-[56px] left-0 h-[60px] w-full" />
        <PawOutline className="absolute right-6 top-[calc(var(--top)+16px)] h-16 w-16 rotate-12" width={3.4} />
        <PawOutline className="absolute left-6 top-[calc(var(--top)+80px)] h-10 w-10 -rotate-12 opacity-70" width={4} />
        <div className="absolute left-6 top-[calc(var(--top)+8px)]">
          <div className="text-[13px] text-ink/55">{t('owner')}</div>
          <div className="text-[30px] font-medium leading-tight">{t('profile')}</div>
        </div>
        <Photo
          name={pet.img.sitting}
          emoji={pet.emoji}
          emojiSize={120}
          className="absolute bottom-[-40px] left-1/2 h-[230px] w-[230px] -translate-x-1/2 drop-shadow-[0_18px_24px_rgba(40,90,130,0.25)]"
        />
      </div>

      <div className="px-5 pt-16">
        <div className="text-center">
          <h1 className="text-[30px] font-medium leading-none">{petName(petId)}</h1>
          <div className="mt-3 flex justify-center gap-2">
            {PET_IDS.map((id) => (
              <button
                key={id}
                onClick={() => setPetId(id)}
                className={`rounded-full p-0.5 transition ${id === petId ? 'ring-2 ring-ink' : 'opacity-60'}`}
                aria-label={petName(id)}
              >
                <PetAvatar petId={id} size={36} ring={false} />
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 grid grid-cols-4 gap-2">
          {[
            [t('age'), age],
            [t('weight'), `${n(pet.weight, 1)} ${t('u_kg')}`],
            [t('sex'), t('male')],
            [t('battery'), `${sim.battery}%`],
          ].map(([k, v]) => (
            <div key={k} className="rounded-[20px] bg-cloud px-1 py-3 text-center">
              <div className="text-[11px] text-muted">{k}</div>
              <div className="mt-0.5 truncate text-[13px] font-semibold">{v}</div>
            </div>
          ))}
        </div>
        <div className="mt-2 rounded-[20px] bg-cloud px-4 py-3 text-[13px]">
          <span className="text-muted">{t('breed')}:</span> <b className="font-semibold">{pet.breed[lang]}</b>
        </div>

        {/* язык */}
        <Section title={t('language')}>
          <div className="grid grid-cols-3 gap-1 rounded-full bg-cloud p-1">
            {LANGS.map((l) => (
              <button
                key={l.id}
                onClick={() => setLang(l.id)}
                className={`h-11 rounded-full text-[14px] font-medium transition ${lang === l.id ? 'bg-ink text-white' : ''}`}
              >
                {l.label}
              </button>
            ))}
          </div>
        </Section>

        {/* уведомления */}
        <Section title={t('notif_settings')}>
          <div className="rounded-[26px] bg-cloud p-1.5">
            {[
              ['health', 'heart', t('n_health')],
              ['zone', 'shield', t('n_zone')],
              ['battery', 'battery', t('n_battery')],
            ].map(([k, icon, label]) => (
              <label key={k} className="flex cursor-pointer items-center gap-3 rounded-[20px] px-3 py-2">
                <Icon3D name={icon} size={32} />
                <span className="flex-1 text-[15px]">{label}</span>
                <Toggle on={notif[k]} onChange={() => setNotif({ ...notif, [k]: !notif[k] })} />
              </label>
            ))}
          </div>
        </Section>

        {/* ошейник */}
        <Section title={t('collar')}>
          <div className="flex items-center gap-4 rounded-[26px] bg-cloud p-3">
            <Photo name="collar-product" emoji="📿" emojiSize={44} className="h-20 w-20 shrink-0" />
            <div className="grid flex-1 gap-1 text-[13px]">
              <Row k={t('battery')} v={`${sim.battery}%`} />
              <Row k={t('firmware')} v="v1.0.3" />
              <Row k={t('safe_zone')} v={`${ZONE_RADIUS} ${t('u_m')}`} />
            </div>
          </div>
        </Section>

        {/* демо */}
        <Section title={t('demo')}>
          <div className="rounded-[26px] border-2 border-dashed border-sky-deep/50 bg-sky-soft/50 p-3">
            <p className="mb-3 px-1 text-[13px] leading-snug text-ink/70">{t('demo_sub')}</p>
            <div className="grid grid-cols-3 gap-2">
              {demo.map(({ id, label, I, key }) => (
                <button
                  key={id}
                  onClick={() => runScenario(id)}
                  className={`flex flex-col items-center gap-1.5 rounded-[20px] px-1 py-3 text-[12px] font-medium leading-tight transition active:scale-95 ${
                    active === id ? 'bg-coral text-white' : 'bg-white'
                  }`}
                >
                  <I size={22} />
                  {label}
                  <kbd className={`rounded-md px-1.5 text-[10px] ${active === id ? 'bg-white/25' : 'bg-cloud text-muted'}`}>{key}</kbd>
                </button>
              ))}
            </div>
            <button
              onClick={() => runScenario(null)}
              className="mt-2 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-ink text-[14px] font-semibold text-white active:scale-[0.98]"
            >
              <RotateCcw size={17} /> {t('d_reset')} <kbd className="rounded-md bg-white/20 px-1.5 text-[10px]">0</kbd>
            </button>
            <p className="mt-2 text-center text-[11px] text-muted">{t('hotkeys')}</p>
          </div>
        </Section>

        <button
          onClick={() => go('onboarding')}
          className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-cloud text-[14px] font-medium active:scale-[0.98]"
        >
          <Play size={16} /> {t('replay')}
        </button>
      </div>
    </div>
  )
}

function Section({ title, children }) {
  return (
    <div className="mt-6">
      <h3 className="mb-2.5 text-[18px] font-medium">{title}</h3>
      {children}
    </div>
  )
}

function Row({ k, v }) {
  return (
    <div className="flex justify-between">
      <span className="text-muted">{k}</span>
      <span className="font-semibold">{v}</span>
    </div>
  )
}

function Toggle({ on, onChange }) {
  return (
    <button
      type="button"
      onClick={onChange}
      className={`relative h-7 w-12 rounded-full transition ${on ? 'bg-mint-deep' : 'bg-ink/15'}`}
      aria-pressed={on}
    >
      <span className={`absolute top-0.5 h-6 w-6 rounded-full bg-white shadow transition-all ${on ? 'left-[22px]' : 'left-0.5'}`} />
    </button>
  )
}

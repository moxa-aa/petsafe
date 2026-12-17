import { useState } from 'react'
import { ArrowLeft, CheckCheck } from 'lucide-react'
import { useApp } from '../store.jsx'
import { CircleBtn, Icon3D, Photo } from '../ui.jsx'

const TINT = { ok: 'bg-sky-soft', warn: 'bg-amber', danger: 'bg-coral-soft' }

export default function Alerts() {
  const { t, go, alerts, setAlerts, petName, setPetId } = useApp()
  const [filter, setFilter] = useState('all')

  const list = alerts.filter((a) => filter === 'all' || a.kind === filter)
  const today = new Date().toDateString()
  const groups = [
    { key: 'today', items: list.filter((a) => new Date(a.ts).toDateString() === today) },
    { key: 'yesterday', items: list.filter((a) => new Date(a.ts).toDateString() !== today) },
  ].filter((g) => g.items.length)

  const fmt = (ts) => {
    if (Date.now() - ts < 60000) return t('just_now')
    const d = new Date(ts)
    return `${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`
  }

  const open = (a) => {
    setAlerts((l) => l.map((x) => (x.id === a.id ? { ...x, read: true } : x)))
    setPetId(a.petId)
    go(a.kind === 'location' ? 'map' : 'health')
  }

  return (
    <div className="h-full overflow-y-auto no-scrollbar pb-12">
      <div className="flex items-center justify-between px-5 pt-[calc(var(--top)+6px)]">
        <CircleBtn onClick={() => go('home')} className="!bg-cloud" label="back">
          <ArrowLeft size={20} />
        </CircleBtn>
        <span className="text-[18px] font-medium">{t('alerts')}</span>
        <CircleBtn onClick={() => setAlerts((l) => l.map((x) => ({ ...x, read: true })))} className="!bg-cloud" label={t('mark_read')}>
          <CheckCheck size={19} />
        </CircleBtn>
      </div>

      <div className="mt-5 flex gap-2 px-5">
        {['all', 'health', 'location'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`h-10 rounded-full px-4 text-[14px] font-medium transition active:scale-95 ${filter === f ? 'bg-ink text-white' : 'bg-cloud'}`}
          >
            {t(`f_${f}`)}
          </button>
        ))}
      </div>

      {groups.length === 0 && (
        <div className="mt-16 flex flex-col items-center px-8 text-center">
          <Photo name="pet-cat-sleeping" emoji="😴" emojiSize={90} className="h-[220px] w-[220px]" />
          <div className="mt-2 text-[22px] font-medium">{t('empty_title')}</div>
          <div className="text-[14px] text-muted">{t('empty_sub')}</div>
        </div>
      )}

      <div className="px-5">
        {groups.map((g) => (
          <div key={g.key} className="mt-6">
            <div className="mb-2 text-[13px] font-medium uppercase tracking-wider text-muted">{t(g.key)}</div>
            <div className="grid gap-2.5">
              {g.items.map((a) => {
                const p = { name: petName(a.petId), ...a.params }
                return (
                  <button
                    key={a.id}
                    onClick={() => open(a)}
                    className={`fade-in flex items-center gap-3 rounded-[26px] p-3 text-left transition active:scale-[0.99] ${
                      a.level === 'danger' ? 'bg-coral-soft' : 'bg-cloud'
                    }`}
                  >
                    <span className={`grid h-14 w-14 shrink-0 place-items-center rounded-[20px] ${a.level === 'danger' ? 'bg-white' : TINT[a.level]}`}>
                      <Icon3D name={a.icon} size={38} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-start justify-between gap-2">
                        <span className={`text-[14px] font-semibold leading-tight ${a.level === 'danger' ? 'text-coral' : ''}`}>{t(a.key, p)}</span>
                        <span className="shrink-0 text-[11px] text-muted">{fmt(a.ts)}</span>
                      </span>
                      <span className="mt-0.5 block text-[12px] leading-snug text-muted">{t(a.desc, p)}</span>
                    </span>
                    {!a.read && <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-sky-deep" />}
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

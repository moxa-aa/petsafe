import { useMemo } from 'react'
import { ArrowLeft, Share2, ChevronLeft, ChevronRight } from 'lucide-react'
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, ReferenceArea, BarChart, Bar, Cell, Tooltip } from 'recharts'
import { useApp } from '../store.jsx'
import { TEMP_RULES, makeDayHistory } from '../data.js'
import { CircleBtn, Icon3D, LevelChip, PawOutline, Photo } from '../ui.jsx'
import { CARD_STYLE, useMetricValues } from './Home.jsx'

const ORDER = ['hr', 'temp', 'activity', 'sleep']
const DAYS = {
  ru: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'],
  uz: ['Du', 'Se', 'Ch', 'Pa', 'Ju', 'Sh', 'Ya'],
  en: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
}
const COLORS = { hr: '#b89cf0', temp: '#f08cc8', activity: '#6fc0ea', sleep: '#2fbf86' }

// позиции иконок на «орбите» вокруг питомца
const ORBIT = {
  hr: 'left-[14px] top-[118px]',
  temp: 'right-[14px] top-[118px]',
  activity: 'left-1/2 -translate-x-1/2 bottom-[-6px]',
  sleep: 'left-[52px] top-[18px]',
}

export default function Health() {
  const { t, n, lang, go, pet, petId, petName, sim, healthMetric: m, setHealthMetric, showToast, status } = useApp()
  const values = useMetricValues()
  const v = values[m]
  const idx = ORDER.indexOf(m)
  const shift = (d) => setHealthMetric(ORDER[(idx + d + ORDER.length) % ORDER.length])

  const centerImg = m === 'activity' ? pet.img.hero : m === 'sleep' ? pet.img.sleeping : pet.img.sitting
  const age = pet.age.years ? t('years', { v: pet.age.years }) : t('months', { v: pet.age.months })

  const hrDay = useMemo(() => makeDayHistory(pet, 'hr'), [pet])
  const tempDay = useMemo(() => makeDayHistory(pet, 'temp'), [pet])

  const series = useMemo(() => {
    if (m === 'hr' || m === 'temp') {
      const base = m === 'hr' ? hrDay : tempDay
      const live = m === 'hr' ? Math.round(sim.hr) : Math.round(sim.temp * 10) / 10
      return [...base.slice(0, -1), { t: base[base.length - 1].t, v: live }]
    }
    const week = m === 'activity' ? [2.1, 3.4, 2.8, 1.6, 3.9, 4.2, sim.distanceKm] : [12.5, 13.8, 14.2, 12.9, 13.1, 15.0, sim.sleepH]
    const scale = m === 'activity' ? pet.distanceKm / 2.5 : 1
    return DAYS[lang].map((d, i) => ({ t: d, v: i === 6 ? week[i] : Math.round(week[i] * scale * 10) / 10 }))
  }, [m, hrDay, tempDay, sim.hr, sim.temp, sim.distanceKm, sim.sleepH, lang, pet])

  const range = m === 'hr' ? pet.hr.ok : m === 'temp' ? TEMP_RULES.ok : null
  const nums = series.map((p) => p.v)
  const stats = { min: Math.min(...nums), max: Math.max(...nums), avg: nums.reduce((a, b) => a + b, 0) / nums.length }
  const digits = m === 'hr' ? 0 : 1

  const insight =
    m === 'hr' ? t(`in_hr_${status.hr}`) : m === 'temp' ? t(`in_temp_${status.temp}`) : m === 'activity' ? t('in_activity', { name: petName(petId), v: sim.activeMin }) : t('in_sleep')

  return (
    <div className="h-full overflow-y-auto no-scrollbar bg-gradient-to-b from-white to-[#f6f8fb] pb-32">
      {/* шапка как «Details» */}
      <div className="flex items-center justify-between px-5 pt-[calc(var(--top)+6px)]">
        <CircleBtn onClick={() => go('home')} className="!bg-cloud" label="back">
          <ArrowLeft size={20} />
        </CircleBtn>
        <span className="text-[18px] font-medium">{t('health')}</span>
        <CircleBtn onClick={() => showToast(t('report_sent'))} className="!bg-cloud" label="share">
          <Share2 size={18} />
        </CircleBtn>
      </div>

      <div className="px-6 pt-5">
        <h1 className="text-[30px] font-medium leading-none tracking-tight">{petName(petId)}</h1>
        <p className="mt-1.5 text-[13px] text-muted">
          {pet.breed[lang]} · {age} · {n(pet.weight, 1)} {t('u_kg')}
        </p>
      </div>

      {/* орбита */}
      <div className="relative mx-auto mt-2 h-[300px] w-[350px]">
        <PawOutline className="absolute left-0 top-2 h-9 w-9 -rotate-12" stroke="#e3e7ee" width={4} />
        <PawOutline className="absolute right-2 top-[210px] h-11 w-11 rotate-12" stroke="#e3e7ee" width={4} />
        <div className="absolute left-1/2 top-1/2 h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[28px] border-[#eef0f6]" />
        <div className="absolute left-1/2 top-1/2 h-[180px] w-[180px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-b from-sky-soft to-white" />
        <Photo
          key={centerImg}
          name={centerImg}
          emoji={pet.emoji}
          emojiSize={110}
          className="fade-in absolute left-1/2 top-1/2 h-[220px] w-[220px] -translate-x-1/2 -translate-y-[54%] drop-shadow-[0_16px_20px_rgba(40,70,100,0.2)]"
        />
        {ORDER.map((k) => (
          <button
            key={k}
            onClick={() => setHealthMetric(k)}
            aria-label={t(`m_${k}`)}
            className={`absolute grid h-[62px] w-[62px] place-items-center rounded-full bg-white shadow-[0_10px_24px_rgba(40,70,100,0.14)] transition-all duration-300 active:scale-90 ${ORBIT[k]} ${
              k === m ? 'scale-110 ring-[3px] ring-sky-deep' : 'opacity-85'
            }`}
          >
            <Icon3D name={CARD_STYLE[k].icon} size={42} />
            {values[k].level !== 'ok' && (
              <span className={`absolute right-0 top-0 h-3.5 w-3.5 rounded-full ring-2 ring-white ${values[k].level === 'danger' ? 'bg-coral animate-pulse' : 'bg-amber-deep'}`} />
            )}
          </button>
        ))}
      </div>

      {/* большое значение с половинками-кнопками по краям */}
      <div className="relative mt-5 flex h-[118px] items-center justify-center">
        <button
          onClick={() => shift(-1)}
          aria-label="prev"
          className="absolute left-0 grid h-[118px] w-[64px] place-items-center rounded-r-[64px] bg-cloud active:scale-95"
        >
          <ChevronLeft size={22} />
        </button>
        <div className="text-center">
          <div className="text-[13px] font-medium uppercase tracking-wider text-muted">{t(`m_${m}`)}</div>
          <div
            className={`${String(v.value).length > 7 ? 'text-[38px] py-1.5' : 'text-[52px]'} font-semibold leading-[1.05] tabular-nums ${v.level === 'danger' ? 'text-coral' : v.level === 'warn' ? 'text-amber-deep' : ''}`}
          >
            {v.value}
          </div>
          <span className="mt-1 inline-flex items-center gap-2 rounded-full bg-ink px-4 py-1.5 text-[14px] font-medium text-white">
            {v.unit}
            <span className={`h-2 w-2 rounded-full ${v.level === 'ok' ? 'bg-mint-deep' : v.level === 'warn' ? 'bg-amber-deep' : 'bg-coral'}`} />
            {t(`lvl_${v.level}`)}
          </span>
        </div>
        <button
          onClick={() => shift(1)}
          aria-label="next"
          className="absolute right-0 grid h-[118px] w-[64px] place-items-center rounded-l-[64px] bg-cloud active:scale-95"
        >
          <ChevronRight size={22} />
        </button>
      </div>

      <div className="px-5">
        {/* график */}
        <div className="mt-6 rounded-[28px] bg-white p-4 shadow-[0_6px_24px_rgba(40,70,100,0.06)]">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[15px] font-medium">{range ? t('last_24h') : '7 ' + (lang === 'ru' ? 'дней' : lang === 'uz' ? 'kun' : 'days')}</span>
            {range && (
              <span className="rounded-full bg-cloud px-2.5 py-1 text-[11px] text-muted">
                {t('norm_range', { v: `${n(range[0], digits)}–${n(range[1], digits)}` })}
              </span>
            )}
          </div>
          <div className="h-[150px]">
            <ResponsiveContainer width="100%" height="100%">
              {range ? (
                <AreaChart data={series} margin={{ top: 6, right: 4, left: -22, bottom: 0 }}>
                  <defs>
                    <linearGradient id={`g-${m}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={COLORS[m]} stopOpacity={0.45} />
                      <stop offset="100%" stopColor={COLORS[m]} stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <ReferenceArea y1={range[0]} y2={range[1]} fill="#2fbf86" fillOpacity={0.07} />
                  <XAxis dataKey="t" tick={{ fontSize: 10, fill: '#8a8f98' }} axisLine={false} tickLine={false} interval={11} />
                  <YAxis
                    tick={{ fontSize: 10, fill: '#8a8f98' }}
                    axisLine={false}
                    tickLine={false}
                    domain={m === 'hr' ? ['dataMin - 15', 'dataMax + 15'] : [37, 41]}
                  />
                  <Tooltip
                    formatter={(val) => [`${n(val, digits)} ${v.unit}`, t(`m_${m}`)]}
                    contentStyle={{ borderRadius: 14, border: 'none', boxShadow: '0 8px 24px rgba(0,0,0,.12)', fontSize: 12 }}
                  />
                  <Area type="monotone" dataKey="v" stroke={COLORS[m]} strokeWidth={3} fill={`url(#g-${m})`} isAnimationActive={false} />
                </AreaChart>
              ) : (
                <BarChart data={series} margin={{ top: 6, right: 4, left: -22, bottom: 0 }}>
                  <XAxis dataKey="t" tick={{ fontSize: 11, fill: '#8a8f98' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 10, fill: '#8a8f98' }} axisLine={false} tickLine={false} />
                  <Bar dataKey="v" radius={[10, 10, 10, 10]} barSize={22}>
                    {series.map((_, i) => (
                      <Cell key={i} fill={i === 6 ? COLORS[m] : '#e6ebf1'} />
                    ))}
                  </Bar>
                </BarChart>
              )}
            </ResponsiveContainer>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2 text-center">
            {['min', 'avg', 'max'].map((k) => (
              <div key={k} className="rounded-2xl bg-cloud py-2">
                <div className="text-[11px] text-muted">{t(k)}</div>
                <div className="text-[15px] font-semibold tabular-nums">{n(stats[k], digits)}</div>
              </div>
            ))}
          </div>
        </div>

        {/* вывод */}
        <div className="mt-3 flex gap-3 rounded-[28px] bg-white p-4 shadow-[0_6px_24px_rgba(40,70,100,0.06)]">
          <Icon3D name={v.level === 'ok' ? 'status-ok' : v.level === 'warn' ? 'warning' : 'sos'} size={44} />
          <div>
            <div className="flex items-center gap-2 text-[15px] font-medium">
              {t('what_means')} <LevelChip level={v.level} className="!py-0.5" />
            </div>
            <p className="mt-1 text-[13px] leading-snug text-muted">{insight}</p>
          </div>
        </div>

        <button
          onClick={() => showToast(t('report_sent'))}
          className="mt-5 h-[60px] w-full rounded-full bg-sky text-[17px] font-semibold active:scale-[0.98]"
        >
          {t('send_report')}
        </button>
      </div>
    </div>
  )
}

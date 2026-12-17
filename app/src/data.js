// Демо-данные и правила оценки состояния питомца.
// Реального ошейника нет — все показатели моделируются в store.jsx.

export const HOME = [41.36495, 69.2847] // Юнусабад, Ташкент
export const ZONE_RADIUS = 250 // метров

export const TEMP_RULES = { ok: [37.8, 39.2], warn: [37.5, 39.6], base: 38.5, fever: 40.3 }

export const PETS = {
  simba: {
    id: 'simba',
    species: 'cat',
    emoji: '🐱',
    img: { avatar: 'pet-cat-avatar', sitting: 'pet-cat-sitting', hero: 'pet-cat-hero', sleeping: 'pet-cat-sleeping' },
    name: { ru: 'Симба', uz: 'Simba', en: 'Simba' },
    breed: { ru: 'Рыжий табби', uz: 'Malla tabbi', en: 'Ginger tabby' },
    age: { years: 1 },
    weight: 4.2,
    hr: { base: 168, ok: [120, 220], warn: [100, 240], tachy: 268 },
    sleepH: 13.3,
    activeMin: 48,
    distanceKm: 1.2,
    start: [41.36545, 69.2853],
    battery: 78,
  },
  badi: {
    id: 'badi',
    species: 'dog',
    emoji: '🐶',
    img: { avatar: 'pet-dog-avatar', sitting: 'pet-dog-sitting', hero: 'pet-dog-hero', sleeping: 'pet-dog-sitting' },
    name: { ru: 'Бади', uz: 'Badi', en: 'Buddy' },
    breed: { ru: 'Золотистый ретривер', uz: 'Golden retriver', en: 'Golden retriever' },
    age: { months: 5 },
    weight: 11.5,
    hr: { base: 112, ok: [70, 160], warn: [60, 180], tachy: 205 },
    sleepH: 15.5,
    activeMin: 96,
    distanceKm: 3.4,
    start: [41.3641, 69.2862],
    battery: 64,
  },
}

export const PET_IDS = Object.keys(PETS)

export const LEVEL_RANK = { ok: 0, warn: 1, danger: 2 }

export function levelOf(value, ok, warn) {
  if (value >= ok[0] && value <= ok[1]) return 'ok'
  if (value >= warn[0] && value <= warn[1]) return 'warn'
  return 'danger'
}

export function zoneLevel(distance) {
  if (distance <= ZONE_RADIUS) return 'ok'
  if (distance <= ZONE_RADIUS * 1.3) return 'warn'
  return 'danger'
}

export function worst(...levels) {
  return levels.reduce((a, b) => (LEVEL_RANK[b] > LEVEL_RANK[a] ? b : a), 'ok')
}

// расстояние между двумя точками в метрах
export function distanceM([lat1, lng1], [lat2, lng2]) {
  const R = 6371000
  const toRad = (d) => (d * Math.PI) / 180
  const dLat = toRad(lat2 - lat1)
  const dLng = toRad(lng2 - lng1)
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2
  return 2 * R * Math.asin(Math.sqrt(a))
}

// сдвиг точки на dx/dy метров
export function offsetM([lat, lng], dx, dy) {
  const dLat = dy / 111320
  const dLng = dx / (111320 * Math.cos((lat * Math.PI) / 180))
  return [lat + dLat, lng + dLng]
}

// детерминированный генератор, чтобы история дня не прыгала при перезагрузке
function seeded(seed) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

// История за 24 часа: точка каждые 30 минут. Ночью пульс ниже, днём пики активности.
export function makeDayHistory(pet, kind) {
  const rnd = seeded(kind === 'hr' ? pet.hr.base * 7 : pet.weight * 1000)
  const now = new Date()
  const points = []
  for (let i = 47; i >= 0; i--) {
    const t = new Date(now.getTime() - i * 30 * 60 * 1000)
    const h = t.getHours() + t.getMinutes() / 60
    const night = h < 6 || h > 23 ? 1 : 0
    const play = Math.max(0, Math.sin(((h - 7) / 24) * Math.PI * 4)) // пара пиков днём
    let v
    if (kind === 'hr') {
      v = pet.hr.base * (night ? 0.82 : 1) + play * pet.hr.base * 0.14 + (rnd() - 0.5) * 10
      v = Math.round(v)
    } else {
      v = TEMP_RULES.base - (night ? 0.25 : 0) + play * 0.25 + (rnd() - 0.5) * 0.15
      v = Math.round(v * 10) / 10
    }
    points.push({ t: `${String(t.getHours()).padStart(2, '0')}:${String(t.getMinutes() < 30 ? '00' : '30')}`, v })
  }
  return points
}

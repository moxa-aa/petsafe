import L from 'leaflet'
import { useEffect } from 'react'
import { useMap } from 'react-leaflet'
import { PETS } from './data.js'
import { imgSrc } from './ui.jsx'

export const TILE_URL = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
export const TILE_ATTR = '&copy; OpenStreetMap'

const COLORS = { ok: '#6fc0ea', warn: '#f2a516', danger: '#ff5a5f' }

export function petIcon(petId, level = 'ok', blink = false, size = 56) {
  const pet = PETS[petId]
  return L.divIcon({
    className: '',
    iconSize: [size, size],
    iconAnchor: [size / 2, size + 8],
    html: `<div class="pet-marker ${blink ? 'blink' : ''}" style="--marker-color:${COLORS[level]};width:${size}px;height:${size}px">
      <span class="ring"></span>
      <span class="face">${pet.emoji}<img src="${imgSrc(pet.img.avatar)}" onerror="this.remove()" /></span>
    </div>`,
  })
}

export const homeIcon = L.divIcon({
  className: '',
  iconSize: [44, 44],
  iconAnchor: [22, 22],
  html: `<div class="home-marker">🏠<img src="${imgSrc('icon-home')}" onerror="this.remove()" /></div>`,
})

/** Плавно переносит карту к точке, когда меняется питомец или включается слежение */
export function FlyTo({ pos, zoom, deps = [] }) {
  const map = useMap()
  useEffect(() => {
    map.flyTo(pos, zoom ?? map.getZoom(), { duration: 0.8 })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
  return null
}

/** Держит точку в кадре (режим поиска) */
export function Follow({ pos, on }) {
  const map = useMap()
  useEffect(() => {
    if (on) map.panTo(pos, { animate: true, duration: 0.6 })
  }, [on, pos, map])
  return null
}

export const ZONE_STYLE = { color: '#6fc0ea', weight: 2, dashArray: '6 8', fillColor: '#6fc0ea', fillOpacity: 0.12 }
export const PATH_STYLE = { color: '#5fb6e8', weight: 4, opacity: 0.7, lineCap: 'round', dashArray: '1 9' }

# PetSafe — прототип приложения умного ошейника

Проект команды **Pet helpers** (TISA MBA, защита 22.12.2026).
Веб-прототип приложения: здоровье (пульс, температура), местоположение питомца на карте,
безопасная зона, уведомления и экстренная тревога. Языки: русский, o'zbekcha, English.
Данные моделируются: настоящего ошейника пока нет.

## Запуск на компьютере
```bash
cd app
npm install
npm run dev
```

## Демо на защите
Профиль → «Демо для защиты» или клавиши: **1** жар · **2** учащённый пульс · **3** побег из зоны · **0** всё в норме.

## Картинки
Промпты для Nano Banana лежат в `PROMPTS.md`. Готовые PNG положите в `assets-raw/`, затем:
```bash
tools/.venv/bin/python tools/prepare_images.py
```
Скрипт уберёт фон и положит файлы в `app/public/img/`.

## Стек
Vite · React · Tailwind CSS · Leaflet + OpenStreetMap · Recharts · GitHub Pages

## QR-код
`qr-petsafe.png` — карточка с QR для слайда или печати, `qr-petsafe-only.png` — только код.
Пересоздать: `tools/.venv/bin/python tools/make_qr.py`

# PetSafe: промпты для Nano Banana (картинки для приложения)

## Как генерировать (прочитайте перед стартом)

1. **Порядок важен.** Сначала сделайте `pet-cat-avatar` и `collar-product`. Потом в каждый промпт, где есть кот или ошейник, **прикладывайте их как референс**, чтобы питомец и ошейник были одинаковыми на всех картинках. Собаку делайте так же: сначала `pet-dog-avatar`, потом остальные с ним как референсом.
2. **Фон.** Все картинки на **чисто белом фоне**. Прозрачный фон Nano Banana часто подделывает нарисованной «шахматкой», поэтому просим именно белый. Фон я уберу сам, скриптом.
3. **Формат.** Квадрат 1:1, максимальное качество (2K или 4K, если есть).
4. **Имена файлов.** Сохраняйте **точно под этими именами** в папку `~/Desktop/PetSafe/assets-raw/`. Приложение ищет картинки по имени.
5. Сделайте 2–4 варианта и выберите лучший. Главное: чистые края шерсти, никаких надписей и логотипов, ошейник одного дизайна везде.

### Общие «персонажи» (уже вставлены в промпты ниже)

- **Кот Симба:** рыжий полосатый котёнок-подросток (ginger tabby), большие янтарные глаза, белая грудка и лапки, пушистый.
- **Собака Бади:** щенок золотистого ретривера (golden retriever puppy, около 5 месяцев), светло-золотая шерсть, добрые карие глаза.
- **Ошейник PetSafe:** мягкий матовый силиконовый ремешок небесно-голубого цвета (#9FD3EE), спереди небольшой белый модуль со скруглёнными углами, на нём маленький светящийся мятный LED и тиснёная иконка-сердечко.

---

## A. Питомцы (фото-реализм, как котёнок на первом экране примера)

### 1. `pet-cat-avatar.png`: портрет кота (ДЕЛАТЬ ПЕРВЫМ)
```
Ultra-realistic studio portrait photo of a young ginger tabby cat with big amber eyes, fluffy fur, white chest and white paws, head and shoulders, looking straight at the camera with a curious friendly expression, slightly tilted head. The cat wears a sleek smart collar: soft matte sky-blue silicone strap (#9FD3EE) with a small rounded-square white smart module at the front, a tiny glowing mint-green LED dot and a subtle embossed heart icon. Soft diffused studio lighting, crisp detailed fur edges, shallow depth of field on the fur only. Isolated on a pure solid white background (#FFFFFF), no shadow, no props, no text, no logo, no watermark. Centered composition with empty space around, square 1:1.
```

### 2. `pet-dog-avatar.png`: портрет собаки (ДЕЛАТЬ ПЕРВЫМ для собаки)
```
Ultra-realistic studio portrait photo of a 5-month-old golden retriever puppy with light golden fluffy fur and kind brown eyes, head and shoulders, mouth slightly open in a happy smile, looking at the camera. The puppy wears a sleek smart collar: soft matte sky-blue silicone strap (#9FD3EE) with a small rounded-square white smart module at the front, a tiny glowing mint-green LED dot and a subtle embossed heart icon. Soft diffused studio lighting, crisp detailed fur edges. Isolated on a pure solid white background (#FFFFFF), no shadow, no props, no text, no logo, no watermark. Centered, square 1:1.
```

### 3. `pet-cat-hero.png`: прыгающий кот (первый экран приветствия)
*Референс: pet-cat-avatar*
```
Use the attached cat as the exact same character (same ginger tabby fur pattern, amber eyes, white chest, same sky-blue smart collar with white module). Ultra-realistic action photo of this young ginger cat leaping playfully mid-air towards the camera, front paws stretched forward, ears perked, joyful excited expression, tail curved up, full body visible. The smart collar is clearly visible on the neck with the mint LED glowing. High-speed photography, frozen motion, crisp fur detail, bright soft lighting. Isolated on a pure solid white background (#FFFFFF), no shadow, no ground, no props, no text, no watermark. Full body with margin around it, square 1:1.
```

### 4. `pet-dog-hero.png`: бегущий щенок (второй экран приветствия, про геолокацию)
*Референс: pet-dog-avatar*
```
Use the attached puppy as the exact same character (same golden retriever puppy, same sky-blue smart collar with white module). Ultra-realistic action photo of this golden retriever puppy running happily towards the camera, ears flapping, tongue out, all four paws captured mid-stride, full body visible. The smart collar is clearly visible with the mint LED glowing. High-speed photography, crisp fur detail, bright soft daylight look. Isolated on a pure solid white background (#FFFFFF), no shadow, no ground, no grass, no props, no text, no watermark. Full body with margin, square 1:1.
```

### 5. `pets-duo.png`: кот и собака вместе (третий экран приветствия)
*Референсы: pet-cat-avatar + pet-dog-avatar*
```
Use the two attached animals as the exact same characters: the ginger tabby cat and the golden retriever puppy, both wearing the same sky-blue smart collars with white modules. Ultra-realistic photo of the puppy lying down and the cat sitting cozily leaning against the puppy's side, both looking at the camera with calm happy expressions, full bodies visible. Warm, safe, friendly mood. Soft studio lighting, crisp fur detail. Isolated on a pure solid white background (#FFFFFF), no shadow, no floor, no props, no text, no watermark. Square 1:1 with margin.
```

### 6. `pet-cat-sitting.png`: кот сидит анфас (экран «Ошейник подключён», карточка статуса)
*Референс: pet-cat-avatar*
```
Use the attached cat as the exact same character with the same sky-blue smart collar. Ultra-realistic photo of the ginger tabby cat sitting upright and proudly, front view, tail wrapped around the paws, looking at the camera with a confident content expression, full body visible, the white smart module on the collar facing the camera with the mint LED glowing. Soft studio lighting, crisp fur. Isolated on a pure solid white background (#FFFFFF), no shadow, no floor, no text, no watermark. Square 1:1, subject centered with margin.
```

### 7. `pet-dog-sitting.png`: щенок сидит анфас
*Референс: pet-dog-avatar*
```
Use the attached puppy as the exact same character with the same sky-blue smart collar. Ultra-realistic photo of the golden retriever puppy sitting upright, front view, looking at the camera with a happy expression, full body visible, the white smart module on the collar facing the camera with the mint LED glowing. Soft studio lighting, crisp fur. Isolated on a pure solid white background (#FFFFFF), no shadow, no floor, no text, no watermark. Square 1:1, centered with margin.
```

### 8. `pet-cat-sleeping.png`: кот спит (пустой экран уведомлений и карточка сна)
*Референс: pet-cat-avatar*
```
Use the attached cat as the exact same character with the same sky-blue smart collar. Ultra-realistic photo of the ginger tabby cat curled up in a ball sleeping peacefully, eyes closed, paws tucked in, tail around its body, collar visible. Calm, cozy mood, soft warm studio light, crisp fur detail. Isolated on a pure solid white background (#FFFFFF), no shadow, no bed, no blanket, no text, no watermark. Square 1:1 with margin.
```

---

## B. Ошейник (продуктовый рендер, как пачка Sanicat в центре экрана)

### 9. `collar-product.png` (ДЕЛАТЬ ПЕРВЫМ вместе с котом)
```
Premium product render of a smart pet collar called PetSafe, displayed as a closed loop standing upright at a slight three-quarter angle. Soft matte sky-blue silicone strap (#9FD3EE) with a silver buckle, and at the front a sleek rounded-square white smart module made of glossy plastic, with a tiny glowing mint-green LED and a subtle embossed heart icon, a thin metal sensor strip visible on the inner side. Apple-style minimalist product photography, soft studio lighting, gentle reflections, ultra sharp, high detail. Isolated on a pure solid white background (#FFFFFF), no shadow, no text, no brand lettering, no watermark. Square 1:1, centered with lots of margin.
```

### 10. `collar-module.png`: модуль крупным планом (экран подключения)
*Референс: collar-product*
```
Use the attached collar as reference. Macro product render of only the white rounded-square smart module of this collar, floating, front three-quarter view, glowing mint-green LED, embossed heart icon, tiny metal sensor contacts visible on the back edge, glossy white plastic with soft reflections. Minimalist Apple-style product photography, ultra sharp. Isolated on a pure solid white background (#FFFFFF), no shadow, no text, no watermark. Square 1:1, centered.
```

---

## C. 3D-иконки (одинаковый стиль для всех)

**Сначала сделайте `icon-heart`.** Если стиль понравился, прикладывайте его референсом ко всем остальным иконкам и добавляйте в начало промпта фразу: *"Match the exact 3D style, lighting and materials of the attached icon."*

Общий стиль, уже вписанный в каждый промпт: мягкий глянцевый 3D, «пластилин/софт-тач», пастельные цвета, лёгкий поворот, студийный свет.

### 11. `icon-heart.png`: пульс
```
Cute 3D icon of a glossy soft pink-red heart with a white heartbeat ECG line across it, inflated soft-touch material, smooth rounded edges, subtle glossy highlights, pastel color palette, slight three-quarter angle, soft studio lighting, high quality 3D render in the style of modern app icons (Blender, Octane). Isolated on a pure solid white background (#FFFFFF), no shadow, no text, no watermark. Square 1:1, centered with margin.
```

### 12. `icon-thermometer.png`: температура
```
Cute 3D icon of a rounded medical thermometer with a soft orange-coral bulb and a white glossy body with tiny scale marks, inflated soft-touch material, smooth rounded edges, glossy highlights, pastel palette, slight angle, soft studio lighting, high quality 3D app-icon render. Isolated on a pure solid white background (#FFFFFF), no shadow, no text, no watermark. Square 1:1, centered.
```

### 13. `icon-location.png`: местоположение
```
Cute 3D icon of a glossy sky-blue map location pin (#7EC8EE) with a white paw print in its center, standing on a small soft white round base, inflated soft-touch material, rounded edges, glossy highlights, pastel palette, slight angle, soft studio lighting, high quality 3D app-icon render. Isolated on a pure solid white background (#FFFFFF), no shadow, no text, no watermark. Square 1:1, centered.
```

### 14. `icon-activity.png`: активность / шаги
```
Cute 3D icon of three soft lilac-purple paw prints arranged in a walking path going diagonally upward, inflated glossy soft-touch material, rounded edges, pastel palette, slight angle, soft studio lighting, high quality 3D app-icon render. Isolated on a pure solid white background (#FFFFFF), no shadow, no text, no watermark. Square 1:1, centered.
```

### 15. `icon-sleep.png`: сон
```
Cute 3D icon of a soft glossy pastel-indigo crescent moon with two small floating white "z" letters made of 3D shapes and a tiny star, inflated soft-touch material, rounded edges, pastel palette, slight angle, soft studio lighting, high quality 3D app-icon render. Isolated on a pure solid white background (#FFFFFF), no shadow, no watermark. Square 1:1, centered.
```

### 16. `icon-battery.png`: заряд ошейника
```
Cute 3D icon of a rounded battery lying horizontally, white glossy body with a mint-green charge level about three quarters full and a small white lightning bolt, inflated soft-touch material, rounded edges, pastel palette, slight angle, soft studio lighting, high quality 3D app-icon render. Isolated on a pure solid white background (#FFFFFF), no shadow, no text, no watermark. Square 1:1, centered.
```

### 17. `icon-shield.png`: безопасная зона
```
Cute 3D icon of a glossy sky-blue shield (#7EC8EE) with a white paw print in the center and a soft white rim, inflated soft-touch material, rounded edges, pastel palette, slight angle, soft studio lighting, high quality 3D app-icon render. Isolated on a pure solid white background (#FFFFFF), no shadow, no text, no watermark. Square 1:1, centered.
```

### 18. `icon-status-ok.png`: «всё в норме»
```
Cute 3D icon of a round soft mint-green badge with a big white check mark and a tiny white paw print in the corner, inflated glossy soft-touch material, rounded edges, pastel palette, slight angle, soft studio lighting, high quality 3D app-icon render. Isolated on a pure solid white background (#FFFFFF), no shadow, no text, no watermark. Square 1:1, centered.
```

### 19. `icon-warning.png`: «внимание»
```
Cute 3D icon of a rounded soft amber-yellow warning triangle with a white exclamation mark, inflated glossy soft-touch material, very rounded corners, pastel palette, slight angle, soft studio lighting, high quality 3D app-icon render. Isolated on a pure solid white background (#FFFFFF), no shadow, no text, no watermark. Square 1:1, centered.
```

### 20. `icon-sos.png`: экстренная тревога
```
Cute 3D icon of a glossy coral-red emergency siren light with soft glowing rays around it, white base, inflated soft-touch material, rounded edges, pastel-but-vivid palette, slight angle, soft studio lighting, high quality 3D app-icon render. Isolated on a pure solid white background (#FFFFFF), no shadow, no text, no watermark. Square 1:1, centered.
```

### 21. `icon-bell.png`: уведомления
```
Cute 3D icon of a glossy pastel-yellow notification bell with a small coral-red round badge on the top right, inflated soft-touch material, rounded edges, pastel palette, slight angle, soft studio lighting, high quality 3D app-icon render. Isolated on a pure solid white background (#FFFFFF), no shadow, no text, no numbers, no watermark. Square 1:1, centered.
```

### 22. `icon-vet.png`: ветеринар
```
Cute 3D icon of a soft white rounded medical bag with a mint-green cross and a small sky-blue stethoscope draped over it, inflated glossy soft-touch material, rounded edges, pastel palette, slight angle, soft studio lighting, high quality 3D app-icon render. Isolated on a pure solid white background (#FFFFFF), no shadow, no text, no watermark. Square 1:1, centered.
```

### 23. `icon-calendar.png`: запись к ветеринару
```
Cute 3D icon of a rounded desk calendar page with a sky-blue top binding, a white page and a small pink heart marking one day, inflated glossy soft-touch material, rounded edges, pastel palette, slight angle, soft studio lighting, high quality 3D app-icon render. Isolated on a pure solid white background (#FFFFFF), no shadow, no readable text, no numbers, no watermark. Square 1:1, centered.
```

### 24. `icon-signal.png`: GPS/Bluetooth-связь
```
Cute 3D icon of a small white round satellite-style beacon emitting three curved sky-blue signal waves, inflated glossy soft-touch material, rounded edges, pastel palette, slight angle, soft studio lighting, high quality 3D app-icon render. Isolated on a pure solid white background (#FFFFFF), no shadow, no text, no watermark. Square 1:1, centered.
```

### 25. `icon-sound.png`: «позвать питомца» (звук на ошейнике)
```
Cute 3D icon of a rounded pastel-lilac speaker with soft white sound waves coming out, inflated glossy soft-touch material, rounded edges, pastel palette, slight angle, soft studio lighting, high quality 3D app-icon render. Isolated on a pure solid white background (#FFFFFF), no shadow, no text, no watermark. Square 1:1, centered.
```

### 26. `icon-search.png`: «питомец потерялся»
```
Cute 3D icon of a glossy coral-pink magnifying glass with a white paw print visible inside the lens, inflated soft-touch material, rounded edges, pastel palette, slight angle, soft studio lighting, high quality 3D app-icon render. Isolated on a pure solid white background (#FFFFFF), no shadow, no text, no watermark. Square 1:1, centered.
```

### 27. `icon-home.png`: дом на карте
```
Cute 3D icon of a small rounded house with a soft sky-blue roof, white walls, a tiny round window with a paw print and a yellow glowing door, inflated glossy soft-touch material, rounded edges, pastel palette, slight angle, soft studio lighting, high quality 3D app-icon render. Isolated on a pure solid white background (#FFFFFF), no shadow, no text, no watermark. Square 1:1, centered.
```

---

## D. Иконка приложения / логотип

### 28. `app-icon.png`
```
App icon for a smart pet collar app named PetSafe: a rounded-square (iOS squircle) tile with a soft sky-blue gradient (#A7D8F2 to #7EC8EE), in the center a glossy white 3D paw print combined with a small coral-red heart in the main pad, subtle inner glow, soft 3D depth, clean premium minimalist style, high quality render. The squircle tile fills the frame on a pure solid white background (#FFFFFF), no text, no letters, no watermark. Square 1:1.
```

---

## Если что-то пошло не так (допишите в конец промпта)

| Проблема | Что добавить |
|---|---|
| Кот или собака не похожи на референс | `Keep the exact same face, fur pattern and collar as the reference image.` |
| Появилась тень или пол | `Absolutely no cast shadow, no floor, no reflection, the subject floats on pure white.` |
| Появился текст или логотип | `No text, no letters, no numbers anywhere in the image.` |
| Иконки в разном стиле | приложите `icon-heart.png` и `Match the exact 3D style, lighting and materials of the attached icon.` |
| Шахматка вместо фона | `Pure flat white #FFFFFF background, NOT a transparent checkerboard pattern.` |

## Минимальный набор, если мало времени
1, 3, 6, 9, 11, 12, 13, 14, 17, 18, 19, 20 и 28. Остальные заменятся встроенными иконками.

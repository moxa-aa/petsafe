// Переводы: русский, узбекский (латиница), английский.
// В строках можно использовать {name}, {v}, {m} и т.д.

export const LANGS = [
  { id: 'ru', label: 'Русский', short: 'RU' },
  { id: 'uz', label: "O'zbekcha", short: 'UZ' },
  { id: 'en', label: 'English', short: 'EN' },
]

const dict = {
  // --- приветствие ---
  ob1_title: { ru: 'Умная\nзабота', uz: "Aqlli\ng'amxo'rlik", en: 'Smart\nPet Safety' },
  ob1_sub: {
    ru: 'Здоровье и местоположение питомца — у вас в телефоне.',
    uz: 'Uy hayvoningiz salomatligi va joylashuvi — telefoningizda.',
    en: "Your pet's health and location, right on your phone.",
  },
  ob2_title: { ru: 'Всегда знаю,\nгде он', uz: 'Doim qayerda\nekanini bilaman', en: 'Always know\nwhere they are' },
  ob2_sub: {
    ru: 'GPS в ошейнике и безопасная зона: если питомец уйдёт, вы сразу узнаете.',
    uz: "Bo'yinbog'dagi GPS va xavfsiz hudud: uy hayvoni chiqib ketsa, darhol bilasiz.",
    en: "Built-in GPS and a safe zone: if your pet wanders off, you'll know right away.",
  },
  ob3_title: { ru: 'Здоровье\nпод контролем', uz: 'Salomatlik\nnazorat ostida', en: 'Health\nunder control' },
  ob3_sub: {
    ru: 'Датчики следят за пульсом и температурой и предупреждают об отклонениях.',
    uz: "Sensorlar puls va haroratni kuzatadi hamda o'zgarishlar haqida ogohlantiradi.",
    en: 'Sensors track heart rate and temperature and warn you about anything unusual.',
  },
  next: { ru: 'Далее', uz: 'Keyingi', en: 'Next' },
  lets_go: { ru: 'Поехали', uz: 'Boshladik', en: "Let's Go" },
  skip: { ru: 'Пропустить', uz: "O'tkazib yuborish", en: 'Skip' },

  // --- подключение ошейника ---
  pair_title: { ru: 'Ошейник\nподключён', uz: "Bo'yinbog'\nulandi", en: 'Collar\nis ready' },
  pair_connecting: { ru: 'Подключаем\nошейник…', uz: "Bo'yinbog'\nulanmoqda…", en: 'Connecting\nthe collar…' },
  pair_sub: { ru: '{name} теперь под защитой PetSafe', uz: '{name} endi PetSafe himoyasida', en: '{name} is now protected by PetSafe' },
  pair_bt: { ru: 'Связь по Bluetooth', uz: 'Bluetooth aloqasi', en: 'Bluetooth connection' },
  pair_gps: { ru: 'GPS-сигнал найден', uz: 'GPS signal topildi', en: 'GPS signal found' },
  pair_sensors: { ru: 'Датчики здоровья активны', uz: 'Salomatlik sensorlari faol', en: 'Health sensors active' },
  pair_battery: { ru: 'Заряд ошейника {v}%', uz: "Bo'yinbog' quvvati {v}%", en: 'Collar battery {v}%' },
  start_tracking: { ru: 'Начать отслеживание', uz: 'Kuzatishni boshlash', en: 'Start tracking' },

  // --- главная ---
  now: { ru: 'Сейчас', uz: 'Hozir', en: 'Right now' },
  district: { ru: 'Юнусабад, Ташкент', uz: 'Yunusobod, Toshkent', en: 'Yunusabad, Tashkent' },
  hello: { ru: 'Привет, Анна', uz: 'Salom, Anna', en: 'Hi, Anna' },
  title_ok: { ru: '{name}\nв порядке', uz: '{name}\nyaxshi', en: '{name} is\ndoing great' },
  title_warn: { ru: 'Внимание:\n{name}', uz: 'Diqqat:\n{name}', en: 'Check on\n{name}' },
  title_danger: { ru: '{name}\nв опасности!', uz: '{name}\nxavf ostida!', en: '{name} needs\nhelp now!' },
  status_ok: { ru: 'Все показатели в норме', uz: "Barcha ko'rsatkichlar me'yorida", en: 'All vitals are normal' },
  status_warn: { ru: 'Есть отклонения — проверьте', uz: "O'zgarishlar bor — tekshiring", en: 'Some readings are off' },
  status_danger: { ru: 'Срочно проверьте питомца', uz: 'Zudlik bilan tekshiring', en: 'Check your pet now' },
  updated_now: { ru: 'сейчас', uz: 'hozir', en: 'now' },
  my_pets: { ru: 'Мои питомцы', uz: 'Mening hayvonlarim', en: 'My pets' },
  view_all: { ru: 'Все', uz: 'Barchasi', en: 'View all' },
  add: { ru: 'Добавить', uz: "Qo'shish", en: 'Add' },
  vitals: { ru: 'Показатели', uz: "Ko'rsatkichlar", en: 'Vitals' },
  details: { ru: 'Подробнее', uz: 'Batafsil', en: 'Details' },
  location: { ru: 'Местоположение', uz: 'Joylashuv', en: 'Location' },
  vet_banner: { ru: 'Осмотр у ветеринара\nчерез 3 дня', uz: "3 kundan keyin\nveterinar ko'rigi", en: 'Vet check-up\nin 3 days' },
  book: { ru: 'Записаться', uz: 'Yozilish', en: 'Book' },
  booked: { ru: 'Вы записаны на пятницу, 10:00 ✓', uz: 'Juma, 10:00 ga yozildingiz ✓', en: "You're booked for Friday, 10:00 ✓" },
  coming_soon: { ru: 'Скоро в следующей версии', uz: 'Keyingi versiyada', en: 'Coming in the next version' },

  // --- показатели ---
  m_hr: { ru: 'Пульс', uz: 'Puls', en: 'Heart rate' },
  m_temp: { ru: 'Температура', uz: 'Harorat', en: 'Temperature' },
  m_activity: { ru: 'Активность', uz: 'Faollik', en: 'Activity' },
  m_sleep: { ru: 'Сон', uz: 'Uyqu', en: 'Sleep' },
  u_bpm: { ru: 'уд/мин', uz: 'zarba/daq', en: 'bpm' },
  u_km: { ru: 'км', uz: 'km', en: 'km' },
  u_m: { ru: 'м', uz: 'm', en: 'm' },
  u_h: { ru: 'ч', uz: 'soat', en: 'h' },
  u_min: { ru: 'мин', uz: 'daq', en: 'min' },
  u_kg: { ru: 'кг', uz: 'kg', en: 'kg' },
  active_min: { ru: '{v} мин активности', uz: '{v} daqiqa faollik', en: '{v} min active' },
  lvl_ok: { ru: 'Норма', uz: "Me'yorida", en: 'Normal' },
  lvl_warn: { ru: 'Внимание', uz: 'Diqqat', en: 'Attention' },
  lvl_danger: { ru: 'Опасно', uz: 'Xavfli', en: 'Danger' },

  // --- место ---
  place_home: { ru: 'Дома', uz: 'Uyda', en: 'At home' },
  place_zone: { ru: 'В безопасной зоне', uz: 'Xavfsiz hududda', en: 'In the safe zone' },
  place_border: { ru: 'У границы зоны', uz: 'Hudud chegarasida', en: 'Near the zone border' },
  place_out: { ru: 'За пределами зоны!', uz: 'Hududdan tashqarida!', en: 'Outside the safe zone!' },
  from_home: { ru: '{v} от дома', uz: 'uydan {v}', en: '{v} from home' },
  online: { ru: 'Онлайн · GPS ±5 м', uz: 'Onlayn · GPS ±5 m', en: 'Online · GPS ±5 m' },
  updated_ago: { ru: 'Обновлено {v} сек назад', uz: '{v} soniya oldin yangilandi', en: 'Updated {v}s ago' },
  safe_zone_r: { ru: 'Зона {v} м', uz: 'Hudud {v} m', en: 'Zone {v} m' },
  zone: { ru: 'Зона', uz: 'Hudud', en: 'Zone' },
  distance_today: { ru: 'Пройдено сегодня', uz: 'Bugun yurgan', en: 'Walked today' },
  call_pet: { ru: 'Позвать', uz: 'Chaqirish', en: 'Call pet' },
  call_pet_toast: { ru: 'Ошейник подаёт звуковой сигнал 🔔', uz: "Bo'yinbog' ovozli signal bermoqda 🔔", en: 'The collar is playing a sound 🔔' },
  lost_pet: { ru: 'Я потерял питомца', uz: "Uy hayvonim yo'qoldi", en: 'I lost my pet' },
  lost_on: { ru: 'Режим поиска включён', uz: 'Qidiruv rejimi yoqildi', en: 'Lost mode is on' },
  lost_desc: {
    ru: 'Точка обновляется каждую секунду, на ошейнике мигает свет',
    uz: "Nuqta har soniyada yangilanadi, bo'yinbog'da chiroq miltillaydi",
    en: 'Location updates every second, the collar light is blinking',
  },
  turn_off: { ru: 'Выключить', uz: "O'chirish", en: 'Turn off' },

  // --- здоровье ---
  health: { ru: 'Здоровье', uz: 'Salomatlik', en: 'Health' },
  last_24h: { ru: 'За 24 часа', uz: "So'nggi 24 soat", en: 'Last 24 hours' },
  min: { ru: 'Мин', uz: 'Min', en: 'Min' },
  avg: { ru: 'Среднее', uz: "O'rtacha", en: 'Avg' },
  max: { ru: 'Макс', uz: 'Maks', en: 'Max' },
  norm_range: { ru: 'Норма {v}', uz: "Me'yor {v}", en: 'Normal {v}' },
  what_means: { ru: 'Что это значит', uz: 'Bu nimani anglatadi', en: 'What it means' },
  send_report: { ru: 'Отправить отчёт ветеринару', uz: 'Hisobotni veterinarga yuborish', en: 'Send report to vet' },
  report_sent: { ru: 'Отчёт отправлен ветеринару ✓', uz: 'Hisobot veterinarga yuborildi ✓', en: 'Report sent to your vet ✓' },
  in_hr_ok: { ru: 'Пульс в норме — сердце работает спокойно.', uz: "Puls me'yorida — yurak xotirjam ishlayapti.", en: 'Heart rate is normal — the heart is working calmly.' },
  in_hr_warn: {
    ru: 'Пульс выше обычного. Возможно, питомец играл — понаблюдайте 10 минут.',
    uz: "Puls odatdagidan yuqori. Ehtimol, o'ynagan — 10 daqiqa kuzating.",
    en: 'Heart rate is higher than usual. Maybe after play — watch for 10 minutes.',
  },
  in_hr_danger: { ru: 'Очень высокий пульс! Обратитесь к ветеринару.', uz: 'Puls juda yuqori! Veterinarga murojaat qiling.', en: 'Very high heart rate! Contact your vet.' },
  in_temp_ok: { ru: 'Температура в норме.', uz: "Harorat me'yorida.", en: 'Temperature is normal.' },
  in_temp_warn: {
    ru: 'Температура немного повышена — дайте воды и понаблюдайте.',
    uz: 'Harorat biroz yuqori — suv bering va kuzating.',
    en: 'Temperature is slightly raised — offer water and keep an eye on it.',
  },
  in_temp_danger: {
    ru: 'Высокая температура! Возможна инфекция — срочно к ветеринару.',
    uz: "Harorat yuqori! Infeksiya bo'lishi mumkin — zudlik bilan veterinarga.",
    en: 'High fever! Possible infection — see a vet urgently.',
  },
  in_activity: { ru: 'Сегодня {name} двигался {v} мин — это хороший уровень активности.', uz: "Bugun {name} {v} daqiqa harakat qildi — bu yaxshi faollik.", en: '{name} was active for {v} min today — a healthy level.' },
  in_sleep: { ru: 'Сон в пределах нормы для возраста и вида.', uz: 'Uyqu yoshi va turiga mos me\'yorda.', en: 'Sleep is within the normal range for age and species.' },

  // --- уведомления ---
  alerts: { ru: 'Уведомления', uz: 'Bildirishnomalar', en: 'Notifications' },
  mark_read: { ru: 'Прочитать все', uz: "Hammasini o'qish", en: 'Mark all read' },
  f_all: { ru: 'Все', uz: 'Barchasi', en: 'All' },
  f_health: { ru: 'Здоровье', uz: 'Salomatlik', en: 'Health' },
  f_location: { ru: 'Место', uz: 'Joylashuv', en: 'Location' },
  today: { ru: 'Сегодня', uz: 'Bugun', en: 'Today' },
  yesterday: { ru: 'Вчера', uz: 'Kecha', en: 'Yesterday' },
  just_now: { ru: 'Только что', uz: 'Hozirgina', en: 'Just now' },
  empty_title: { ru: 'Всё спокойно', uz: 'Hammasi tinch', en: 'All quiet' },
  empty_sub: { ru: 'Новых уведомлений нет', uz: "Yangi bildirishnomalar yo'q", en: 'No new notifications' },

  a_zone_back: { ru: '{name} вернулся в безопасную зону', uz: '{name} xavfsiz hududga qaytdi', en: '{name} is back in the safe zone' },
  a_zone_back_d: { ru: 'Двор у дома, 40 м от подъезда', uz: 'Uy hovlisi, kiraverishdan 40 m', en: 'Home yard, 40 m from the entrance' },
  a_hr_play: { ru: 'Пульс повышался после игры', uz: "O'yindan keyin puls ko'tarildi", en: 'Heart rate rose after play' },
  a_hr_play_d: { ru: 'До 205 уд/мин, через 6 минут вернулся к норме', uz: "205 zarba/daq gacha, 6 daqiqadan so'ng me'yorga qaytdi", en: 'Up to 205 bpm, back to normal after 6 min' },
  a_battery: { ru: 'Заряд ошейника 20%', uz: "Bo'yinbog' quvvati 20%", en: 'Collar battery at 20%' },
  a_battery_d: { ru: 'Поставьте ошейник на зарядку сегодня вечером', uz: "Bugun kechqurun bo'yinbog'ni quvvatlang", en: 'Charge the collar tonight' },
  a_vet: { ru: 'Осмотр у ветеринара в пятницу, 10:00', uz: "Juma kuni 10:00 da veterinar ko'rigi", en: 'Vet check-up on Friday at 10:00' },
  a_vet_d: { ru: 'Ветклиника «Лапа», Юнусабад', uz: '«Panja» veterinariya klinikasi, Yunusobod', en: 'Lapa Vet Clinic, Yunusabad' },
  a_temp_danger: { ru: 'Высокая температура: {v} °C', uz: 'Yuqori harorat: {v} °C', en: 'High temperature: {v} °C' },
  a_temp_warn: { ru: 'Температура повышена: {v} °C', uz: "Harorat ko'tarildi: {v} °C", en: 'Temperature raised: {v} °C' },
  a_temp_d: { ru: 'Норма 37,8–39,2 °C. Свяжитесь с ветеринаром.', uz: "Me'yor 37,8–39,2 °C. Veterinar bilan bog'laning.", en: 'Normal is 37.8–39.2 °C. Contact your vet.' },
  a_hr_danger: { ru: 'Очень высокий пульс: {v} уд/мин', uz: 'Puls juda yuqori: {v} zarba/daq', en: 'Very high heart rate: {v} bpm' },
  a_hr_warn: { ru: 'Пульс выше нормы: {v} уд/мин', uz: "Puls me'yordan yuqori: {v} zarba/daq", en: 'Heart rate above normal: {v} bpm' },
  a_hr_d: { ru: 'Норма {r} уд/мин. Проверьте питомца.', uz: "Me'yor {r} zarba/daq. Uy hayvonini tekshiring.", en: 'Normal is {r} bpm. Check on your pet.' },
  a_zone_danger: { ru: '{name} вышел за безопасную зону', uz: '{name} xavfsiz hududdan chiqdi', en: '{name} left the safe zone' },
  a_zone_warn: { ru: '{name} у границы зоны', uz: '{name} hudud chegarasida', en: '{name} is near the zone border' },
  a_zone_d: { ru: '{v} от дома. Откройте карту.', uz: 'Uydan {v}. Xaritani oching.', en: '{v} from home. Open the map.' },
  a_normal: { ru: 'Показатели {name} вернулись в норму', uz: "{name} ko'rsatkichlari me'yorga qaytdi", en: "{name}'s vitals are back to normal" },
  a_normal_d: { ru: 'Всё хорошо, можно выдохнуть 💙', uz: 'Hammasi joyida, xotirjam bo\'ling 💙', en: 'All good, you can relax 💙' },

  // --- тревога ---
  alarm: { ru: 'Тревога!', uz: 'Xavf!', en: 'Alert!' },
  call_vet: { ru: 'Позвонить ветеринару', uz: "Veterinarga qo'ng'iroq", en: 'Call the vet' },
  calling_vet: { ru: 'Звоним в ветклинику «Лапа»…', uz: "«Panja» klinikasiga qo'ng'iroq qilinmoqda…", en: 'Calling Lapa Vet Clinic…' },
  show_on_map: { ru: 'Показать на карте', uz: "Xaritada ko'rsatish", en: 'Show on map' },
  im_here: { ru: 'Я рядом, всё хорошо', uz: 'Men yonidaman, hammasi joyida', en: "I'm with them, all good" },

  // --- профиль ---
  profile: { ru: 'Профиль', uz: 'Profil', en: 'Profile' },
  owner: { ru: 'Владелец: Анна', uz: 'Egasi: Anna', en: 'Owner: Anna' },
  age: { ru: 'Возраст', uz: 'Yoshi', en: 'Age' },
  weight: { ru: 'Вес', uz: 'Vazni', en: 'Weight' },
  breed: { ru: 'Порода', uz: 'Zoti', en: 'Breed' },
  sex: { ru: 'Пол', uz: 'Jinsi', en: 'Sex' },
  male: { ru: 'Мальчик', uz: 'Erkak', en: 'Male' },
  years: { ru: '{v} год', uz: '{v} yosh', en: '{v} year' },
  months: { ru: '{v} мес.', uz: '{v} oylik', en: '{v} months' },
  language: { ru: 'Язык', uz: 'Til', en: 'Language' },
  notif_settings: { ru: 'Уведомления', uz: 'Bildirishnomalar', en: 'Notifications' },
  n_health: { ru: 'Здоровье', uz: 'Salomatlik', en: 'Health alerts' },
  n_zone: { ru: 'Выход из зоны', uz: 'Hududdan chiqish', en: 'Leaving safe zone' },
  n_battery: { ru: 'Низкий заряд', uz: 'Past quvvat', en: 'Low battery' },
  collar: { ru: 'Ошейник', uz: "Bo'yinbog'", en: 'Collar' },
  battery: { ru: 'Заряд', uz: 'Quvvat', en: 'Battery' },
  firmware: { ru: 'Прошивка', uz: 'Proshivka', en: 'Firmware' },
  safe_zone: { ru: 'Безопасная зона', uz: 'Xavfsiz hudud', en: 'Safe zone' },
  demo: { ru: 'Демо для защиты', uz: 'Taqdimot uchun demo', en: 'Presentation demo' },
  demo_sub: {
    ru: 'Смоделируйте ситуацию — приложение отреагирует как в жизни.',
    uz: 'Vaziyatni modellashtiring — ilova hayotdagidek javob beradi.',
    en: 'Simulate a situation — the app reacts just like in real life.',
  },
  d_fever: { ru: 'Жар', uz: 'Isitma', en: 'Fever' },
  d_tachy: { ru: 'Учащённый пульс', uz: 'Tez puls', en: 'Fast heartbeat' },
  d_escape: { ru: 'Побег из зоны', uz: 'Hududdan qochish', en: 'Escape' },
  d_reset: { ru: 'Всё в норме', uz: "Hammasi me'yorida", en: 'All normal' },
  hotkeys: { ru: 'Горячие клавиши: 1, 2, 3 и 0', uz: 'Tezkor tugmalar: 1, 2, 3 va 0', en: 'Hotkeys: 1, 2, 3 and 0' },
  replay: { ru: 'Показать приветствие заново', uz: 'Salomlashuvni qayta ko‘rsatish', en: 'Replay onboarding' },

  // --- навигация ---
  nav_home: { ru: 'Главная', uz: 'Asosiy', en: 'Home' },
  nav_map: { ru: 'Карта', uz: 'Xarita', en: 'Map' },
  nav_health: { ru: 'Здоровье', uz: 'Salomatlik', en: 'Health' },
  nav_profile: { ru: 'Профиль', uz: 'Profil', en: 'Profile' },

  scan_title: { ru: 'Откройте на телефоне', uz: 'Telefonda oching', en: 'Open on your phone' },
  scan_sub: { ru: 'Наведите камеру на QR-код', uz: 'Kamerani QR-kodga qarating', en: 'Point your camera at the QR code' },

  // --- подпись на компьютере ---
  caption_title: { ru: 'Прототип приложения\nумного ошейника', uz: "Aqlli bo'yinbog'\nilovasi prototipi", en: 'Smart collar\napp prototype' },
  caption_sub: {
    ru: 'Данные моделируются: так приложение будет выглядеть у владельца питомца.',
    uz: "Ma'lumotlar modellashtirilgan: ilova egasining telefonida shunday ko'rinadi.",
    en: "Data is simulated: this is how the app will look on the pet owner's phone.",
  },
}

export function translate(lang, key, params) {
  const entry = dict[key]
  let s = entry ? entry[lang] ?? entry.ru : key
  if (params) for (const [k, v] of Object.entries(params)) s = s.replaceAll(`{${k}}`, v)
  return s
}

// 38.5 → «38,5» для ru/uz
export function fmtNum(lang, n, digits = 0) {
  const s = Number(n).toFixed(digits)
  return lang === 'en' ? s : s.replace('.', ',')
}

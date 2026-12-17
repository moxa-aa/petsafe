"""
Берёт картинки из ~/Desktop/PetSafe/assets-raw, убирает белый фон,
обрезает пустые края, делает квадрат и кладёт в app/public/img.

Запуск:  ~/Desktop/PetSafe/tools/.venv/bin/python ~/Desktop/PetSafe/tools/prepare_images.py
Можно указать конкретные файлы:  ... prepare_images.py icon-heart pet-cat-hero
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter
from rembg import new_session, remove
from scipy import ndimage

ROOT = Path(__file__).resolve().parent.parent
RAW = ROOT / "assets-raw"
OUT = ROOT / "app" / "public" / "img"

KNOWN = {
    # имя: (размер стороны, отступ в долях)
    **{n: (900, 0.02) for n in [
        "pet-cat-avatar", "pet-dog-avatar", "pet-cat-hero", "pet-dog-hero", "pets-duo",
        "pet-cat-sitting", "pet-dog-sitting", "pet-cat-sleeping", "collar-product", "collar-module",
    ]},
    **{f"icon-{n}": (512, 0.04) for n in [
        "heart", "thermometer", "location", "activity", "sleep", "battery", "shield", "status-ok",
        "warning", "sos", "bell", "vet", "calendar", "signal", "sound", "search", "home",
    ]},
    "app-icon": (512, 0.0),
}

# аватары кадрируются по голове: оставляем верх
AVATARS = {"pet-cat-avatar", "pet-dog-avatar"}

# белые предметы на белом фоне: нейросеть их «съедает», режем заливкой от краёв
FLOOD = {"icon-vet"}


def flood_cut(img: Image.Image, tol: int = 10) -> Image.Image:
    """Убирает почти белый фон, связанный с краями картинки."""
    a = np.asarray(img.convert("RGB")).astype(int)
    near_white = (255 - a).max(axis=2) <= tol
    lab, _ = ndimage.label(near_white)
    edge = np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))
    bg = np.isin(lab, edge[edge > 0])
    alpha = Image.fromarray(((~bg) * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.2))
    out = img.convert("RGBA")
    out.putalpha(alpha)
    return out


def drop_specks(img: Image.Image) -> Image.Image:
    """Удаляет мелкие оторванные кусочки (обрывки лучей, пятна)."""
    a = np.asarray(img).copy()
    solid = a[..., 3] > 40
    lab, n = ndimage.label(solid)
    if n <= 1:
        return img
    sizes = ndimage.sum(solid, lab, range(1, n + 1))
    keep = np.isin(lab, 1 + np.flatnonzero(sizes >= sizes.max() * 0.03))
    a[..., 3] = np.where(ndimage.binary_dilation(keep, iterations=3), a[..., 3], 0)
    return Image.fromarray(a)


def process(src: Path, session) -> None:
    name = src.stem.lower().strip()
    if name not in KNOWN:
        print(f"  ⚠ пропускаю {src.name}: такого имени нет в списке PROMPTS.md")
        return
    size, pad = KNOWN[name]
    img = Image.open(src).convert("RGBA")
    cut = flood_cut(img) if name in FLOOD else remove(img, session=session, post_process_mask=True)
    if name.startswith("icon-"):
        cut = drop_specks(cut)
    bbox = cut.getbbox()
    if bbox:
        cut = cut.crop(bbox)
    w, h = cut.size
    side = int(max(w, h) * (1 + pad * 2))
    canvas = Image.new("RGBA", (side, side), (0, 0, 0, 0))
    # аватар прижимаем к низу (плечи у края круга), остальное по центру
    y = side - h if name in AVATARS else (side - h) // 2
    canvas.paste(cut, ((side - w) // 2, y), cut)
    canvas = canvas.resize((size, size), Image.LANCZOS)
    OUT.mkdir(parents=True, exist_ok=True)
    # WebP с прозрачностью весит в ~10 раз меньше PNG
    dst = OUT / f"{name}.webp"
    canvas.save(dst, "WEBP", quality=88, method=6)
    if name == "app-icon":
        # для иконки на экране «Домой» нужен PNG на белом фоне
        bg = Image.new("RGB", canvas.size, "white")
        bg.paste(canvas, (0, 0), canvas)
        bg.resize((180, 180), Image.LANCZOS).save(OUT / "app-icon.png", optimize=True)
        bg.resize((64, 64), Image.LANCZOS).save(OUT / "favicon.png", optimize=True)
    print(f"  ✓ {src.name} → app/public/img/{dst.name} ({dst.stat().st_size // 1024} КБ)")


def main() -> None:
    only = {a.lower() for a in sys.argv[1:]}
    files = sorted(p for p in RAW.iterdir() if p.suffix.lower() in {".png", ".jpg", ".jpeg", ".webp"})
    if only:
        files = [p for p in files if p.stem.lower() in only]
    if not files:
        print(f"В {RAW} нет картинок.")
        return
    print(f"Обрабатываю {len(files)} файл(ов)… (первый запуск скачает модель, ~170 МБ)")
    session = new_session("isnet-general-use")
    for f in files:
        try:
            process(f, session)
        except Exception as e:  # noqa: BLE001
            print(f"  ✗ {f.name}: {e}")
    missing = [n for n in KNOWN if not (OUT / f"{n}.webp").exists()]
    if missing:
        print(f"\nЕщё нет ({len(missing)}): " + ", ".join(missing))
    else:
        print("\nВсе картинки на месте 🎉")


if __name__ == "__main__":
    main()

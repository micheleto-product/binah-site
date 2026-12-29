#!/usr/bin/env python3
"""Gera localmente os ícones PWA da Binah (192, 512, maskable e Apple).

Desenho: fundo navy da marca com degradê suave, anel dourado e a letra
hebraica Bet (ב, primeira de "Binah") em marfim, com um pequeno brilho
dourado acima. Sem baixar nada: só Pillow + fonte do sistema.

Uso:  python3 tools/generate-icons.py
Saída: assets/icons/icon-192.png, icon-512.png,
       assets/icons/icon-maskable-512.png, assets/icons/apple-touch-icon.png
"""

from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "assets" / "icons"

NAVY_TOP = (29, 42, 68)      # #1D2A44
NAVY_BOTTOM = (13, 27, 42)   # #0D1B2A (midnight da marca)
GOLD = (201, 164, 76)        # #C9A44C
GOLD_LIGHT = (232, 207, 143)  # #E8CF8F
IVORY = (247, 244, 238)      # #F7F4EE

FONT_CANDIDATES = [
    "/usr/share/fonts/truetype/noto/NotoSerifHebrew-Bold.ttf",
    "/usr/share/fonts/truetype/noto/NotoSansHebrew-Bold.ttf",
    "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf",
]
LETTER = "ב"  # Bet


def load_font(size):
    for path in FONT_CANDIDATES:
        if Path(path).exists():
            return ImageFont.truetype(path, size)
    return ImageFont.load_default()


def vertical_gradient(size, top, bottom):
    base = Image.new("RGB", (1, size))
    for y in range(size):
        t = y / max(size - 1, 1)
        base.putpixel((0, y), tuple(round(top[i] + (bottom[i] - top[i]) * t) for i in range(3)))
    return base.resize((size, size))


def draw_icon(size, content_scale):
    """Desenha em 4x e reduz, para bordas suaves. content_scale<1 dá a
    margem de segurança que o ícone maskable exige (zona segura de 80%)."""
    ss = 4
    canvas = size * ss
    img = vertical_gradient(canvas, NAVY_TOP, NAVY_BOTTOM).convert("RGBA")
    draw = ImageDraw.Draw(img)
    center = canvas / 2
    ring_r = canvas * 0.36 * content_scale
    ring_w = max(2, round(canvas * 0.022 * content_scale))

    # Anel dourado duplo, como um selo.
    draw.ellipse(
        [center - ring_r, center - ring_r, center + ring_r, center + ring_r],
        outline=GOLD + (255,), width=ring_w,
    )
    inner_r = ring_r * 0.90
    draw.ellipse(
        [center - inner_r, center - inner_r, center + inner_r, center + inner_r],
        outline=GOLD_LIGHT + (140,), width=max(1, ring_w // 2),
    )

    # Brilho (losango) acima da letra, eco do guia Bina.
    spark_y = center - ring_r * 0.62
    spark = canvas * 0.035 * content_scale
    draw.polygon(
        [(center, spark_y - spark), (center + spark * 0.62, spark_y),
         (center, spark_y + spark), (center - spark * 0.62, spark_y)],
        fill=GOLD_LIGHT + (255,),
    )

    # Letra Bet centrada opticamente (um pouco abaixo do centro geométrico).
    font = load_font(round(canvas * 0.46 * content_scale))
    bbox = draw.textbbox((0, 0), LETTER, font=font)
    text_w = bbox[2] - bbox[0]
    text_h = bbox[3] - bbox[1]
    x = center - text_w / 2 - bbox[0]
    y = center - text_h / 2 - bbox[1] + canvas * 0.045 * content_scale
    draw.text((x, y), LETTER, font=font, fill=IVORY + (255,))

    return img.resize((size, size), Image.LANCZOS)


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    targets = [
        ("icon-192.png", 192, 1.0),
        ("icon-512.png", 512, 1.0),
        ("icon-maskable-512.png", 512, 0.78),  # conteúdo dentro da zona segura
        ("apple-touch-icon.png", 180, 0.92),
    ]
    for name, size, scale in targets:
        path = OUT / name
        draw_icon(size, scale).convert("RGB").save(path, "PNG", optimize=True)
        print(f"{path.relative_to(ROOT)}  {size}x{size}  {path.stat().st_size} bytes")


if __name__ == "__main__":
    main()

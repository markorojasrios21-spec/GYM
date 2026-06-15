#!/usr/bin/env python3
"""Genera el icono de Entreno: mancuerna neón morada sobre fondo oscuro futurista."""
from PIL import Image, ImageDraw, ImageFilter
import math

S = 1024


def radial_bg():
    img = Image.new('RGB', (S, S))
    px = img.load()
    cx, cy = S * 0.5, S * 0.30
    maxd = math.hypot(S, S)
    top = (46, 32, 35)      # carbón cálido
    bot = (11, 11, 12)      # #0B0B0C
    for y in range(S):
        for x in range(S):
            d = math.hypot(x - cx, y - cy) / maxd
            d = min(1.0, d * 1.55)
            px[x, y] = (
                int(top[0] + (bot[0] - top[0]) * d),
                int(top[1] + (bot[1] - top[1]) * d),
                int(top[2] + (bot[2] - top[2]) * d),
            )
    return img


def dumbbell_mask(angle=28):
    """Silueta de mancuerna (máscara L) ya rotada."""
    layer = Image.new('L', (S, S), 0)
    d = ImageDraw.Draw(layer)
    cx, cy = S // 2, S // 2
    w = 640
    barh = 42
    d.rounded_rectangle((cx - w / 2, cy - barh / 2, cx + w / 2, cy + barh / 2), radius=barh / 2, fill=255)
    # discos: grande interior + pequeño exterior, por cada lado
    plates = [
        (0.300, 218, 66),   # (pos. relativa, semialto, ancho) disco grande
        (0.395, 150, 56),   # disco pequeño
    ]
    for sign in (-1, 1):
        for rel, ph, pw in plates:
            x = cx + sign * w * rel
            d.rounded_rectangle((x - pw / 2, cy - ph, x + pw / 2, cy + ph), radius=pw / 2.4, fill=255)
    return layer.rotate(angle, resample=Image.BICUBIC)


def vertical_gradient(c_top, c_bot):
    grad = Image.new('RGB', (1, S))
    for y in range(S):
        t = y / (S - 1)
        grad.putpixel((0, y), (
            int(c_top[0] + (c_bot[0] - c_top[0]) * t),
            int(c_top[1] + (c_bot[1] - c_top[1]) * t),
            int(c_top[2] + (c_bot[2] - c_top[2]) * t),
        ))
    return grad.resize((S, S))


def build_master():
    img = radial_bg().convert('RGBA')

    # anillo sutil de fondo
    ring = Image.new('RGBA', (S, S), (0, 0, 0, 0))
    rd = ImageDraw.Draw(ring)
    rd.arc((92, 92, S - 92, S - 92), start=300, end=240, fill=(200, 70, 80, 110), width=14)
    img.alpha_composite(ring.filter(ImageFilter.GaussianBlur(2)))

    mask = dumbbell_mask()

    # glow suave: la propia silueta desenfocada, en rojo profundo
    glow_col = Image.new('RGBA', (S, S), (158, 37, 48, 0))
    glow_col.putalpha(mask.filter(ImageFilter.GaussianBlur(42)).point(lambda a: int(a * 0.8)))
    img.alpha_composite(glow_col)

    # cuerpo: degradado rojo claro → rojo vino, recortado por la silueta
    body = vertical_gradient((235, 130, 138), (140, 26, 36)).convert('RGBA')
    body.putalpha(mask)
    img.alpha_composite(body)

    # brillo blanco fino en la barra central
    bar = Image.new('L', (S, S), 0)
    bd = ImageDraw.Draw(bar)
    cx, cy = S // 2, S // 2
    bd.rounded_rectangle((cx - 230, cy - 7, cx + 230, cy + 7), radius=7, fill=170)
    bar = bar.rotate(28, resample=Image.BICUBIC).filter(ImageFilter.GaussianBlur(2))
    white = Image.new('RGBA', (S, S), (255, 255, 255, 0))
    white.putalpha(bar)
    img.alpha_composite(white)

    return img.convert('RGB')


def main():
    master = build_master()
    master.save('icon-1024.png')
    for size, name in [(512, 'icon-512.png'), (192, 'icon-192.png'), (180, 'icon-180.png')]:
        master.resize((size, size), Image.LANCZOS).save(name)

    # maskable: contenido al 78% sobre fondo del mismo color (zona segura)
    maskable = Image.new('RGB', (S, S), (11, 11, 12))
    inner = master.resize((int(S * 0.78), int(S * 0.78)), Image.LANCZOS)
    off = (S - inner.width) // 2
    maskable.paste(inner, (off, off))
    maskable.resize((512, 512), Image.LANCZOS).save('icon-512-maskable.png')
    print('Iconos generados: 1024, 512, 192, 180, 512-maskable')


if __name__ == '__main__':
    main()

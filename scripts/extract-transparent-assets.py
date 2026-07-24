from collections import Counter, deque
from pathlib import Path

from PIL import Image, ImageFilter


ROOT = Path(__file__).resolve().parents[1]
SOURCES = [
    ROOT / "public/grounds/isola_di_prato_galleggiante_fantasy.png",
    ROOT / "public/grounds/piattaforma_magica_al_tramonto.png",
    ROOT / "public/grounds/palco_incantato_con_lanterne_e_fiori.png",
    ROOT / "public/characters/gaia-lucy-gioia.png",
    ROOT / "public/characters/principesse-gruppo.png",
]
OUTPUT = ROOT / "public/extracted"


def distance(first, second):
    return sum((first[channel] - second[channel]) ** 2 for channel in range(3))


def extract(source):
    image = Image.open(source).convert("RGB")
    width, height = image.size
    pixels = image.load()
    border = []

    for x in range(width):
        border.extend((pixels[x, y] for y in range(min(8, height))))
        border.extend((pixels[x, y] for y in range(max(0, height - 8), height)))
    for y in range(height):
        border.extend((pixels[x, y] for x in range(min(8, width))))
        border.extend((pixels[x, y] for x in range(max(0, width - 8), width)))

    palette = [
        color
        for color, _ in Counter(
            tuple(round(channel / 4) * 4 for channel in color) for color in border
        ).most_common(10)
    ]

    def background_candidate(x, y):
        color = pixels[x, y]
        maximum = max(color)
        minimum = min(color)
        saturation = (maximum - minimum) / maximum if maximum else 0
        return saturation < 0.16 and min(distance(color, sample) for sample in palette) < 42 ** 2

    alpha = Image.new("L", image.size, 255)
    alpha_pixels = alpha.load()
    queue = deque()

    for x in range(width):
        queue.append((x, 0))
        queue.append((x, height - 1))
    for y in range(height):
        queue.append((0, y))
        queue.append((width - 1, y))

    seen = bytearray(width * height)
    while queue:
        x, y = queue.popleft()
        index = y * width + x
        if seen[index]:
            continue
        seen[index] = 1
        if not background_candidate(x, y):
            continue
        alpha_pixels[x, y] = 0
        if x:
            queue.append((x - 1, y))
        if x + 1 < width:
            queue.append((x + 1, y))
        if y:
            queue.append((x, y - 1))
        if y + 1 < height:
            queue.append((x, y + 1))

    alpha = alpha.filter(ImageFilter.GaussianBlur(0.65))
    result = image.convert("RGBA")
    result.putalpha(alpha)
    OUTPUT.mkdir(parents=True, exist_ok=True)
    result.save(OUTPUT / source.name, optimize=True)


for item in SOURCES:
    extract(item)

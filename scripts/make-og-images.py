"""Draws the 1200x627 link thumbnails into public/images/og/.

Run after adding a post to the blog list:  python3 scripts/make-og-images.py
"""
import json
import pathlib
import urllib.request

from PIL import Image, ImageDraw, ImageFont

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / 'public' / 'images' / 'og'
FONT = ROOT / 'src' / 'assets' / 'fonts' / 'Raleway-VariableFont_wght.ttf'
BLOGS_API = 'https://762j5o41sj.execute-api.us-east-1.amazonaws.com/prod/blogs'


def font(size, weight):
    face = ImageFont.truetype(str(FONT), size)
    face.set_variation_by_name(weight)
    return face


def wrap(draw, text, face, width):
    lines = ['']
    for word in text.split():
        candidate = f'{lines[-1]} {word}'.strip()
        if draw.textlength(candidate, font=face) <= width or not lines[-1]:
            lines[-1] = candidate
        else:
            lines.append(word)
    return lines


def make(name, title, tags):
    image = Image.new('RGB', (1200, 627), '#0f1b2d')
    draw = ImageDraw.Draw(image)
    draw.rectangle((0, 0, 1200, 14), fill='#ff9900')
    draw.text((80, 72), 'ENGINEERING BLOG', font=font(28, 'Bold'), fill='#ff9900')

    size = 68
    while len(lines := wrap(draw, title, font(size, 'ExtraBold'), 1040)) > 4 and size > 40:
        size -= 4
    for index, line in enumerate(lines):
        draw.text((80, 140 + index * size * 1.22), line, font=font(size, 'ExtraBold'), fill='#ffffff')

    draw.text((80, 478), '  ·  '.join(tags)[:70], font=font(28, 'Medium'), fill='#9fb0c7')
    draw.text((80, 540), 'Om Ahir  ·  blog.omahir.com', font=font(28, 'SemiBold'), fill='#ffffff')
    image.save(OUT / f'{name}.png', optimize=True)


OUT.mkdir(parents=True, exist_ok=True)
with urllib.request.urlopen(BLOGS_API) as response:
    blogs = json.load(response)['data']
make('default', 'Everything about AWS and DevOps', ['AWS', 'DevOps'])
for blog in blogs:
    make(blog['path'], blog['subtitle'], [tag.replace('Congito', 'Cognito') for tag in blog['services']])
print(f'Wrote {len(blogs) + 1} images to {OUT}')

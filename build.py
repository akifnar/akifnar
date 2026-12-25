"""Sets the type of the profile: python3 build.py"""
from html import escape

THEMES = {"light": dict(ink="#14171c", soft="#8a919c", text="#59616d", line="#e3e6ea"),
          "dark": dict(ink="#f0f3f7", soft="#6f7885", text="#98a1ae", line="#262c35")}
SANS = "font-family=\"-apple-system,BlinkMacSystemFont,Inter,'Segoe UI',Helvetica,Arial,sans-serif\""
EASE = "cubic-bezier(.2,.7,.1,1)"
MAKES = ["web apps in Rails.", "a film crew for Minecraft.", "a board for campus life.", "Okey for your browser."]
WORK = {"campfire-director": ("Campfire Director", "Your AI films Minecraft for you"),
        "bilkent-activities": ("Bilkent Activities", "What's on around campus"),
        "okey": ("Okey", "The Turkish tile game, made with ens159")}


def svg(w, h, body, css, label):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" role="img" aria-label="{escape(label)}">'
            f"<style>{css}@media (prefers-reduced-motion:reduce){{*{{animation:none!important}}}}</style>{body}</svg>")


def words(x, y, size, weight, fill, text, more=""):
    return f'<text x="{x}" y="{y}" {SANS} font-size="{size}" font-weight="{weight}" fill="{fill}" {more}>{escape(text)}</text>'


def hero(t):
    """I make, and then each thing in its turn, rising out of the line below."""
    every, n = 4, len(MAKES)
    total, one = every * n, 100 / n
    move = one * .24
    css = (f"@keyframes turn{{0%{{transform:translateY(84px)}}{move:.2f}%,{one:.2f}%{{transform:none}}{one+move:.2f}%,100%{{transform:translateY(-84px)}}}}"
           f"@keyframes up{{from{{transform:translateY(84px)}}}}.up{{animation:up 1.2s {EASE} backwards}}")
    lines = ""
    for i, make in enumerate(MAKES):
        css += f".t{i}{{{'' if i == 0 else 'transform:translateY(84px);'}animation:turn {total}s {EASE} {.15 + i * every:.2f}s infinite backwards}}"
        lines += words(-1, 156, 66, 700, t["ink"], make, f'letter-spacing="-2.6" class="t{i}"')
    clip = lambda i, y: f'<clipPath id="{i}"><rect x="-4" y="{y}" width="854" height="82"/></clipPath>'
    make = words(-1, 78, 66, 700, t["soft"], "I make", 'letter-spacing="-2.6" class="up"')
    body = (f'<defs>{clip("a", 18)}{clip("b", 96)}</defs><g clip-path="url(#a)">{make}</g>'
            f'<g clip-path="url(#b)">{lines}</g>')
    return svg(846, 226, body, css, "I make " + " ".join(MAKES))


def row(key, t, narrow, place):
    name, line = WORK[key]
    w, h = (390, 92) if narrow else (846, 78)
    css = (f"@keyframes draw{{from{{transform:scaleX(0)}}}}.l{{animation:draw 1.4s {EASE} {.5+place*.12:.2f}s backwards}}"
           f"@keyframes in{{from{{opacity:0;transform:translateY(10px)}}}}.w{{animation:in 1.1s {EASE} {.7+place*.12:.2f}s backwards}}")
    text = (words(0, 41, 21, 600, t["ink"], name, 'letter-spacing="-.4"') + words(0, 67, 16, 400, t["text"], line) if narrow else
            words(0, 47, 21, 600, t["ink"], name, 'letter-spacing="-.4"') + words(845, 47, 17, 400, t["text"], line, 'text-anchor="end"'))
    return svg(w, h, f'<rect class="l" width="{w}" height="1" fill="{t["line"]}"/><g class="w">{text}</g>', css, f"{name}: {line}")


for theme, t in THEMES.items():
    open(f"art/make-{theme}.svg", "w").write(hero(t))
    for place, key in enumerate(WORK):
        open(f"art/line-{key}-{theme}.svg", "w").write(row(key, t, False, place))
        open(f"art/line-{key}-{theme}-narrow.svg", "w").write(row(key, t, True, place))

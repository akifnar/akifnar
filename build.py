"""Sets the type of the profile: python3 build.py"""
from html import escape

THEMES = {"light": dict(ink="#14171c", soft="#767e8a"),
          "dark": dict(ink="#f0f3f7", soft="#7f8997")}
SANS = "font-family=\"-apple-system,BlinkMacSystemFont,Inter,'Segoe UI',Helvetica,Arial,sans-serif\""
EASE = "cubic-bezier(.2,.7,.1,1)"
MAKES = ["web apps in Rails.", "a film crew for Minecraft.", "a board for campus life.", "Okey for your browser."]
WORK = {"campfire-director": ("Campfire Director", "Your AI films Minecraft."),
        "bilkent-activities": ("Bilkent Activities", "What's on around campus."),
        "okey": ("Okey", "The Turkish tile game, with ens159.")}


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
    return svg(846, 216, body, css, "I make " + " ".join(MAKES))


def row(key, t, narrow, place):
    """The name, and what it does right after it, in the voice of the sentence above."""
    name, line = WORK[key]
    w, h = (390, 84) if narrow else (846, 56)
    css = f"@keyframes up{{from{{transform:translateY({h}px)}}}}.w{{animation:up 1.2s {EASE} {.35+place*.1:.2f}s backwards}}"
    if narrow:
        text = words(0, 30, 23, 700, t["ink"], name + ".", 'letter-spacing="-.7"') + words(0, 58, 19, 600, t["soft"], line, 'letter-spacing="-.4"')
    else:
        text = f'<text x="0" y="36" {SANS} font-size="29" font-weight="700" letter-spacing="-.9" fill="{t["ink"]}">{escape(name)}. <tspan font-weight="600" fill="{t["soft"]}">{escape(line)}</tspan></text>'
    return svg(w, h, f'<g class="w">{text}</g>', css, f"{name}. {line}")


for theme, t in THEMES.items():
    open(f"art/sentence-{theme}.svg", "w").write(hero(t))
    for place, key in enumerate(WORK):
        open(f"art/work-{key}-{theme}.svg", "w").write(row(key, t, False, place))
        open(f"art/work-{key}-{theme}-narrow.svg", "w").write(row(key, t, True, place))

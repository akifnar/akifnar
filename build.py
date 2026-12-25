"""Draws the pictures of the profile: python3 build.py"""
import math
from html import escape

THEMES = {
    "light": dict(ink="#1b1a18", soft="#65615a", sheet="#ffffff", line="#dedad3", stage="#f5f3ef", track="#e4dfd6", pale="#d3ccc0", ember="#d9541e", on="#ffffff"),
    "dark": dict(ink="#f1eee8", soft="#a39e95", sheet="#161719", line="#2e2f32", stage="#1f2023", track="#303135", pale="#45464b", ember="#ff8a4c", on="#161719"),
}
SANS = "font-family=\"Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif\""
EASE = "cubic-bezier(.22,.8,.24,1)"
GLIDE = "cubic-bezier(.65,0,.25,1)"


def svg(w, h, body, css, label):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" role="img" aria-label="{escape(label)}">'
            f'<style>{css}@media (prefers-reduced-motion:reduce){{*{{animation:none!important}}}}</style>{body}</svg>')


def frames(name, *stops):
    return f"@keyframes {name}{{" + "".join(f"{at}{{{css}}}" for at, css in stops) + "}"


# One line each, in along the ground and out again: a film camera, a basket, a calendar and an Okey tile.
LINES = [
    "M3 250H734a16 16 0 0 0 16-16V204l40 22V150l-40 22V158a16 16 0 0 0-16-16H718a25 25 0 1 0-.1 0H666a25 25 0 1 0-.1 0H650a16 16 0 0 0-16 16V234a16 16 0 0 0 16 16H843",
    "M3 250H742l22-80H728v-40a28 28 0 0 0-56 0v40H728H636l22 80H843",
    "M3 250H744a16 16 0 0 0 16-16V130a16 16 0 0 0-16-16H726v-20v40v-20H674v-20v40v-20H656a16 16 0 0 0-16 16V160H760H640V234a16 16 0 0 0 16 16H843",
    "M3 250H734a16 16 0 0 0 16-16V106a16 16 0 0 0-16-16H666a16 16 0 0 0-16 16V234a16 16 0 0 0 16 16H843",
]


def hero(t):
    css = (frames("rise", ("from", "transform:translateY(170px)")) + f".rise{{animation:rise 1.6s {EASE} .2s backwards}}"
           + frames("ground", ("from", "stroke-dashoffset:100")) + f".ground{{stroke-dasharray:100 101;animation:ground 1.8s {GLIDE} backwards}}")
    body = (f'<defs><clipPath id="c"><rect x="-10" y="40" width="620" height="207"/></clipPath></defs>'
            f'<g clip-path="url(#c)"><text class="rise" x="2" y="212" {SANS} font-size="146" font-weight="800" letter-spacing="-7" fill="{t["ink"]}">akifnar</text></g>'
            f'<path class="ground" d="M3 250H843" pathLength="100" fill="none" stroke="{t["ink"]}" stroke-width="5" stroke-linecap="round"/>')
    for i, d in enumerate(LINES):
        # Drawn, held, and gone the way it was going, as the next one sets off.
        css += frames(f"l{i}", ("0%", "stroke-dashoffset:100;opacity:1"), ("11%,21%", "stroke-dashoffset:0;opacity:1"), ("31%", "stroke-dashoffset:-100;opacity:1"), ("31.1%,100%", "stroke-dashoffset:-100;opacity:0"))
        css += f".l{i}{{stroke-dasharray:100 101;{'opacity:0;' if i else ''}animation:l{i} 20s {GLIDE} {1.4 + i * 5}s infinite backwards}}"
        body += f'<path class="l{i}" d="{d}" pathLength="100" fill="none" stroke="{t["ember"]}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>'
    # The number on the tile has its own short stroke: after the outline, and gone before it.
    css += frames("seven", ("0%,8%", "stroke-dashoffset:100;opacity:0"), ("8.1%", "stroke-dashoffset:99;opacity:1"), ("13%,20%", "stroke-dashoffset:0;opacity:1"), ("23%", "stroke-dashoffset:-100;opacity:1"), ("23.1%,100%", "stroke-dashoffset:-100;opacity:0"))
    css += f".seven{{stroke-dasharray:100 101;opacity:0;animation:seven 20s {GLIDE} 16.4s infinite backwards}}"
    body += f'<path class="seven" d="M678 132H724L692 210" pathLength="100" fill="none" stroke="{t["ember"]}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>'
    return svg(846, 220, f'<g transform="translate(0 -58)">{body}</g>', css.replace("0%{stroke-dashoffset:100;opacity:1}11%", "0%{stroke-dashoffset:100;opacity:0}.4%{stroke-dashoffset:99;opacity:1}11%"), "akifnar, over a line that draws one project after another")


def film(t):
    """A camera glides along its path, over the village."""
    pts = [(24 + 364 * i / 40, 58 - 22 * math.sin(i / 40 * math.pi * 1.7 + .2)) for i in range(41)]
    path = "M" + "L".join(f"{x:.1f} {y:.1f}" for x, y in pts)
    stops = []
    for i in range(0, 41, 2):
        x, y = pts[i]; x2, y2 = pts[min(i + 1, 40)]; x1, y1 = pts[max(i - 1, 0)]
        at = math.acos(1 - 2 * i / 40) / math.pi * 84 + 4  # Slow away, slow in.
        stops.append((f"{at:.1f}%", f"transform:translate({x:.1f}px,{y:.1f}px) rotate({math.degrees(math.atan2(y2-y1, x2-x1)):.1f}deg);opacity:{0 if i in (0, 40) else 1}"))
    css = (frames("fly", ("0%", stops[0][1]), *stops, ("100%", stops[-1][1])) + ".fly{animation:fly 10s linear infinite}"
           + frames("rec", ("0%,100%", "opacity:1"), ("50%", "opacity:.2")) + ".rec{animation:rec 2.4s ease-in-out infinite}")
    home = lambda x, y, s: f'<path d="M{x} {y}v{-15*s}l{13*s} {-11*s} {13*s} {11*s}v{15*s}z" fill="{t["ink"]}"/>'
    return css, (f'<path d="M0 144C70 112 132 118 196 134S330 112 412 128V170H0z" fill="{t["track"]}"/>{home(236,138,1)}{home(268,136,1.3)}{home(308,133,1)}'
                 f'<path d="M0 162C90 138 180 148 250 156S360 144 412 152V170H0z" fill="{t["pale"]}"/>'
                 f'<path d="{path}" fill="none" stroke="{t["pale"]}" stroke-width="3" stroke-linecap="round" stroke-dasharray=".1 9"/>'
                 f'<g class="fly" style="transform:translate(206px,50px)"><rect x="-19" y="-13" width="29" height="26" rx="7" fill="{t["ember"]}"/><path d="M11-3 24-11V11L11 3z" fill="{t["ember"]}"/></g>'
                 f'<circle class="rec" cx="386" cy="26" r="5" fill="{t["ember"]}"/>')


def shop(t):
    """Things from the shelf drop into the basket, and its count goes up."""
    css, shelf, fruit, count = "", "", "", ""
    for i, x in enumerate([78, 152, 226]):
        a = 52 - i * 20 - 4  # The nearest goes first, so nothing passes over what is still there.
        css += frames(f"p{i}", (f"0%,{a}%", "transform:none;opacity:1"), (f"{a+9}%", f"transform:translate({(322-x)*.7:.0f}px,-34px)"), (f"{a+15}%", f"transform:translate({322-x}px,30px) scale(.75);opacity:1"), (f"{a+16}%,90%", f"transform:translate({322-x}px,40px) scale(.75);opacity:0"), ("90.1%", "transform:scale(.6);opacity:0"), ("97%,100%", "transform:none;opacity:1"))
        css += f".p{i}{{transform-box:fill-box;transform-origin:center;animation:p{i} 10s {GLIDE} infinite}}"
        shelf += f'<rect x="{x-30}" y="50" width="60" height="72" rx="12" fill="{t["sheet"]}" stroke="{t["line"]}"/><path d="M{x-13} 109h26" stroke="{t["track"]}" stroke-width="5" stroke-linecap="round"/>'
        fruit += f'<g class="p{i}"><circle cx="{x}" cy="81" r="14" fill="{t["ember"]}"/><path d="M{x} 68q2-8 9-9" stroke="{t["ink"]}" stroke-width="3" fill="none" stroke-linecap="round"/></g>'
    for n in range(4):
        a, b = 8 + (n - 1) * 20 + 15, 8 + n * 20 + 15 if n < 3 else 92
        css += frames(f"n{n}", *([(f"0%,{a}%", "opacity:0"), (f"{a+.1}%", "opacity:1")] if n else [("0%", "opacity:1")]), (f"{b}%", "opacity:1"), (f"{b+.1:.1f}%,{'92%' if n == 0 else '100%'}", "opacity:0"), *([("92.1%,100%", "opacity:1")] if n == 0 else []))
        css += f".n{n}{{{'opacity:0;' if n else ''}animation:n{n} 10s linear infinite}}"
        count += f'<text class="n{n}" x="354" y="69" text-anchor="middle" {SANS} font-size="14" font-weight="700" fill="{t["on"]}">{n}</text>'
    basket = (f'<path d="M286 98h72l-7 34a8 8 0 0 1-8 6h-42a8 8 0 0 1-8-6z" fill="{t["ink"]}"/><path d="M302 98l9-20M342 98l-9-20" stroke="{t["ink"]}" stroke-width="5" stroke-linecap="round"/><circle cx="354" cy="64" r="13" fill="{t["ink"]}"/>')
    return css, shelf + fruit + basket + count


def week(t):
    """A week of events that settle on their days, one after another."""
    css = frames("ev", ("0%", "opacity:0;transform:translateY(14px)"), ("10%,86%", "opacity:1;transform:none"), ("94%,100%", "opacity:0;transform:translateY(-8px)")) + f".ev{{animation:ev 10s {EASE} infinite backwards}}"
    out = f'<rect x="176" y="18" width="60" height="136" rx="12" fill="{t["sheet"]}" stroke="{t["line"]}"/>'
    for i, d in enumerate("MTWTF"):
        out += f'<text x="{74+i*66}" y="41" text-anchor="middle" {SANS} font-size="13" font-weight="700" fill="{t["ink" if i == 2 else "soft"]}">{d}</text>'
    for i, (day, y, h, tone) in enumerate([(0, 54, 36, "ink"), (1, 80, 46, "pale"), (2, 54, 30, "ember"), (0, 98, 28, "pale"), (3, 94, 42, "ink"), (2, 92, 52, "ink"), (4, 54, 54, "pale"), (3, 54, 32, "pale")]):
        out += f'<g class="ev" style="animation-delay:{i*.3:.2f}s"><rect x="{52+day*66}" y="{y}" width="44" height="{h}" rx="8" fill="{t[tone]}"/><path d="M{61+day*66} {y+13}h20" stroke="{t["sheet"]}" stroke-width="4" stroke-linecap="round" opacity=".85"/></g>'
    return css, out


def okey(t):
    """The missing tile comes down into its run, and the run answers with a small wave."""
    tile = lambda x, n, tone: f'<rect x="{x}" y="66" width="50" height="70" rx="10" fill="{t["sheet"]}" stroke="{t["line"]}" stroke-width="1.5"/><text x="{x+25}" y="102" text-anchor="middle" {SANS} font-size="28" font-weight="800" fill="{t[tone]}">{n}</text><circle cx="{x+25}" cy="119" r="4.5" fill="{t[tone]}"/>'
    css = (frames("put", ("0%,8%", "transform:translateY(-58px) rotate(-8deg);opacity:0"), ("18%,28%", "transform:translateY(-52px) rotate(-8deg);opacity:1"), ("42%,90%", "transform:none;opacity:1"), ("97%,100%", "transform:none;opacity:0"))
           + f".put{{transform-box:fill-box;transform-origin:center;animation:put 8s {GLIDE} infinite}}"
           + frames("wave", ("0%,44%", "transform:none"), ("48%", "transform:translateY(-9px)"), ("53%,100%", "transform:none")) + ".wave{animation:wave 8s ease-in-out infinite}")
    out = f'<rect x="207" y="67" width="48" height="68" rx="10" fill="none" stroke="{t["pale"]}" stroke-width="2" stroke-dasharray="5 6"/>'
    for i, (x, n) in enumerate([(94, 5), (150, 6), (206, 7), (262, 8)]):
        out += f'<g class="wave" style="animation-delay:{i*.13:.2f}s">' + (f'<g class="put">{tile(x, n, "ember")}</g>' if n == 7 else tile(x, n, "ink")) + "</g>"
    return css, out + f'<rect x="78" y="136" width="250" height="14" rx="7" fill="{t["ink"]}"/>'


CARDS = {
    "campfire-director": (film, "Campfire Director", "Tell your AI to film Minecraft, and it does.", "Java, Python, MCP"),
    "yoremden-gelen": (shop, "Yöremden Gelen", "A shop for regional produce, open to sellers.", "Rails 8, Hotwire, PostgreSQL"),
    "bilkent-activities": (week, "Bilkent Activities", "What's on around campus, on one board.", "Rails 8, Hotwire, Docker"),
    "okey": (okey, "Okey", "The Turkish tile game, in your toolbar.", "JavaScript, Chrome, with ens159"),
}


def card(key, t):
    draw, title, line, made = CARDS[key]
    css, art = draw(t)
    text = lambda y, size, weight, tone, words, more="": f'<text x="24" y="{y}" {SANS} font-size="{size}" font-weight="{weight}" fill="{t[tone]}"{more}>{escape(words)}</text>'
    body = (f'<defs><clipPath id="s"><path d="M1 170V17A16 16 0 0 1 17 1H395A16 16 0 0 1 411 17V170z"/></clipPath></defs>'
            f'<rect x=".75" y=".75" width="410.5" height="282.5" rx="16" fill="{t["sheet"]}" stroke="{t["line"]}" stroke-width="1.5"/>'
            f'<g clip-path="url(#s)"><rect width="412" height="170" fill="{t["stage"]}"/>{art}</g>'
            + text(207, 23, 800, "ink", title, ' letter-spacing="-.6"') + text(233, 15.5, 400, "soft", line) + text(262, 13, 600, "ink", made))
    return svg(412, 284, body, css, f"{title}: {line}")


for name, theme in THEMES.items():
    open(f"art/name-{name}.svg", "w").write(hero(theme))
    for key in CARDS:
        open(f"art/{key}-{name}.svg", "w").write(card(key, theme))

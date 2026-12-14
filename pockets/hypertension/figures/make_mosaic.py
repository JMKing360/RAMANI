"""RAMANI's adaptation of Page's 1949 mosaic, and the side-by-side with the published original.

Every output is captioned "Adapted from Page IH, 1949". Never "original": the arrangement follows
the published figure, and the honest word for that is adapted. The published figure is shown beside
the adaptation, with its citation, because the history is the teaching point.
"""
import math, itertools, os
from playwright.sync_api import sync_playwright

HERE = os.path.dirname(os.path.abspath(__file__))
FONTS = os.path.abspath(os.path.join(HERE, "../../../node_modules/@fontsource"))
ORIGINAL = os.path.join(HERE, "page-1949-original.png")

# The eight factors, in Page's own clockwise order, each in RAMANI's hue for the axis it belongs to.
FACTORS = [
    ("Chemical", "#D65DC4"), ("Reactivity", "#F2A33C"), ("Volume", "#17B9AE"), ("Vascular caliber", "#F2A33C"),
    ("Viscosity", "#2BC98A"), ("Cardiac output", "#2E86E8"), ("Elasticity", "#F2A33C"), ("Neural", "#6D7CF0"),
]
GROUND, PANEL, INK, GREY, LINE = "#0A0F13", "#111A20", "#E9EFF3", "#8496A2", "#223038"
CITE = "Adapted from Page IH, 1949, as described in Khosla, Page and Bumpus, Biochem Pharmacol 1979"


def mosaic_svg(W, H, cx, cy, R, title_y, cite_lines, cite_y, title_size, label_size):
    n = len(FACTORS)
    pts = []
    for i in range(n):
        a = -math.pi / 2 + 2 * math.pi * i / n
        pts.append((cx + R * math.cos(a), cy + R * math.sin(a), a))
    out = [f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">',
           f'<rect width="{W}" height="{H}" fill="{GROUND}"/>']
    for (x1, y1, _), (x2, y2, _) in itertools.combinations(pts, 2):
        out.append(f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="{LINE}" stroke-width="1.5"/>')
    for (x, y, _), (_, hue) in zip(pts, FACTORS):
        out.append(f'<line x1="{x:.1f}" y1="{y:.1f}" x2="{cx}" y2="{cy}" stroke="{hue}" stroke-width="2.6" opacity="0.85"/>')
    hub = R * 0.44
    out.append(f'<circle cx="{cx}" cy="{cy}" r="{hub:.1f}" fill="{PANEL}" stroke="{LINE}" stroke-width="2"/>')
    out.append(f'<text x="{cx}" y="{cy - 4}" text-anchor="middle" font-family="SourceSerif" font-weight="700" '
               f'font-size="{label_size * 1.05:.0f}" fill="{INK}">Tissue perfusion</text>')
    out.append(f'<text x="{cx}" y="{cy + label_size * 1.2:.0f}" text-anchor="middle" font-family="Inter" font-weight="600" '
               f'font-size="{label_size * 0.7:.0f}" fill="{GREY}">pressure over resistance</text>')
    for (x, y, a), (name, hue) in zip(pts, FACTORS):
        out.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="12" fill="{hue}"/>')
        dx, dy = math.cos(a), math.sin(a)
        off = label_size * 1.35
        anchor = "middle" if abs(dx) < 0.3 else ("start" if dx > 0 else "end")
        out.append(f'<text x="{x + dx * off:.1f}" y="{y + dy * off + label_size * 0.35:.1f}" text-anchor="{anchor}" '
                   f'font-family="Inter" font-weight="800" font-size="{label_size}" fill="{INK}">{name}</text>')
    if title_y:
        out.append(f'<text x="{W / 2}" y="{title_y}" text-anchor="middle" font-family="SourceSerif" font-weight="700" '
                   f'font-size="{title_size}" fill="{INK}">Page’s mosaic, 1949</text>')
    for k, line in enumerate(cite_lines):
        y = cite_y - (len(cite_lines) - 1 - k) * label_size * 0.95
        out.append(f'<text x="{W / 2}" y="{y:.0f}" text-anchor="middle" font-family="Inter" font-weight="600" '
                   f'font-size="{label_size * 0.7:.0f}" fill="{GREY}">{line}</text>')
    out.append("</svg>")
    return "\n".join(out)


CSS = f'''<style>
@font-face{{font-family:"Inter";font-weight:600;src:url("file://{FONTS}/inter/files/inter-latin-600-normal.woff2")}}
@font-face{{font-family:"Inter";font-weight:800;src:url("file://{FONTS}/inter/files/inter-latin-800-normal.woff2")}}
@font-face{{font-family:"SourceSerif";font-weight:700;src:url("file://{FONTS}/source-serif-4/files/source-serif-4-latin-700-normal.woff2")}}
*{{box-sizing:border-box}} body{{margin:0;background:{GROUND};color:{INK};font-family:Inter}}
</style>'''

SPECS = {
    "page-mosaic-16x9": (1920, 1080, 960, 575, 320, 92, [CITE], 1046, 56, 32),
    "page-mosaic-square": (1080, 1080, 540, 560, 285, 88, ["Adapted from Page IH, 1949, as described in Khosla,",
                                                           "Page and Bumpus, Biochem Pharmacol 1979"], 1040, 50, 29),
}


def side_by_side():
    svg = mosaic_svg(900, 820, 450, 400, 265, 0, [], 0, 0, 27)
    return f'''<html><head>{CSS}</head><body style="width:1920px;padding:54px 64px">
<h1 style="font-family:SourceSerif;font-weight:700;font-size:46px;margin:0 0 6px">Page&rsquo;s mosaic, 1949</h1>
<p style="color:{GREY};font-size:18px;font-weight:600;margin:0 0 34px">The published figure, and the adaptation RAMANI draws from it.</p>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:48px;align-items:start">
  <div>
    <p style="font-size:13px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:{GREY};margin:0 0 14px">As published</p>
    <div style="background:#FFFFFF;border-radius:12px;padding:26px;display:flex;justify-content:center">
      <img src="file://{ORIGINAL}" style="width:100%;max-width:620px;height:auto"/>
    </div>
    <p style="color:{GREY};font-size:15px;line-height:1.5;margin:14px 0 0">
      Figure 1 of Khosla MC, Page IH, Bumpus FM. Interrelations between various blood pressure regulatory
      systems and the mosaic theory of hypertension. Biochem Pharmacol 1979;28:2867-82. Reproduced for
      teaching, with attribution. Page first set out the theory in JAMA in 1949.</p>
  </div>
  <div>
    <p style="font-size:13px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:{GREY};margin:0 0 14px">As RAMANI draws it</p>
    <div style="background:{PANEL};border-radius:12px;padding:10px;display:flex;justify-content:center">{svg}</div>
    <p style="color:{GREY};font-size:15px;line-height:1.5;margin:14px 0 0">
      {CITE}. Page&rsquo;s eight factors and his arrangement, redrawn in RAMANI&rsquo;s palette so each factor
      carries the hue of the axis it belongs to. Adapted, not original.</p>
  </div>
</div></body></html>'''


def main():
    with sync_playwright() as p:
        b = p.chromium.launch()
        for name, (W, H, cx, cy, R, ty, cl, cy2, ts, ls) in SPECS.items():
            html = f"<html><head>{CSS}</head><body>{mosaic_svg(W, H, cx, cy, R, ty, cl, cy2, ts, ls)}</body></html>"
            open(os.path.join(HERE, name + ".html"), "w").write(html)
            pg = b.new_page(viewport={"width": W, "height": H})
            pg.goto("file://" + os.path.join(HERE, name + ".html"))
            pg.wait_for_timeout(500)
            pg.screenshot(path=os.path.join(HERE, name + ".png"))
        open(os.path.join(HERE, "page-mosaic-compare.html"), "w").write(side_by_side())
        pg = b.new_page(viewport={"width": 1920, "height": 1200})
        pg.goto("file://" + os.path.join(HERE, "page-mosaic-compare.html"))
        pg.wait_for_timeout(700)
        pg.screenshot(path=os.path.join(HERE, "page-mosaic-compare.png"), full_page=True)
        b.close()
    print("figures written")


if __name__ == "__main__":
    main()

import math, itertools
from playwright.sync_api import sync_playwright
FONTS=__import__("os").path.abspath(__import__("os").path.join(__import__("os").path.dirname(__file__), "../../../node_modules/@fontsource"))
factors=["Chemical","Reactivity","Volume","Vascular caliber","Viscosity","Cardiac output","Elasticity","Neural"]
NAVY="#14284B"; INK="#0F1B2D"; GREY="#5F6B7A"; LINE="#C9D1DA"

def svg(W,H,cx,cy,R,title_y,cite_y,title_size,label_size):
    n=len(factors); pts=[]
    for i in range(n):
        a=-math.pi/2+2*math.pi*i/n
        pts.append((cx+R*math.cos(a), cy+R*math.sin(a), a))
    out=[f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">',
         f'<rect width="{W}" height="{H}" fill="#FFFFFF"/>']
    # every factor touches every other: thin grey chords
    for (x1,y1,_),(x2,y2,_) in itertools.combinations(pts,2):
        out.append(f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="{LINE}" stroke-width="1.6"/>')
    # each factor also acts on perfusion: navy spokes, heavier
    for x,y,_ in pts:
        out.append(f'<line x1="{x:.1f}" y1="{y:.1f}" x2="{cx}" y2="{cy}" stroke="{NAVY}" stroke-width="3"/>')
    hub=R*0.46
    out.append(f'<circle cx="{cx}" cy="{cy}" r="{hub:.1f}" fill="#FFFFFF" stroke="{NAVY}" stroke-width="5"/>')
    out.append(f'<text x="{cx}" y="{cy-6}" text-anchor="middle" font-family="SourceSerif" font-weight="700" font-size="{label_size*0.95:.0f}" fill="{NAVY}">Tissue perfusion</text>')
    out.append(f'<text x="{cx}" y="{cy+label_size*1.15:.0f}" text-anchor="middle" font-family="Inter" font-weight="600" font-size="{label_size*0.68:.0f}" fill="{GREY}">pressure over resistance</text>')
    for (x,y,a),f in zip(pts,factors):
        out.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="11" fill="{NAVY}"/>')
        dx,dy=math.cos(a),math.sin(a); off=label_size*1.3
        lx,ly=x+dx*off, y+dy*off+label_size*0.35
        anchor="middle" if abs(dx)<0.3 else ("start" if dx>0 else "end")
        out.append(f'<text x="{lx:.1f}" y="{ly:.1f}" text-anchor="{anchor}" font-family="Inter" font-weight="800" font-size="{label_size}" fill="{INK}">{f}</text>' if f!="Vascular caliber" else
                   f'<text x="{lx:.1f}" y="{ly:.1f}" text-anchor="{anchor}" font-family="Inter" font-weight="800" font-size="{label_size}" fill="{INK}">Vascular caliber</text>')
    out.append(f'<text x="{W/2}" y="{title_y}" text-anchor="middle" font-family="SourceSerif" font-weight="700" font-size="{title_size}" fill="{NAVY}">Page’s mosaic, 1949</text>')
    cite=["After Page IH, 1949, as described in Khosla, Page and Bumpus,","Biochem Pharmacol 1979. Original illustration."] if W<1500 else ["Original illustration after Page IH, 1949, as described in Khosla, Page and Bumpus, Biochem Pharmacol 1979"]
    for k,line in enumerate(cite):
        out.append(f'<text x="{W/2}" y="{cite_y-(len(cite)-1-k)*label_size*0.95:.0f}" text-anchor="middle" font-family="Inter" font-weight="600" font-size="{label_size*0.72:.0f}" fill="{GREY}">{line}</text>')
    out.append('</svg>')
    return "\n".join(out)

css=f'''<style>
@font-face{{font-family:"Inter";font-weight:600;src:url("file://{FONTS}/inter/files/inter-latin-600-normal.woff2")}}
@font-face{{font-family:"Inter";font-weight:800;src:url("file://{FONTS}/inter/files/inter-latin-800-normal.woff2")}}
@font-face{{font-family:"SourceSerif";font-weight:700;src:url("file://{FONTS}/source-serif-4/files/source-serif-4-latin-700-normal.woff2")}}
body{{margin:0}}</style>'''
specs={"page-mosaic-16x9":(1920,1080,960,575,330,95,1050,58,34),
       "page-mosaic-square":(1080,1080,540,570,300,95,1050,52,30)}
with sync_playwright() as p:
    b=p.chromium.launch()
    for name,(W,H,cx,cy,R,ty,cy2,ts,ls) in specs.items():
        s=svg(W,H,cx,cy,R,ty,cy2,ts,ls)
        open(name+".svg","w").write(s)
        pg=b.new_page(viewport={"width":W,"height":H})
        open(name+".html","w").write(f"<html><head>{css}</head><body>{s}</body></html>")
        pg.goto("file://./"+name+".html"); pg.evaluate("document.fonts.ready")
        pg.wait_for_timeout(500)
        pg.screenshot(path=name+".png")
    b.close()
print("ok")

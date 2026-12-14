import json
from playwright.sync_api import sync_playwright
F="/home/claude/ramani/node_modules/@fontsource"
A=[("volume","Volume","#17B9AE"),("pump","Pump","#2E86E8"),("tone","Tone","#F2A33C"),("rate","Rate","#EF5B4C"),
   ("autonomic","Autonomic","#6D7CF0"),("kidney","Kidney","#8CC63F"),("hormones","Hormones","#D65DC4"),("delivery","Delivery","#2BC98A")]
css=f'''<style>
@font-face{{font-family:"Inter";font-weight:600;src:url("file://{F}/inter/files/inter-latin-600-normal.woff2")}}
@font-face{{font-family:"Inter";font-weight:800;src:url("file://{F}/inter/files/inter-latin-800-normal.woff2")}}
@font-face{{font-family:"SourceSerif";font-weight:700;src:url("file://{F}/source-serif-4/files/source-serif-4-latin-700-normal.woff2")}}
*{{box-sizing:border-box}} body{{margin:0;background:#0A0F13;color:#E9EFF3;font-family:Inter;width:1600px;padding:56px 60px}}
h1{{font-family:SourceSerif;font-weight:700;font-size:40px;margin:0 0 6px}}
.sub{{color:#748794;font-size:16px;font-weight:600;margin:0 0 40px}}
.row{{display:grid;grid-template-columns:repeat(8,1fr);gap:14px;margin-bottom:34px}}
.sw{{border-radius:14px;padding:16px;min-height:150px;display:flex;flex-direction:column;justify-content:space-between;position:relative;overflow:hidden}}
.sw .n{{font-weight:800;font-size:15px;letter-spacing:.04em;text-transform:uppercase}}
.sw .h{{font-weight:600;font-size:12px;opacity:.75;font-variant-numeric:tabular-nums}}
.sw .g{{position:absolute;right:8px;bottom:-14px;font-family:SourceSerif;font-weight:700;font-size:62px;opacity:.2;line-height:1}}
.node{{border-radius:14px;padding:14px;min-height:118px;border:1px solid;display:flex;flex-direction:column;justify-content:space-between;position:relative;overflow:hidden}}
.node .t{{font-weight:700;font-size:13px;line-height:1.25}}
.node .p{{font-weight:800;font-size:13px;text-align:right}}
.node .g2{{position:absolute;right:10px;top:6px;font-family:SourceSerif;font-weight:700;font-size:40px;opacity:.22;line-height:1}}
.node .rail{{position:absolute;left:0;bottom:0;height:3px;border-radius:0 99px 99px 0}}
.node .g2{{position:absolute;right:8px;top:4px;font-family:SourceSerif;font-weight:700;font-size:40px;opacity:.22;line-height:1}}
.node .rail{{position:absolute;left:0;bottom:0;height:3px;border-radius:0 99px 99px 0}}
.lab{{font-size:12px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#748794;margin:0 0 12px}}
.bar{{height:7px;border-radius:99px;background:#223038;overflow:hidden;margin-bottom:7px}}
.bar span{{display:block;height:100%;border-radius:99px}}
</style>'''
def mix(hex1,hex2,t):
    a=[int(hex1[i:i+2],16) for i in (1,3,5)]; b=[int(hex2[i:i+2],16) for i in (1,3,5)]
    return "#"+"".join(f"{round(a[i]+(b[i]-a[i])*t):02x}" for i in range(3))
sw="".join(f'<div class="sw" style="background:{h};color:#07100F"><span class="n">{n}</span><span class="h">{h}</span><span class="g">{i+1}</span></div>' for i,(k,n,h) in enumerate(A))
nodes=""
for i,(k,n,h) in enumerate(A):
    t=[0.95,0.72,0.5,0.3,0.18,0.1,0.06,0.03][i]
    bg=mix("#18232B",h,0.26*t)
    nodes+=('<div class="node" style="background:%s;border-color:%s;color:#E9EFF3">'
            '<span class="g2" style="color:%s">%d</span>'
            '<span class="t">%s driver</span><span class="p">%d%%</span>'
            '<span class="rail" style="background:%s;width:%d%%"></span></div>'
            % (bg, h if t>0.08 else "#223038", h, round(t*100), n, round(t*100), h, max(3,round(t*100))))
bars="".join(f'<div><div class="bar"><span style="width:{w}%;background:{h}"></span></div><div class="lab" style="margin:0">{n}</div></div>' for (k,n,h),w in zip(A,[100,22,64,10,48,80,36,14]))
html=f'<html><head>{css}</head><body><h1>RAMANI colour</h1><p class="sub">One hue per axis of the shared physiological state space. Colour is the encoding, not the decoration.</p><p class="lab">The eight</p><div class="row">{sw}</div><p class="lab">A node carrying weight: the fill is capped so body text never drops below 8:1</p><div class="row">{nodes}</div><p class="lab">The axis bar, one patient</p><div class="row">{bars}</div></body></html>'
open("palette.html","w").write(html)
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={"width":1600,"height":900})
    pg.goto("file:///home/claude/figures/palette.html"); pg.wait_for_timeout(700)
    pg.screenshot(path="palette.png", full_page=True); b.close()
print("ok")

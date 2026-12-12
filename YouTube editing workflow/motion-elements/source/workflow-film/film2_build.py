import sys, base64, os
import os
HERE=os.path.dirname(os.path.abspath(__file__))
os.chdir(HERE)
G3=os.path.join(HERE,'..','shared')
sys.path.insert(0,G3)
import pf
from pf import ICONS, SYM, CUR, CURO, ico as _ico
ICONS.update({
 'clock':'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 'scissors':'<circle cx="6" cy="7" r="2.5"/><circle cx="6" cy="17" r="2.5"/><path d="M8 8.5L20 18M8 15.5L20 6"/>',
 'caption':'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M7 11h4M13 11h4M7 15h7"/>',
 'image':'<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="1.6"/><path d="M4 18l5-5 4 4 3-3 4 4"/>',
 'tag':'<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.2"/>',
 'bulb':'<path d="M9 18h6M10 21h4M12 3a6 6 0 00-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0012 3z"/>',
 'wand':'<path d="M5 19l9-9M13 6l1-3 1 3 3 1-3 1-1 3-1-3-3-1z"/>',
})
ICONS.update({'mic':'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/>','larr':'<path d="M19 12H5M11 6l-6 6 6 6"/>','rarr':'<path d="M5 12h14M13 6l6 6-6 6"/>'})
ico=pf.ico
TAP='<span class="cur tap"></span>'
D=os.path.join(HERE,'..','..','assets','brand')
sym=open(os.path.join(D,'prompted-symbol.svg')).read()
LOGO='<span class="lg">'+sym+'</span>'
A='assets/'
def u(n): return 'data:image/jpeg;base64,'+base64.b64encode(open(A+n+'.jpg','rb').read()).decode()
IM={k:u(k) for k in ['thumb','edit','timeline','mo1','mo2','mo3','mo4','finalthumb']}
def img(k,extra=''): return f'<img src="{IM[k]}" {extra}>'
COLS={'Idea agent':'#FF8A3D','Title agent':'#F59E3B','Script agent':'#F2D14B','Editing agent':'#6EDC9A','Motion agent':'#58B6F2','Final touches agent':'#9B8CFF'}
def chip(n,ic): return f'<span class="chp"><i style="background:{COLS[n]}">{ico("chk","")}</i>{n}</span>'
AGENTS=[('Idea agent','bulb'),('Title agent','tag'),('Script agent','doc'),('Editing agent','scissors'),('Motion agent','wand'),('Final touches agent','tick')]
BDEFS='''<svg width="0" height="0" style="position:absolute"><defs>
<radialGradient id="gGl" cx="38%" cy="30%" r="75%"><stop offset="0" stop-color="#ffffff" stop-opacity=".97"/><stop offset=".35" stop-color="#FFF3B0" stop-opacity=".85"/><stop offset=".75" stop-color="#FFC94A" stop-opacity=".7"/><stop offset="1" stop-color="#F59E3B" stop-opacity=".55"/></radialGradient>
<radialGradient id="gGd" cx="38%" cy="30%" r="75%"><stop offset="0" stop-color="#4a4f6c" stop-opacity=".9"/><stop offset=".6" stop-color="#23263a" stop-opacity=".9"/><stop offset="1" stop-color="#14162a" stop-opacity=".95"/></radialGradient>
<linearGradient id="gBs" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5b6076"/><stop offset=".35" stop-color="#e3e6f1"/><stop offset=".7" stop-color="#8a8fa6"/><stop offset="1" stop-color="#3b3e50"/></linearGradient>
<filter id="fGl" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="2.2"/></filter>
</defs></svg>'''
GLASS='M30 4 C14 4 6 16 6 29 C6 40 13 46 17 54 C19 58 19 62 19 64 H41 C41 62 41 58 43 54 C47 46 54 40 54 29 C54 16 46 4 30 4 Z'
def bulb3d(cls=''):
    return (f'<svg class="bulb3d {cls}" viewBox="0 0 60 92">'
     f'<path d="{GLASS}" fill="url(#gGd)" stroke="#5b6080" stroke-width="1"/>'
     '<path d="M24 62 V45 C24 39 30 39 30 45 C30 39 36 39 36 45 V62" fill="none" stroke="#6a6f8c" stroke-width="1.6" stroke-linecap="round"/>'
     f'<g class="lit"><circle cx="30" cy="40" r="20" fill="#FFB938" opacity=".6" filter="url(#fGl)"/><path d="{GLASS}" fill="url(#gGl)" stroke="#fff" stroke-opacity=".7" stroke-width="1"/>'
     '<path d="M24 62 V45 C24 39 30 39 30 45 C30 39 36 39 36 45 V62" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>'
     '<ellipse cx="20" cy="17" rx="4.2" ry="9" fill="#fff" opacity=".6" transform="rotate(-22 20 17)"/></g>'
     '<rect x="19" y="64" width="22" height="6" rx="2" fill="url(#gBs)"/><rect x="19" y="71" width="22" height="6" rx="2" fill="url(#gBs)"/><rect x="20" y="78" width="20" height="5" rx="2" fill="url(#gBs)"/><path d="M24 84 H36 L33 90 H27 Z" fill="#3b3e50"/></svg>')
def bulbs(n,small=False): return '<div class="bulbs'+(' sm' if small else '')+'">'+''.join(bulb3d(f'b{i}') for i in range(n))+'</div>'
SCR='<div class="scr"><div class="hd"><s style="width:94%"></s><s style="width:84%"></s><s style="width:58%"></s></div><div class="mt"><s style="width:72%"></s></div><div class="pl"><s style="width:24%"></s></div><div class="pl"><s style="width:50%"></s><s style="width:34%"></s></div><div class="pl"><s style="width:30%"></s></div><div class="mt"><s style="width:86%"></s></div><div class="pl"><s style="width:56%"></s><s style="width:30%"></s></div><div class="pl"><s style="width:36%"></s><s style="width:22%"></s><s style="width:24%"></s></div></div>'
def content_big(i):
    if i==0: return '<div class="ct">'+bulbs(5)+'</div>'
    if i==1: return '<div class="ct">'+img('thumb')+'</div>'
    if i==2: return '<div class="ct">'+SCR+'</div>'
    if i==3: return '<div class="ct">'+img('edit')+'</div>'
    if i==4: return '<div class="ct"><div class="mo">'+''.join(img('mo'+str(k)) for k in range(1,5))+'</div></div>'
    return '<div class="ct">'+img('finalthumb')+'<div class="chk"><span>&#10003; Description</span><span>&#10003; Chapters</span><span>&#10003; Tags</span></div></div>'
def agc(i):
    n,ic=AGENTS[i]; return f'<div class="agc">{chip(n,ic)}{content_big(i)}</div>'
def pc(i):
    n,ic=AGENTS[i]
    if i==0: body=bulbs(5,True)
    elif i==1: body=img('thumb')
    elif i==2: body=SCR
    elif i==3: body=img('edit')+img('timeline')
    elif i==4: body='<div class="mo">'+''.join(img('mo'+str(k)) for k in range(1,5))+'</div>'
    else: body=img('finalthumb')+'<div class="chk"><span>&#10003; Description</span><span>&#10003; Chapters</span><span>&#10003; Tags</span></div>'
    return f'<div class="pc">{chip(n,ic)}{body}</div>'
def tiles5():
    names=['clock','scissors','caption','image','tag']; out=''
    import math
    for i,n in enumerate(names):
        a=2*math.pi*i/5-math.pi/2; x=50+34*math.cos(a); y=50+34*math.sin(a)
        out+=f'<span class="tile" data-a="{a:.4f}" style="left:{x:.1f}%;top:{y:.1f}%;width:7cqw;height:7cqw">{ico(n)}</span>'
    return out
L={}
L[1]='<div class="qq" id="qq"></div><div class="scrib" id="scrib"></div>'
ticks=''.join(f'<line x1="50" y1="9" x2="50" y2="{15 if i%3 else 18}" transform="rotate({i*30} 50 50)"/>' for i in range(12))
CLK='<svg class="clk" viewBox="0 0 100 100" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"><circle cx="50" cy="50" r="44"/>'+ticks+'<line id="hm" x1="50" y1="50" x2="50" y2="20" stroke-width="4"/><line id="hh" x1="50" y1="50" x2="50" y2="32" stroke-width="5"/><circle cx="50" cy="50" r="3" fill="#fff"/></svg>'
HG='<svg class="hg" viewBox="0 0 60 100" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><defs><clipPath id="gl"><path d="M14 10 H46 V21 L31 50 L46 79 V90 H14 V79 L29 50 L14 21 Z"/></clipPath></defs><rect id="st" x="10" y="12" width="40" height="38" fill="#3D5AFE" stroke="none" clip-path="url(#gl)"/><rect id="sb" x="10" y="88" width="40" height="0" fill="#3D5AFE" stroke="none" clip-path="url(#gl)"/><path d="M12 8 H48 M12 92 H48"/><path d="M14 8 V21 L29 50 L14 79 V92 M46 8 V21 L31 50 L46 79 V92"/></svg>'
TK=''.join(f'<line x1="100" y1="{28 if i%3 else 24}" x2="100" y2="{38 if i%3 else 44}" stroke="#fff" stroke-width="{3 if i%3 else 5}" stroke-linecap="round" transform="rotate({i*30} 100 100)"/>' for i in range(12))
CLK3=('<div class="clk3"><svg viewBox="0 0 200 200" width="100%" height="100%"><defs>'
 '<linearGradient id="cBz" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".35" stop-color="#b9bed2"/><stop offset=".7" stop-color="#5d627a"/><stop offset="1" stop-color="#2a2d3d"/></linearGradient>'
 '<linearGradient id="cBz2" x1="1" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#d9dcea"/><stop offset=".5" stop-color="#4a4e66"/><stop offset="1" stop-color="#1b1d2a"/></linearGradient>'
 '<radialGradient id="cFc" cx="35%" cy="28%" r="85%"><stop offset="0" stop-color="#3a3f5e"/><stop offset=".55" stop-color="#171a2e"/><stop offset="1" stop-color="#090b16"/></radialGradient>'
 '<linearGradient id="cHd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9ea3b8"/><stop offset=".5" stop-color="#fff"/><stop offset="1" stop-color="#9ea3b8"/></linearGradient>'
 '<radialGradient id="cLm" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#D4F04A" stop-opacity=".55"/><stop offset="1" stop-color="#D4F04A" stop-opacity="0"/></radialGradient>'
 '</defs>'
 '<ellipse id="cSh" cx="100" cy="188" rx="62" ry="8" fill="#000" opacity=".5"/>'
 '<circle id="cGl" cx="100" cy="100" r="100" fill="url(#cLm)" opacity="0"/>'
 '<circle cx="100" cy="100" r="94" fill="url(#cBz)"/><circle cx="100" cy="100" r="86" fill="url(#cBz2)"/>'
 '<circle id="cRing" cx="100" cy="100" r="90" fill="none" stroke="#D4F04A" stroke-width="7" opacity="0"/>'
 '<circle cx="100" cy="100" r="80" fill="url(#cFc)"/><circle id="cTint" cx="100" cy="100" r="80" fill="#D4F04A" opacity="0"/>'
 '<path d="M38 70 A70 70 0 0 1 120 32" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="5" stroke-linecap="round"/>'
 '<g id="cTicks">'+TK+'</g>'
 '<g id="cHands"><g id="cH"><rect x="96" y="52" width="8" height="52" rx="4" fill="url(#cHd)"/></g><g id="cM"><rect x="97" y="34" width="6" height="70" rx="3" fill="url(#cHd)"/></g>'
 '<g id="cS"><rect x="99" y="30" width="2.4" height="86" rx="1.2" fill="#D4F04A"/></g><circle cx="100" cy="100" r="7" fill="url(#cBz)"/><circle cx="100" cy="100" r="3" fill="#D4F04A"/></g>'
 '<path id="cCk" d="M56 104 L88 136 L146 68" fill="none" stroke="#0A0A0A" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="200" stroke-dashoffset="200"/>'
 '</svg></div><div class="cpulse"></div>')
L[2]='<div class="cgrp"><div class="cw">'+CLK3+'</div><div class="big2" id="nm">Not anymore.</div></div>'
L[3]='<div class="glow2"></div><div class="meet2"><span class="lg3">'+sym+'</span><div class="mt2">Meet Prompted</div></div>'
L[4]='<div class="fimg" style="left:6%;top:12%;transform:rotate(-6deg)"><img style="width:100%;border-radius:.8cqw" src="'+IM['thumb']+'"></div><div class="fimg" style="right:7%;top:18%"><img style="width:100%;border-radius:.8cqw" src="'+IM['edit']+'"></div><div class="fimg" style="left:9%;bottom:12%"><img style="width:100%;border-radius:.8cqw" src="'+IM['mo1']+'"></div><div class="fimg" style="right:9%;bottom:10%;transform:rotate(5deg)"><img style="width:100%;border-radius:.8cqw" src="'+IM['mo3']+'"></div><div class="prm" id="prm"></div>'
L[5]='<div class="tstack">'+''.join(agc(i) for i in range(6))+'<span class="cur tap" style="left:78%;top:50%"></span><div class="glow2"></div></div>'
L[6]='<div class="app" style="left:0;right:0;top:0;bottom:0;border:none;background:none;box-shadow:none;display:block;overflow:visible"><div class="pipe">'+''.join(pc(i) for i in range(6))+'</div><svg class="wires" viewBox="0 0 1920 946" id="wires"></svg></div><div class="glow2"></div>'
L[7]='<div class="mac6"><div class="pbar"></div>'+''.join(f'<div class="nv m">{ico(ic,"ic")}<span>{n.replace(" agent","")}</span></div>' for n,ic in AGENTS)+'</div><div class="glow2"></div>'
L[8]='<div class="term"><span class="gt">&gt;</span><span class="tx" id="tx"></span><span class="blk"></span></div><div class="tline"></div><div class="glow2"></div>'
L[9]='<div class="tagc">'+SYM+'YouTube editing</div><div class="comp"><span class="mic">'+ico('mic','ic')+'</span><span class="ctx" id="ctx"></span><span class="cb2"></span><span class="run">'+ico('larr','ic')+'</span></div><div class="glow2"></div>'
L[10]='<div class="rip r1"></div><div class="rip r2"></div><div class="runbig">'+ico('larr','ic')+'</div><span class="cur tap" style="left:60%;top:100%"></span><div class="glow2"></div>'
L[11]='<div class="relay"><i class="rline"></i>'+''.join(f'<span class="rl" style="--c:{COLS[n]}">{ico(ic,"ic")}</span>' for n,ic in AGENTS)+'</div>'
L[12]=('<div class="chatui"><div class="chtop"><span class="tl">'+SYM+'<b>Prompted</b></span><span class="tr"><i></i></span></div>'
 '<div class="msgs"><div class="flow"><div class="um"><div class="ub">Edit my raw cut and make it ready to publish.<span class="chip s">'+SYM+'YouTube editing</span></div></div>'
 '<div class="am"><span class="av">'+SYM+'</span><div class="ab"><p class="g">Worked for a moment &#8250;</p><div class="dots"><i></i><i></i><i></i></div><p>Video edited.</p><p>Ready to publish.</p><div class="rcol">'+agc(3)+agc(4)+agc(5)+'</div></div></div></div></div>'
 '<div class="cmp2"><span class="pl">+</span><span class="ph">Reply to Prompted...</span><span class="snd">&#8593;</span></div></div>')
L[13]='<div class="pub"><div class="pfill"></div><span class="plab">Slide to publish</span><span class="phd">'+ico('rarr','ic')+'<b class="tkm">'+ico('tick','ic')+'</b></span></div><span class="cur tap" style="left:50%;top:100%"></span>'
L[14]='<div class="vs"><span>VS</span></div><div class="cmpA"><div class="n">1</div><div class="l">video edited<br>per week</div></div><div class="cmpB"><div class="stk">'+''.join(f'<img src="{IM["thumb"]}" style="left:{i*.9}cqw;top:{i*2.6}cqw">' for i in range(5))+'</div><div class="n">5</div><div class="l">videos edited<br>in 1 day</div></div>'
L[15]='<div class="frag f1">Idea</div><div class="frag f2">Motion agent</div><div class="frag f3">Title agent</div><div class="frag f4">Final touches agent</div><div class="tg2"><div class="tl1">You film.</div><i class="tvl"></i><div class="tl2">Our workflows<br>do the rest.</div></div>'
L[16]='<div class="ring2"></div><div class="orb6"><span class="od" style="--c:#FF8A3D"></span><span class="od" style="--c:#F59E3B"></span><span class="od" style="--c:#F2D14B"></span><span class="od" style="--c:#6EDC9A"></span><span class="od" style="--c:#58B6F2"></span><span class="od" style="--c:#9B8CFF"></span></div><div class="lk3"><span class="lg2">'+sym+'</span><i class="shine"></i></div>'
def PAL(s):
    for a,c in [('#3D5AFE','#D4F04A'),('#3d5afe','#D4F04A'),('rgba(61,90,254','rgba(212,240,74'),('#6F86FF','#E6FA7A'),('#9DAEFF','#EEFC9A'),('#c9d1ff','#F3FDB8'),('#C9D1FF','#F3FDB8'),('rgba(111,134,255','rgba(230,250,122'),('#2a3170','#6b7a1f'),('#233a8c','#5a6a18')]:
        s=s.replace(a,c)
    return s
EXTRA=open('film2_extra.css').read()
css=PAL(open(G3+'/stage.css').read()); css2=PAL(open('film2.css').read())
L[2]=PAL(L[2]) if False else L[2]
scenes=''.join(f'<div class="stg sc" id="sc{n}" style="display:none">{L[n].replace("{LOGO}",LOGO)}</div>\n' for n in range(1,17))
js_base=open(G3+'/video.js').read()
head=js_base[:js_base.index('/* ---------------- 1 */')]
REEL=os.environ.get('REEL')=='1'
SW,SH=(1080,1920) if REEL else (1920,946)
RCSS=open('reel2.css').read() if REEL else ''
head=head.replace('const V=!!window.REEL;','const V='+('true' if REEL else 'false')+';')
film=open('film2.js').read()
for a,c in [('mix(61,19,drain)','mix(212,19,drain)'),('mix(90,20,drain)','mix(240,20,drain)'),('mix(254,26,drain)','mix(74,26,drain)'),('mix(42,19,drain)','mix(180,19,drain)'),('mix(63,20,drain)','mix(205,20,drain)'),('mix(192,26,drain)','mix(50,26,drain)'),('mix(5,111,fill)','mix(5,230,fill)'),('mix(5,134,fill)','mix(5,250,fill)'),('mix(5,255,fill)','mix(5,122,fill)'),('mix(5,61,fill)','mix(5,212,fill)'),('mix(5,90,fill)','mix(5,240,fill)'),('mix(5,254,fill)','mix(5,74,fill)'),('mix(58,111,fill)','mix(58,230,fill)'),('mix(61,134,fill)','mix(61,250,fill)'),('mix(74,255,fill)','mix(74,122,fill)'),('rgba(61,90,254','rgba(212,240,74'),('BL=[111,134,255]','BL=[230,250,122]')]:
    film=film.replace(a,c)
page=f'''<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap">
<style>:root{{--sans:'Instrument Sans',system-ui,sans-serif;--mono:'JetBrains Mono',monospace}}
html,body{{margin:0;background:#000}}
#stage{{position:relative;width:{SW}px;height:{SH}px;overflow:hidden;background:#07080F}}
.stg.sc{{position:absolute;inset:0;width:{SW}px;height:{SH}px;aspect-ratio:auto;border:none;border-radius:0;background:transparent;container-type:inline-size;overflow:hidden}}
{css}
.stg.sc{{border:none;border-radius:0;aspect-ratio:auto}}
.stg .tstack{{position:absolute;inset:0}}
{css2}
{EXTRA}
{RCSS}
</style>
<div id="stage">{BDEFS}{scenes}</div>
<script>{head}
{film}</script>'''
open('reel2.html' if REEL else 'film2.html','w').write(page)
print(len(page)//1024,'KB')

# Faithful Prompted recreations of each reference frame: same layout, only text and colour change.
import math
ICONS = {
 'shield':'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5L16 9.5"/>',
 'term':'<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M7 10l3 2-3 2M12 15h5"/>',
 'list':'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8.5 8l1.5 1.5L13 6.5M8.5 14l1.5 1.5 3-3M15 9h1M15 15h1"/>',
 'brain':'<circle cx="8" cy="8" r="2.2"/><circle cx="16" cy="7" r="2.2"/><circle cx="12" cy="16" r="2.2"/><path d="M9.8 9.2l1.4 4.8M14.4 8.8l-1.6 5M10 8h4"/>',
 'tools':'<path d="M14 5a4 4 0 00-5 5l-6 6 3 3 6-6a4 4 0 005-5l-3 2-2-2z"/>',
 'route':'<circle cx="6" cy="6" r="2.2"/><circle cx="18" cy="18" r="2.2"/><path d="M8 6h6a3 3 0 010 6h-4a3 3 0 000 6h6"/>',
 'box':'<path d="M12 3l8 4v10l-8 4-8-4V7z"/><path d="M4 7l8 4 8-4M12 11v10"/>',
 'key':'<circle cx="8" cy="12" r="3.5"/><path d="M11.5 12H21M17 12v3M20 12v2"/>',
 'doc':'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
 'tick':'<circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/>',
 'chk':'<path d="M5 12.5l4.5 4.5L19 7"/>',
 'play':'<path d="M8 5l11 7-11 7z"/>',
 'clip':'<path d="M20 11l-8 8a5 5 0 01-7-7l8-8a3.5 3.5 0 015 5l-8 8a2 2 0 01-3-3l7-7"/>',
 'inbox':'<path d="M4 13l2-8h12l2 8v6H4z"/><path d="M4 13h5l1 2h4l1-2h5"/>',
 'merge':'<circle cx="6" cy="5" r="2"/><circle cx="6" cy="19" r="2"/><circle cx="18" cy="12" r="2"/><path d="M6 7v10M8 12h8"/>',
 'dots':'<circle cx="6" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="18" cy="12" r="1.4"/>',
}
def ico(n, cls='ic'):
    return f'<svg class="{cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">{ICONS[n]}</svg>'

SYM='<span class="sym"><i>P</i><u></u></span>'
CUR='<svg class="cur" viewBox="0 0 24 28"><path d="M3 2l17 12.5-7.2 1.2 4.2 8.3-3.4 1.7-4.2-8.3L3 22z" fill="#fff" stroke="#0A0A0A" stroke-width="1.4" stroke-linejoin="round"/></svg>'
CURO='<svg class="cur" viewBox="0 0 24 28"><path d="M3 2l17 12.5-7.2 1.2 4.2 8.3-3.4 1.7-4.2-8.3L3 22z" fill="#0A0A0A" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/></svg>'

TEN=['term','shield','list','brain','tools','route','box','key','doc','tick']
def tiles(names, rx, ry, sizes, blur):
    out=''
    for i,n in enumerate(names):
        a=2*math.pi*i/len(names)-math.pi/2
        x=50+rx*math.cos(a); y=50+ry*math.sin(a)
        sz=sizes[i%len(sizes)]; b=blur[i%len(blur)]
        out+=f'<span class="tile" style="left:{x:.1f}%;top:{y:.1f}%;width:{sz}cqw;height:{sz}cqw;filter:blur({b}px)">{ico(n)}</span>'
    return out

LAYERS=[('Security Checked','reviewed before release','shield'),('Expert Know-How Guides','years of practice','doc'),('Tool & Model Selection','the right tools, chosen','tools'),('Instruction Files','how an expert would do it','list'),('Checks & Decision Rules','quality checks built in','tick'),('Finalised Workflow','every step, in order','route'),('Finished Output','ready to publish or send','box')]
def card(i,y,rot,op=1,sc=1):
    t,m,ic=LAYERS[i]
    return f'<div class="tcard" style="top:{y}%;transform:rotate({rot}deg) scale({sc});opacity:{op}"><span class="itile">{ico(ic)}</span><div class="tt"><b>{t}</b><em>{m}</em></div><span class="plus2">+</span></div>'

def rows():
    r=''
    for i,(t,m,ic) in enumerate(LAYERS):
        r+=f'<div class="row"><span class="bar"></span><span class="cir"></span><span class="itile s">{ico(ic)}</span><b>{t}</b><em>{m}</em><span class="age">{i+1}m</span></div>'
    return r

def nav(items, active=None, big=False):
    return ''.join(f'<div class="nv{" on" if x==active else ""}">{ico(ic)}<span>{x}</span></div>' for x,ic in items)
NAV=[('What to Open','inbox'),('What to Install','merge'),('What to Paste','doc'),('What to Run','term'),('What to Expect','play')]

PF = {
 1:('<div class="ghostw">Experts</div><div class="w1">Experts</div>','Small word, huge blurred ghost copy behind it, exactly as the reference'),
 2:('<div class="w2">already did the setup.</div>'+tiles(TEN,41,35,[6.4,5,7.4,5.6,6.4,5,7.4,5.6,6.4,5],[0,1,2,0,1,0,2,1,0,2]),'Sentence centred, ten dark icon tiles in a ring at three depths'),
 3:('<div class="w2">FOR YOU</div>'+tiles(TEN,25,31,[5.4,4.2,6.2,4.8],[0,1,0,2,1]),'Tiles orbit tight around the decoded word'),
 4:(card(2,-8,-1.2,.55)+card(3,16,.5)+card(4,42,-.6)+card(5,70,1.6,.8)+CUR.replace('class="cur"','class="cur" style="left:46%;top:58%"')+'<div class="glow2"></div>','Dark cards in a gentle 3D tilt, blue glow rising from the bottom edge. Same cards, new text'),
 5:('<div class="app"><div class="sb"><div class="brand">'+SYM+'<b>prompted.</b></div>'+nav(NAV,'What to Open')+'</div><div class="mn cg">'+''.join(f'<div class="wc{" on" if i==0 else ""}"><b>{n}</b><s></s><s></s></div>' for i,n in enumerate(['YouTube Content Machine','Fitness Dashboard','LinkedIn Post Creation Workflow','Finance Dashboard']))+'</div></div><div class="glow2"></div>','Tabs flatten into the Prompted screen: four workflow cards, the first highlighted'),
 6:('<div class="mac">'+''.join(f'<div class="nv m{" on" if x=="What to Expect" else ""}">{ico(ic)}<span>{x}</span></div>' for x,ic in NAV[:5])+'</div><div class="rings"><i></i><i></i><i class="al"></i></div>','Macro on the sidebar, pill lands on the last step'),
 7:('<div class="giant">Here is th<span class="caret"></span></div><div class="glow2"></div>','Giant text, tall caret, crops off the left edge'),
 8:('<div class="pb"><div class="pbt">Here is the raw cut, the full file I have just filmed. Edit the video, remove bad shots, add motion graphics, and make it ready to publish on Youtube <span class="chip">'+SYM+'YouTube Content Machine</span><span class="cb"></span></div><div class="pbr"><span class="pp">+</span><span class="sd">'+ico('chk','ic')+'</span></div></div><div class="glow2"></div>','Dark prompt box, workflow chip at the end of the text, blue send button'),
 9:('<div class="halo"><div class="sbtn">&#8593;</div></div>'+CUR.replace('class="cur"','class="cur big" style="left:55%;top:52%"')+'<div class="glow2"></div>','Big send button with halo, white cursor arrives'),
 10:('<div class="wk">Working...</div><div class="orb o1"></div><div class="orb o2"></div><div class="orb o3"></div>','Blue-to-grey shimmer on the word, faint orbs behind'),
 11:('<div class="slab2">Here is the raw cut, the full file I have just filmed. Edit the video, remove bad shots, add motion graphics, and make it ready to publish on Youtube <span class="chip s">'+SYM+'YouTube Content Machine</span></div><div class="out"><p class="g">Worked for 6 seconds &#8250;</p><p>Video edited fully.</p><p>Posts ready to be published.</p><div class="agent"><div>'+SYM+'<b>YouTube Content Machine</b></div><em>Posts ready to be published</em></div></div>','Slab drains to grey, result lines stream in, agent card shimmers blue'),
 12:('<div class="code"><div class="ch"><span class="fn">'+ico('doc','ic')+'Finalised Workflow <i>youtube</i></span><span class="cnt"><b class="p">+7</b> <b class="m">-1</b></span></div>'
     '<div class="cl"><span class="n">4</span></div><div class="cl"><span class="n">5</span><code>workflow:</code></div>'
     '<div class="cl rd"><span class="n">-</span><code>setup: <u>Hours of setup</u>,</code></div><div class="cl rd"><span class="n">-</span><code>steps: &#39;trial and error&#39;,</code></div><div class="cl rd"><span class="n">-</span><code>time: 12 hours,</code></div>'
     '<div class="cl gn"><span class="n">10</span><code>security: <mark>Security Checked</mark>,</code></div><div class="cl gn"><span class="n">11</span><code>guides: <mark>Expert Know-How Guides</mark>,</code></div><div class="cl gn"><span class="n">12</span><code>prompts: Tested prompts, install: Install commands,</code></div>'
     '<div class="cl"><span class="n">13</span><code>}</code></div></div>','Old way in white hatching, new way in bright blue, same block structure as the code diff'),
 13:('<div class="wnd"><div class="top"><span>'+SYM+'</span><i class="crumb"></i><span class="btns"><u></u><u></u><u></u></span></div><div class="cols2"><div class="ed"><div class="ln"></div><div class="ln w6"></div><div class="ln w8"></div><div class="ln w5 hl"></div><div class="ln w7 hl"></div><div class="ln w4 hl"></div><div class="ln w6"></div><div class="ln w3"></div></div><div class="chatp"><div class="chh">'+SYM+'<b>Prompted</b><span>&times;</span></div><div class="inp2"><em>Ask Prompted...</em><div class="ir"><span>'+ico('clip','ic')+'</span><span class="sd">&#8593;</span></div></div></div></div></div><div class="glow2"></div>','Platform window with side chat panel. Screen only, no added text'),
 14:('<div class="panel"><div class="rep"><span class="l1">Seven layers of know-how.</span><span class="l2">One finished result.</span></div><div class="prc"><div class="thumbv"><i></i></div><div class="pi"><b>Example result</b><em>YouTube video edited in 10 minutes instead of 12 hours</em></div><span class="pv">Preview</span></div><div class="inp2 low"><em>Ask Prompted...</em></div></div><div class="glow2"></div>','Reply in two lines with gradient type, example-result card slides up'),
 15:('<div class="ap">'+ico('chk','ic')+'<span>Approve</span></div>'+CURO.replace('class="cur"','class="cur" style="left:56%;top:60%"'),'Small outlined Approve button with tick, outlined cursor below it'),
 16:('<div class="ghostn">10 min</div><div class="num">10 min<em>20X faster</em></div><div class="chart"><div class="bk"><i>12 hrs</i></div><div class="bb"><i>10 min</i></div></div>','Numeral slid left, two bars: dark 12 hrs, blue 10 min with bloom'),
 17:('<div class="frag f1">'+LAYERS[3][0]+'</div><div class="frag f2">'+LAYERS[5][0]+'</div><div class="frag f3">Working...</div><div class="frag f4">'+LAYERS[0][0]+'</div><div class="tag3"><span>Built by experts.</span><span>Ready for you to run.</span></div>','Tagline centred, near-black fragments of the earlier screens drift behind'),
 18:('<div class="arcs"></div><div class="lk"><span class="lg">{LOGO}</span><div class="wm2">prompted<span>.sh</span></div></div>','Symbol over the wordmark, faint arcs behind'),
}

import base64, io, json, html
from PIL import Image
esc=html.escape
OUT='storyboard.html'
rows=json.load(open('rows.json'))
DUR=25.0
# (n, act, t0, t1, name, role, cutin, cutout, camera, enters, motion)
S=[
(1,'a',0.0,3.2,'Prompted is officially live','Hook','Fade up from black','Words blur out as the frame floods with blue','Locked off, very slow 2.5% push-in through the whole film.',
 [('0.10','The Prompted symbol drops in from above with a soft overshoot on a near-black frame with a blue glow rising from the bottom edge.'),('0.70','Three soft rings pulse outward from the symbol, one after another, like a signal going out.'),('0.55','"Prompted is" then "officially live" appear word by word, grey to white, with "live" in soft blue.'),('1.60','A blue "LIVE" pill pops in under the line with a glow and a blinking white dot.'),('2.90','Everything blurs out as the frame turns Prompted blue.')],
 [('Symbol drop','0.7 s','o'),('Signal rings','1.2 s each','o'),('Word reveal','0.28 s apart','o'),('Pill pop','0.4 s','o'),('Blur out','0.5 s','i')]),
(2,'b',3.2,7.0,'The #1 platform for expert AI setups','Product: the platform','Blue floods the frame','Carousel fades, caption swaps','Locked off',
 [('3.40','"The #1 platform" then "for expert AI setups" appear word by word, the second line in soft blue.'),('4.00','Each card carries its own creator pill directly above it (a round profile and the name Creator A, B or C), so the pill and the card slide, scale, dim and light up as one unit.'),('3.90','Below them a carousel of five dark dashboard cards slides in from the right: Fitness dashboard, Lead generation workflow, Video editing workflow, Personal brand workflow, Investing workflow. Each shows a small live preview (a progress ring with bars, a funnel, a timeline, a post with stats, a rising chart) and a line "by Creator A", "by Creator B" or "by Creator C".'),('5.00','The centre card, Video editing workflow, gets a glowing blue outline and grows slightly. A blue verified tick pops on each creator pill, starting from the centre card.'),('5.30','The carousel keeps drifting left until everything fades.')],
 [('Word reveal','0.2 s apart','o'),('Creator pills move with their cards','together','o'),('Carousel slide-in','1.4 s','o'),('Focus on centre card','0.5 s','o'),('Tick pops','0.15 s apart','o'),('Slow drift','1.7 s','l')]),
(3,'b',7.0,12.0,'Every file, skill, and walkthrough packaged and ready to run','Product: what is inside','Caption swap','Panel fades, caption swaps','Locked off',
 [('7.30','The line appears word by word over three lines, "packaged and ready to run" in soft blue.'),('7.60','One dark panel with a glowing blue outline rises: "YouTube Video Editing Workflow, package, ready to run", with a "Packing" status and a progress bar.'),('7.90','Three sections slide in one after another and their items tick in blue: Setup files (setup.md, prompts.md, config.json); Skills (the nine commands /yt-ideas to /yt-brand-kit); Video walkthrough (a video thumbnail, 06:40, and four chapters: Install, Add take, Run, Open). The progress bar fills as each item ticks.'),('10.30','The status turns to "Packaged" with a white pill.'),('10.40','A bar rises at the bottom: a blue tick "Packaged" on the left and a glowing blue "Run" button on the right that pulses, then presses.')],
 [('Word reveal','0.16 s apart','o'),('Panel rise','0.6 s','o'),('Sections slide in','0.4 s each','o'),('Item ticks','0.09 s apart','o'),('Progress fill','continuous','l'),('Run button glow','pulse','l')]),
(4,'b',12.0,15.2,'Save hours every single week','Benefit: time','Caption swap','Panel fades, caption swaps','Locked off',
 [('12.20','"Save hours" then "every single week" appear word by word, "hours" in soft blue.'),('12.60','A dark panel appears titled "One video a week" with two rows of twelve small blocks, each block one hour: "Usual way, 12 h" and "With Prompted, 3 h".'),('12.75','The usual-way blocks fill grey, one after another, ticking up to 12.'),('13.40','Only three blocks of the Prompted row fill with bright blue, from left to right. The other nine then turn into pale outlined blocks from left to right: the hours you get back.'),('13.80','A large number counts up under the rows, 1 to 9, beside "hours back, every single week".')],
 [('Word reveal','0.2 s apart','o'),('Grey blocks fill','0.05 s apart','l'),('Blue blocks fill','0.04 s apart','l'),('Blocks turn to freed hours','0.1 s apart','o'),('Counter','0.1 s per hour','l')]),
(5,'b',15.2,18.4,'Plug in what already works','Benefit: ready-made','Caption swap','Cards fade, caption swaps','Locked off',
 [('15.50','"Plug in" then "what already works" appear word by word, "already works" in soft blue.'),('15.80','Two cards appear. The top one has a glowing blue outline: "A setup that works" with two rows, setup files and tested prompts, which tick in blue. The bottom one has a dashed outline: "Your project", empty.'),('16.30','A thin cable draws down from the top card and a white plug slides down toward the bottom card.'),('17.10','The plug snaps in with a ring pulse. The bottom card gets a blue outline, its rows fill and tick, and a "Working" status appears.')],
 [('Word reveal','0.2 s apart','o'),('Cards rise','0.5 s','o'),('Cable draws','0.6 s','o'),('Plug slides','0.7 s','io'),('Snap ring','0.9 s','o'),('Rows tick','0.3 s apart','o')]),
(6,'b',18.4,22.6,'Ship faster. Work smarter.','Payoff','Caption swap','Panel fades, closing scene follows','Locked off',
 [('18.55','"Ship faster." appears alone, large and centred.'),('18.65','A dark race card with two tracks: "Usual way" fills slowly in grey. "With Prompted" shoots across in blue with a glow, and a blue "Shipped" pill pops in.'),('19.55','"Work smarter." replaces it.'),('19.70','A dark panel with a glowing outline, "Your Tuesday", shows a day from 09:00 to 14:00, each hour filled with a repeat job in grey: Hunt for video ideas, Write the titles, Cut the footage, Place the b-roll, Write the description, Debug the setup.'),('20.05','One hour after another, a line crosses the repeat job out, a "Handled" pill flashes, and the slot turns blue with the work only you can do: Film your next video, Talk to your audience, Plan next week, Try a new format, Take a proper lunch, Grow your channel.'),('20.75','A line appears under the panel: "Repeat work handled. Your hours, back." The panel holds for one more second so it can be read.')],
 [('Word reveal','0.2 s apart','o'),('Grey and blue tracks','0.4 s','o'),('Pill pop','0.25 s','o'),('Cross-out line','0.2 s each, 0.13 s apart','o'),('Grey to blue swap','0.28 s','io'),('Handled pill','0.3 s','o')]),
(7,'c',22.6,26.0,'prompted.sh','Close','Frame darkens','Fades to black','Locked off',
 [('22.90','The Prompted symbol drops in with a soft overshoot and a blue glow, on near-black.'),('23.60','"prompted.sh" appears under it, centred. The symbol and the line sit as one group in the exact centre of the frame.'),('25.40','The frame fades to black and the film ends on black.')],
 [('Symbol drop','0.7 s','o'),('Word reveal','0.3 s','o'),('Fade to black','0.6 s','io')]),
]
ACTS={'a':'Hook','b':'Product and action','c':'Close'}
CURVES={'o':('Ease-out',(.16,1,.3,1)),'i':('Ease-in',(.7,0,.84,0)),'io':('Ease-in-out',(.65,0,.35,1)),'l':('Linear / steady',(0,0,1,1))}
def cv(k,size=22):
    x1,y1,x2,y2=CURVES[k][1]; p=lambda x,y:(3+34*x,37-34*y); a=p(x1,y1);b=p(x2,y2)
    return f'<svg class="cv" viewBox="0 0 40 40" width="{size}" height="{size}"><path d="M3,37 C{a[0]:.1f},{a[1]:.1f} {b[0]:.1f},{b[1]:.1f} 37,3" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>'
CN={k:v[0] for k,v in CURVES.items()}
def frame(path):
    im=Image.open(path).convert('RGB'); w=330; im=im.resize((w,int(w*1920/1080)),Image.LANCZOS)
    b=io.BytesIO(); im.save(b,'JPEG',quality=74,optimize=True); return 'data:image/jpeg;base64,'+base64.b64encode(b.getvalue()).decode()
blocks=''.join(f'<a class="blk act-{s[1]}" style="flex:{s[3]-s[2]:.2f}" href="#s{s[0]}" title="{s[0]}. {esc(s[4])}"><span>{s[0]}</span></a>' for s in S)
ticks=''.join(f'<span style="left:{t/DUR*100:.2f}%">{t}s</span>' for t in range(0,26,5))
legend=''.join(f'<li><i class="sw act-{k}"></i>{v}</li>' for k,v in ACTS.items())
usage={}
for s in S:
    for _,_,c in s[10]: usage.setdefault(c,set()).add(s[0])
ed={'o':'Fast start, long soft landing. Resolves, pop-ins, panel growth, the symbol drop.','i':'Slow start, accelerates, no landing. Blur-outs and the button press.','io':'Soft start and soft end. Cross-fades, the progress fill, the ground changes.','l':'Constant speed. The video progress bar and the light beams drifting.'}
ec={'o':'cubic-bezier(.16, 1, .3, 1)','i':'cubic-bezier(.7, 0, .84, 0)','io':'cubic-bezier(.65, 0, .35, 1)','l':'linear'}
eleg=''.join(f'<li><div class="big">{cv(k,52)}</div><h4>{CN[k]}</h4><code>{ec[k]}</code><p>{ed[k]}</p><small>Scenes {", ".join(str(n) for n in sorted(usage.get(k,[])))}</small></li>' for k in ['o','i','io','l'])
rowshtml=[]
for s,ts in zip(S,rows):
    n,a,t0,t1,name,role,cin,cout,cam,en,mo=s
    fr=''.join(f'<figure><img src="{frame(f"cap/r{n}_{t:.2f}.jpg")}" alt="Scene {n} at {t:.2f} s"><figcaption>{t:.2f}s</figcaption></figure>' for t in ts)
    ens=''.join(f'<li><time>{esc(t)}</time><span>{esc(x)}</span></li>' for t,x in en)
    mos=''.join(f'<li><span class="chip">{cv(c)}<b>{esc(CN[c])}</b></span><span class="what">{esc(w)}</span><span class="d">{esc(d)}</span></li>' for w,d,c in mo)
    rowshtml.append(f'''<section class="scene act-{a}" id="s{n}"><header><div class="tc"><span class="n">{n}</span><span class="t">{t0:.1f} to {t1:.1f} s</span><span class="len">{t1-t0:.1f} s long</span></div><div class="ttl"><h3>{esc(name)}</h3><p><span class="tag">{esc(role)}</span></p></div></header>
<div class="strip">{fr}</div>
<div class="cols"><div><h4>Enters, in order</h4><ol class="enters">{ens}</ol></div><div><h4>How it moves</h4><ul class="motion">{mos}</ul><dl class="meta"><dt>Camera</dt><dd>{esc(cam)}</dd><dt>Comes in by</dt><dd>{esc(cin)}</dd><dt>Leaves by</dt><dd>{esc(cout)}</dd></dl></div></div></section>''')
SCRIPT=['Prompted is officially live', 'The #1 platform for expert AI setups', 'Every file, skill, and walkthrough packaged and ready to run', 'Save hours every single week', 'Plug in what already works', 'Ship faster. Work smarter.', 'prompted.sh']
scr=''.join(f'<li><a href="#s{i+1}"><span>{i+1}</span>{esc(t)}</a></li>' for i,t in enumerate(SCRIPT))
CSS=open('sb.css').read()
page=f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Prompted Live Reel Storyboard</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap">
<style>{CSS}</style></head><body>
<div class="wrap">
<h1>Prompted is live: storyboard, frame by frame</h1>
<p class="lede">"Prompted is officially live." A new 26 s Reel in the same style as the launch film (full-frame Prompted blue, Inter Medium, captions that reveal word by word from grey to white with soft-blue key words, dark glass product vignettes) but with all-new motion graphics: a signal pulse, creators and their dashboards, a package manifest that packs itself and gets a Run button, a 12-hour to 3-hour block counter, a plug that snaps a working setup into your project, a race, and a day schedule where repeat jobs get crossed off and become creative work. Four frames per scene, taken from the animated film itself.</p>
<dl class="facts"><div><dt>Length</dt><dd>26.0 s</dd></div><div><dt>Canvas</dt><dd>1080 x 1920 (Reel)</dd></div><div><dt>Frame rate</dt><dd>30 fps</dd></div><div><dt>Scenes</dt><dd>7 in 3 acts</dd></div><div><dt>Palette</dt><dd>Ink, #3D5AFE blue, White. Type: Inter Medium</dd></div></dl>
<p class="note">Reel only for now. The horizontal version and the sound are built after you approve this storyboard. No workflow is named on screen: the library tiles are generic. I viewed about a dozen frames of the X video (the first 12 seconds) and could not load the rest. Its type, caption reveal and blue field are matched. The panels and vignettes come from your Drive folders.</p>
<h2>The script</h2>
<ol class="script">{scr}</ol>
<h2>Structure at a glance</h2>
<div class="tl"><div class="blocks">{blocks}</div><div class="axis">{ticks}</div></div>
<ul class="legend">{legend}</ul>
<h2>Easing curves used</h2>
<ul class="grid ease">{eleg}</ul>
<h2>Scene by scene</h2>
{''.join(rowshtml)}
<h2>Open points to decide</h2>
<ul class="open">
<li><b>"The #1 platform":</b> I cannot back this with a source yet. Is there a ranking or fact behind it? If not, I would soften it to "A platform for expert AI setups" or "The home of expert AI setups".</li>
<li><b>Dashboards on screen:</b> the creators scene names Fitness dashboard, Lead generation workflow, Video editing workflow, Personal brand workflow and Investing workflow, as you listed. Only the video editing workflow was live until now, so please confirm all five are live on launch day.</li>
<li><b>Creators:</b> shown as Creator A, B and C with generic round profiles. Tell me if you want real names or photos.</li>
<li><b>12 hours to 3 hours:</b> shown as the approved claim for one video, 9 hours back. It is tied to the YouTube editing workflow.</li>
<li><b>Sound:</b> not built yet. After approval: the same family as the launch film with a signal pulse for "live", ticks for each item that packs, a Run chime, a counter tick for the hours, a snap for the plug and a clean hit at the logo.</li>
<li><b>Horizontal version:</b> not built. Tell me when you want it.</li>
</ul>
</div></body></html>'''
open(OUT,'w').write(page); print(len(page)//1024,'KB')

import base64, io, json, html
from PIL import Image
esc=html.escape
OUT='storyboard.html'
rows=json.load(open('rows.json'))
DUR=25.0
# (n, act, t0, t1, name, role, cutin, cutout, camera, enters, motion)
S=[
(1,'a',0.0,3.0,'Today we launch Prompted.','Hook','Fade up from black','Words blur out as the frame floods with blue','Locked off, very slow 2.5% push-in through the whole film.',
 [('0.10','The frame is near-black with a blue glow rising from the bottom edge.'),('0.35','"Today", "we", "launch" appear one word at a time, each fading from grey to white.'),('1.15','"Prompted." appears last and lights up in soft blue with a glow.'),('2.55','The words blur out as the whole frame turns Prompted blue.')],
 [('Word-by-word reveal','0.3 s apart, grey to white','o'),('Glow rises','1.5 s','o'),('Blur out','0.45 s','i'),('Slow push-in','25 s','l')]),
(2,'b',3.0,7.2,'Installable setups, built by experts.','Product: what you get','Blue floods the frame','Everything fades, caption swaps','Locked off',
 [('3.30','"Installable setups," then "built by experts." appear word by word, the second line in soft blue.'),('4.20','A hub appears: the Prompted symbol in the middle with small light points orbiting it, and four dark cards around it joined by thin blue lines.'),('4.90','Card 01, "Setup files", lists setup.md, prompts.md and config.json. Card 02, "Install", is a terminal. Card 03, "Tested prompts", is a short chat. Card 04, "Walkthrough", is a video player.'),('5.40','The three files tick one by one. The terminal types: /yt-setup, brand style set, /yt-check, computer ready, 9 agents installed. The video progress bar moves.'),('5.40','A bar at the bottom fills while it reads "Installing".'),('6.85','The bar reads "Ready to run" with a glowing blue dot.')],
 [('Word reveal','0.2 s apart','o'),('Cards pop in','0.15 s apart','o'),('Lines draw to the hub','0.6 s','o'),('Orbit','continuous','l'),('Terminal types','1.6 s','l'),('File ticks','0.3 s apart','o'),('Progress fill','1.4 s','io')]),
(3,'b',7.2,11.0,'A library of ready-made workflows','Product: the library','Hub fades, panel rises','Panel dissolves into the outcome list','Locked off',
 [('7.40','"A library of" then "ready-made workflows" appear word by word.'),('7.80','One dark panel with a blue glowing outline rises: "Our workflow, 9 agents", titled YouTube Video Editing Workflow with a "Live" chip.'),('8.20','A 3 by 3 grid fills in, one tile at a time, one for each agent: Ideas, Titles, Script, Cut, B-roll, Tags, Setup, Check, Brand, each with an icon tile and its command.'),('9.30','A highlight steps across the tiles one after another.'),('9.50','Four chips sit under the grid: Setup files, Tested prompts, Install commands, Video walkthrough.')],
 [('Word reveal','0.16 s apart','o'),('Panel rise','0.6 s','o'),('Tiles stagger in','0.11 s apart','o'),('Tile highlight','0.12 s each','o')]),
(4,'b',11.0,14.2,'Pick your outcome','Action: choose','Caption swap, list rises','List turns into the Raw Cut view','Locked off',
 [('11.15','"Pick your" then "outcome" appear word by word.'),('11.10','A list of six outcomes appears, each with an icon tile, a short description and its command: Idea Scout, Title & Thumbnail, Script, Raw Cut, Motion Graphics, Description & Tags.'),('11.40','A cursor arrives, lights the second row, then moves down to Raw Cut and clicks. A ring ripples from the click.'),('13.30','The list turns into the Raw Cut view: "Agent 4 of 9", a progress strip with four segments lit, "Your long take" as a track of blue kept blocks and hatched removed blocks (false start, retake, breath, off camera, silence), then "The edit" as one tight blue track, and "Opens in your editor".')],
 [('Word reveal','0.2 s apart','o'),('Rows stagger in','0.07 s apart','o'),('Cursor glide','0.65 s','io'),('Click and ring','0.55 s','o'),('Panel cross-fade','0.6 s','io'),('Edit track grows','0.4 s each','o')]),
(5,'b',14.2,17.6,'Follow the guide','Action: follow','Caption swap','The window dissolves into the result','Locked off',
 [('14.35','"Follow the" then "guide" appear word by word.'),('14.50','A light app window blurs in and sharpens: a Raw Cut walkthrough video with chapter marks, a time readout and four chapters.'),('15.20','The video plays. The chapter list highlights the current chapter and ticks each in blue: Run /yt-setup, Add your raw take, Run /yt-rawcut, Open the edit in your editor.')],
 [('Word reveal','0.2 s apart','o'),('Window blur to sharp','1.1 s','o'),('Ticks pop','0.6 s apart','o'),('Video progress','2.4 s','l')]),
(6,'b',17.6,21.2,'And ship pro-level work.','Payoff','Panel dissolves into the video frame','Everything fades as the frame darkens','Locked off',
 [('17.75','"And ship" then "pro-level work." appear word by word.'),('18.00','One video frame appears: the raw take, flat and grey, tagged RAW TAKE.'),('18.50','A white divider with a handle sweeps across it. Behind it the same frame turns into the final edit: deep blue grade, glowing subject, a lower-third name pill, a B-roll inset and a caption with one word highlighted. Tagged FINAL EDIT.'),('18.20','Six pills sit beneath it, Title, Thumbnail, Script, Rough cut, B-roll, Description, and tick in blue one after another.'),('19.40','A white "Publish" bar rises under them.'),('20.10','It presses and turns blue: "Published" with a tick.')],
 [('Word reveal','0.2 s apart','o'),('Frame rise','0.6 s','o'),('Before and after sweep','1.1 s','io'),('Pills tick','0.1 s apart','o'),('Publish press','0.2 s','i'),('Fade out','0.5 s','i')]),
(7,'c',21.2,25.0,'Try Prompted today.','Call to action and close','Frame darkens','Everything fades to black','Locked off',
 [('21.70','The Prompted symbol drops in with a soft overshoot and a blue glow, centred in the frame.'),('22.10','"Try Prompted today." appears word by word on one line, grey to white, directly under the symbol. Symbol and line sit as one group in the exact centre of the frame.'),('24.40','The frame fades to black and the film ends on black.')],
 [('Symbol drop','0.7 s','o'),('Word reveal','0.35 s apart','o'),('Fade to black','0.6 s','io')]),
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
SCRIPT=['Today we launch Prompted.','Installable setups, built by experts.','A library of ready-made workflows','Pick your outcome','Follow the guide','And ship pro-level work.','Try Prompted today.']
scr=''.join(f'<li><a href="#s{i+1}"><span>{i+1}</span>{esc(t)}</a></li>' for i,t in enumerate(SCRIPT))
CSS=open('sb.css').read()
page=f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Prompted Launch Storyboard</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap">
<style>{CSS}</style></head><body>
<div class="wrap">
<h1>Prompted launch film: storyboard, frame by frame</h1>
<p class="lede">"Today we launch Prompted." A 25 s Reel on a full-frame Prompted-blue field. Version 5. The elements now come from your two reference folders (the Prompted post images and the GIFs): a symbol hub with four cards around it, the nine-agent grid, the outcome list, the Raw Cut long take with its removed bits shown, a chaptered video guide, and a before and after of the same video frame (raw take to final edit) ending in a Publish click. The type and the word-by-word caption reveal follow the X video. Four frames per scene, taken from the animated film itself.</p>
<dl class="facts"><div><dt>Length</dt><dd>25.0 s</dd></div><div><dt>Canvas</dt><dd>1080 x 1920 (Reel)</dd></div><div><dt>Frame rate</dt><dd>30 fps</dd></div><div><dt>Scenes</dt><dd>7 in 3 acts</dd></div><div><dt>Palette</dt><dd>Ink, #3D5AFE blue, White. Type: Inter Medium</dd></div></dl>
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
<li><b>Script wording:</b> I fixed "guid" to "guide" and capitalised "And ship pro-level work." Tell me if you want it in lower case.</li>
<li><b>"Built by experts":</b> the scene says every installable setup is built by experts. Is that right for every workflow in the library?</li>
<li><b>Reference:</b> I matched the first 12 s of the X video closely. If the second half has moments you want echoed, tell me the time and I will look at it.</li>
<li><b>Reading time:</b> the longer lines get 3 to 4 s each. It works with large type, and the film can grow to about 28 s if you want longer holds.</li>
<li><b>Sound:</b> not built yet. After approval: a soft modern score, tactile UI ticks for the file rows and the tick pops, a low sub for the Ink and Paper changes, and a clean sparkle at the symbol.</li>
<li><b>Horizontal version:</b> not built. Tell me when you want it.</li>
</ul>
</div></body></html>'''
open(OUT,'w').write(page); print(len(page)//1024,'KB')

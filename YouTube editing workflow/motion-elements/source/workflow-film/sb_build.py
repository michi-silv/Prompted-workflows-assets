import base64, io, json, html, glob
from remap2 import M, TOTAL
from PIL import Image
esc=html.escape
OUT='storyboard.html'
rows=json.load(open('rows.json'))
DUR=TOTAL
ACTS={'A':('Hook and problem','a'),'B':('Promise and product','b'),'C':('Ask and action','c'),'D':('Agents at work','d'),'E':('Payoff and close','e')}
# (n, act, t0, t1, name, slot, cutin, cutout, cam, enters, motion)  motion: (what,dur,curve)
S=[
(1,'A',0.0,2.6,'Cold open: the question','Hook','Fade up from black','Text blurs up and out','Locked off',
 [('0.20','"Spending hours editing your videos?" types on, about 20 characters per second, white.'),('1.50','The word "hours" turns lime and a wavy lime underline draws under it, as if marking the problem.'),('2.70','Text blurs and rises out.')],
 [('Typewriter','1.7 s','l'),('Lime colour shift on "hours"','0.3 s','o'),('Underline draws left to right','0.5 s','o'),('Blur out','0.5 s','i')]),
(2,'A',2.6,3.4,'The beat','Silence before the answer','Continuous','Hard cut to black beat','Locked off',
 [('2.70','The question is already blurring out.'),('3.20','Pure black and ghost fade. Music drops to its quietest. This is the pause that lets "Not anymore." land.')],
 [('Blur and drift out','0.5 s','i'),('Hold on black','0.2 s','s')]),
(3,'A',3.4,4.8,'The answer: "Not anymore."','Resolution of the problem','Hard cut','Blur out to the next scene','Locked off',
 [('3.40','One glossy 3D clock pops in above the centre of the screen: a metallic bezel, a dark glass face with a highlight, silver hands and a thin lime second hand. It starts tilted in 3D.'),('3.58','The clock runs: the second hand ticks in jumps (tick, tick, tick) while the minute and hour hands speed up and spin faster and faster. Time is being lost.'),('3.65','"Not anymore." blurs in at the exact centre of the screen and stays there.'),('4.20','The hands stop and shrink into the centre. The bezel lights up lime and a black checkmark draws across the lime face, while a ring pulses out. Time lost becomes time saved.'),('4.60','Everything blurs out.')],
 [('Clock pop-in with 3D tilt','0.2 s','o'),('Second hand ticks','0.065 s per step','s'),('Hands accelerate','0.65 s','i'),('Hands collapse','0.2 s','i'),('Checkmark draws','0.3 s','o'),('Ring pulse and tilt flattens','0.4 s','o')]),
(4,'B',4.8,6.0,'Meet Prompted','Brand reveal','Hard cut, soft lime light fading up in the corner','Blur out','Locked off',
 [('4.80','The Prompted symbol (blue) spins in from -120 degrees, scaling from a point to full size.'),('4.95','"Meet Prompted" wipes in from behind the symbol, left to right, white to pale-grey gradient.'),('4.80','A soft lime light fades up in the top-right corner.'),('5.85','Everything blurs out.')],
 [('Symbol spin-pop','0.25 s','o'),('Text wipe','0.35 s','o'),('Corner light fade-up','0.5 s','o')]),
(5,'B',6.0,9.0,'The promise','Value statement','Hard cut','Blur out into the agent stack','Locked off',
 [('6.10','"Get the setup behind the result of the most productive creators" types on over three lines.'),('7.60','"the most productive creators" gets a solid lime highlighter bar behind it, and the words turn bold black on the lime, so they clearly stand out from the grey-white sentence.'),('6.30','Very faint real frames (the thumbnail, the raw-cut frame, two motion graphics) fade in behind at about 9% opacity and drift.'),('8.85','Text blurs out. It holds about 3 s in total, because it has 11 words.')],
 [('Typewriter','1.6 s','l'),('Backdrop drift','2.7 s','l'),('Highlighter bar fills in','0.35 s','o'),('Blur out','0.15 s','i')]),
(6,'B',9.0,11.2,'Agent stack that accelerates','Show the six agents','Hard cut, lime glow rises','Stack whips off the top','Cards sit in a gentle tilt. Top and bottom cards fade and blur like depth of field.',
 [('9.00','Lime glow fades up at the bottom edge. A glowing arrow cursor appears and rides the right edge of the newest card.'),('9.10','Card 1, Idea agent, pops from a point. It holds a row of five glossy 3D glass bulbs with metal bases, switched off.'),('9.38','The bulbs light up one after another, left to right: white-hot filament, blue glass glow, a soft halo behind each.'),('9.50','Card 2, Title agent, with your real thumbnail. Previous cards shift up one pitch.'),('9.90','Card 3, Script agent, laid out like a real script card: bold headline lines, a muted sub-line, then rows of pill-shaped text. Skeleton only, so no story text on screen.'),('10.25','Card 4, Editing agent, with the real raw-cut frame and 12:04 timecode. Cadence now speeds up.'),('10.50','Card 5, Motion agent, with the four real motion-graphic frames.'),('10.70','Card 6, Final touches agent, with the thumbnail and Description, Chapters, Tags.'),('11.08','Stack whips off the top.')],
 [('Scroll speed rises from zero to maximum','2.1 s','i'),('Card pop-in','0.15 s','o'),('Cards shift up one pitch','0.25 s','o'),('Cursor rides newest card','1.7 s','io')]),
(7,'B',11.2,12.4,'Cards become the pipeline screen','Product reveal','Continuous (match cut)','Hard cut to macro','Tilted screen flattens and scales to fill the frame',
 [('11.20','The six agent cards rise from the bottom as one small tilted screen, lime glow beneath.'),('11.25','It flattens and scales to full frame.'),('11.40','The cards fill in left to right, about 0.07 s apart.'),('12.10','Dashed lime wires draw between the cards, showing the hand-off from agent to agent.')],
 [('Screen flattens','1.0 s','o'),('Cards fill in','0.5 s','s'),('Wires fade in','0.3 s','l')]),
(8,'B',12.4,13.2,'Macro: scroll to the Editing agent','Choose the workflow step','Hard cut to about 3x zoom, one blurred frame then sharp','Hard cut','Macro, locked, with a 4% slow push-in',
 [('12.40','Cut in. First frame blurred, next sharp.'),('12.40','The six agent names are centred in the middle of the screen. A fixed selection bar sits at the centre, and "Idea" is under it.'),('12.50','Scroll-down effect: the list slides up one step, so "Title" lands under the bar. Items further from the centre fade and soften.'),('12.60','Next step: "Script" lands under the bar.'),('12.70','Last step: "Editing" lands under the bar, white and bright, and the scroll stops. Hold.')],
 [('List scrolls one step','0.12 s each','o'),('Blur to sharp on cut-in','0.05 s','o'),('Push-in','0.8 s','l'),('Fade by distance from the bar','continuous','l')]),
(9,'C',13.2,14.2,'Command-line typing','The ask begins','Black beat','Hard cut to the message bar','Locked off',
 [('13.25','A lime ">" prompt and a monospaced line, like a command line, slide in from the left.'),('13.40','"Edit my raw cut" types on in a typewriter font, with a solid lime block cursor.'),('13.40','A thin lime line draws under it, left to right.'),('14.10','Hold.')],
 [('Slide and blur-in','0.3 s','o'),('Typing','0.6 s','l'),('Underline draw','0.75 s','o'),('Cursor blink','0.38 s per blink','s')]),
(10,'C',14.2,15.5,'Message bar','The ask continues','Hard cut','Camera swings to the Run button','Slow push-in, 1.0x to 1.06x',
 [('14.20','A wide pill-shaped message bar slides up: a microphone icon on the left, a lime square Run button on the right. A small lime "YouTube editing" tag floats above it.'),('14.25','"Edit my raw cut and make it ready to publish." types on in a single line.'),('15.05','The Run button lights up with a lime glow and pulses once.')],
 [('Bar slide-up','0.2 s','o'),('Typing','0.8 s','l'),('Run glow pulse','0.2 s','o'),('Slow push-in','1.3 s','l')]),
(11,'C',15.5,16.2,'Tap on Run','The action','Continuous camera move','Hard cut one frame after the press','Swing right and down, zoom about 2x',
 [('15.50','Camera swings onto a big lime Run button (a rounded square with a left-pointing arrow).'),('15.60','A white tap dot (not a mouse arrow) arrives from below.'),('16.05','Tap: the button squeezes and two lime rings ripple outward from it.')],
 [('Camera swing and zoom','0.3 s','io'),('Tap dot arrival','0.2 s','o'),('Press','0.05 s','i'),('Ripple rings','0.35 s','o')]),
(12,'C',16.2,16.7,'Relay of six agents','Wait state','Hard cut','Row floats up and blurs','Locked off',
 [('16.20','Six round badges sit in a row, each in its own colour (orange, orange, yellow, green, sky blue, violet), dim and joined by a thin line. They carry the agent icons: bulb, tag, script, scissors, wand, tick.'),('16.25','They light up one after another, left to right, each with a coloured glow, while a lime progress line fills along the row.'),('16.60','The row blurs and floats up.')],
 [('Badge pop and glow','0.07 s apart','o'),('Progress line fills','0.4 s','l'),('Smear out','0.1 s','i')]),
(13,'D',16.7,18.8,'Result inside an AI chat','Agent does the work','Hard cut','Hard cut','Chat column scrolls up as results arrive, like a real chat app',
 [('16.70','A real AI-chat screen: a slim top bar with the Prompted symbol and name, a centred conversation column, and a message composer pinned at the bottom ("Reply to Prompted...", a lime send button).'),('16.75','Your message appears as a right-aligned chat bubble, with the "YouTube editing" workflow tag inside it.'),('17.00','The Prompted assistant answers on the left with its blue symbol as the avatar. Three typing dots pulse, then "Worked for a moment >" appears.'),('17.15','"Video edited." and then "Ready to publish." type out line by line.'),('17.40','The three results arrive one below the other inside the assistant reply: Editing agent (the real raw-cut frame, 12:04), Motion agent (the four real motion frames), Final touches agent (thumbnail, Description, Chapters, Tags).'),('17.80','As each card arrives, the conversation scrolls up smoothly, like a real chat, so the newest result stays in view above the composer.')],
 [('Bubble slide-up','0.25 s','o'),('Typing dots then streamed text','0.9 s','l'),('Card slide-up','0.25 s each','o'),('Chat auto-scroll','0.35 s each','o')]),
(14,'E',18.8,19.6,'Slide to publish','The human decision','Hard cut to black','Slider collapses to a dot','Locked off. Single centred element.',
 [('18.80','A wide pill-shaped slider blurs in at the centre of the screen: the label "Slide to publish" and a round handle on the left.'),('18.85','A white tap dot arrives from the lower right and lands on the handle.'),('19.05','The handle is dragged to the right. A lime fill follows it across the track.'),('19.40','The handle reaches the end and turns into a tick, and the label changes to "Published".')],
 [('Slider blur-in','0.1 s','o'),('Tap dot arrival','0.23 s','o'),('Drag across the track','0.32 s','io'),('Tick swap','instant','s')]),
(15,'E',19.6,22.2,'The comparison','Proof','Match cut: slider collapses to a dot, dot opens into a card','Blur out','Locked off',
 [('19.60','The finished slider collapses to a small lime dot and pops.'),('19.82','A dark grey card opens at the centre: "1 video edited per week".'),('20.25','It slides left. A solid lime card grows in on the right: "5 videos edited in 1 day" in black type.'),('20.40','A big "VS" badge (lime ring, black centre) pops in between the two cards, so the comparison is unmistakable.'),('20.50','The number counts up to "5". Five real thumbnails drop one by one into a stack inside the lime card.'),('22.10','Everything blurs out.')],
 [('Slider to dot','0.15 s','i'),('Card slide','0.35 s','o'),('Lime card grow','0.35 s','o'),('VS badge pop','0.3 s','o'),('Counter 0 to 5','0.3 s','l'),('Thumbnail stack drop','0.2 s each','o')]),
(16,'E',22.2,23.4,'The tagline','Sign-off line','Slide-in from the cards','Both sides blur out into the logo','Locked off',
 [('22.20','"You film." slides in from the left, large and white.'),('22.35','A thin lime vertical line draws from top to bottom in the middle.'),('22.60','"Our workflows do the rest." slides in from the right, in lime, on two lines.'),('22.50','Faint fragments of the earlier screens drift in the background.'),('23.30','Both sides blur out.')],
 [('Left slide-in','0.1 s','o'),('Line draw','0.3 s','o'),('Right slide-in','0.2 s','o'),('Backdrop drift','1.2 s','l'),('Blur out','0.1 s','i')]),
(17,'E',23.4,25.0,'Logo: the symbol alone','Sign-off','Hard cut','End. Music fades to silence by 27.0 s.','Locked off',
 [('23.40','Six small glowing dots, one in each agent colour (orange, orange, yellow, green, sky blue, violet), orbit the centre of the screen and spiral inward.'),('23.95','They merge into the middle and vanish. The Prompted symbol (the blue P square, nothing else) pops from a point, spinning slightly, with a small overshoot.'),('23.95','A lime ring pulses outward from the symbol.'),('24.20','A white light sweep glides across the symbol, left to right.'),('24.60','The symbol breathes very gently while the sound fades out. No wordmark, no address, no lines.')],
 [('Dots spiral in','0.55 s','i'),('Symbol pop with overshoot','0.26 s','o'),('Ring pulse','0.6 s','o'),('Light sweep','0.5 s','io'),('Gentle breathing hold','0.9 s','l')]),
]
from remap2 import M, TOTAL
def fm(x): return f'{M(float(x)):.2f}'
S=[(n,a,M(t0),M(t1),name,slot,cin,cout,cam,[(fm(t),x) for t,x in en],mo) for (n,a,t0,t1,name,slot,cin,cout,cam,en,mo) in S]
CUTS0=[(3.4,'"Not anymore."'),(4.8,'Meet Prompted'),(6.0,'Promise'),(9.0,'Stack'),(12.4,'Macro'),(13.2,'Typing'),(14.2,'Prompt'),(16.2,'Wait'),(16.7,'Agents'),(18.8,'Approve'),(23.4,'Logo')]
CUTS=[(M(t),l) for t,l in CUTS0]
CURVES={'o':('Ease-out',(.16,1,.3,1)),'i':('Ease-in',(.7,0,.84,0)),'io':('Ease-in-out',(.65,0,.35,1)),'ie':('Ease-in-out, expo',(.87,0,.13,1)),'l':('Linear / steady',(0,0,1,1))}
def curve_svg(k,size=22):
    if k=='s': return f'<svg class="cv" viewBox="0 0 40 40" width="{size}" height="{size}"><path d="M3,37 H14 V22 H26 V6 H37" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/></svg>'
    x1,y1,x2,y2=CURVES[k][1]; p=lambda x,y:(3+34*x,37-34*y); a=p(x1,y1);b=p(x2,y2)
    return f'<svg class="cv" viewBox="0 0 40 40" width="{size}" height="{size}"><path d="M3,37 C{a[0]:.1f},{a[1]:.1f} {b[0]:.1f},{b[1]:.1f} 37,3" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>'
CNAME={**{k:v[0] for k,v in CURVES.items()},'s':'Hard cut / step'}
def frame(path):
    im=Image.open(path).convert('RGB'); w=520; im=im.resize((w,int(w*946/1920)),Image.LANCZOS)
    b=io.BytesIO(); im.save(b,'JPEG',quality=78,optimize=True); return 'data:image/jpeg;base64,'+base64.b64encode(b.getvalue()).decode()
blocks=''.join(f'<a class="blk act-{ACTS[s[1]][1]}" style="flex:{s[3]-s[2]:.2f}" href="#s{s[0]}" title="{s[0]}. {esc(s[4])} ({s[2]:.1f} to {s[3]:.1f} s)"><span>{s[0]}</span></a>' for s in S)
cuts=''.join(f'<i class="cut" style="left:{t/DUR*100:.2f}%"></i>' for t,l in CUTS)
ticks=''.join(f'<span style="left:{t/DUR*100:.2f}%">{t}s</span>' for t in range(0,26,5))
legend=''.join(f'<li><i class="sw act-{c}"></i>{esc(n)}</li>' for k,(n,c) in ACTS.items())
usage={}
for s in S:
    for _,_,c in s[10]: usage.setdefault(c,set()).add(s[0])
ed={'o':'Fast start, long soft landing. Pop-ins, pull-backs, cursor arrivals, the screen flattening.','i':'Slow start, accelerates, no landing. The agent stack, collapses, press-downs, exits.','io':'Soft start and soft end. Camera swings, the spinning send arrow, cursor glides.','l':'Constant speed. Typing, slow drifts, backdrops.','s':'No in-between frames. Hard cuts, pill hops, dot cycles.'}
ec={'o':'cubic-bezier(.16, 1, .3, 1)','i':'cubic-bezier(.7, 0, .84, 0)','io':'cubic-bezier(.65, 0, .35, 1)','l':'linear','s':'step'}
eleg=''.join(f'<li><div class="big">{curve_svg(k,56)}</div><h4>{CNAME[k]}</h4><code>{ec[k]}</code><p>{ed[k]}</p><small>Scenes {", ".join(str(n) for n in sorted(usage.get(k,[])))}</small></li>' for k in ['o','i','io','l','s'])
rowshtml=[]
for s,ts in zip(S,rows):
    n,a,t0,t1,name,slot,cin,cout,cam,en,mo=s
    fr=''.join(f'<figure><img src="{frame(f"cap/r{n}_{t:.2f}.jpg")}" alt="Scene {n} at {t:.2f} s"><figcaption>{M(t):.2f}s</figcaption></figure>' for t in ts)
    ens=''.join(f'<li><time>{esc(t)}</time><span>{esc(x)}</span></li>' for t,x in en)
    mos=''.join(f'<li><span class="chip">{curve_svg(c)}<b>{esc(CNAME[c])}</b></span><span class="what">{esc(w)}</span><span class="d">{esc(d)}</span></li>' for w,d,c in mo)
    c=ACTS[a][1]
    rowshtml.append(f'''<section class="scene act-{c}" id="s{n}"><header><div class="tc"><span class="n">{n}</span><span class="t">{t0:.2f} to {t1:.2f} s</span><span class="len">{t1-t0:.2f} s long</span></div><div class="ttl"><h3>{esc(name)}</h3><p><span class="tag">{esc(ACTS[a][0])}</span><span class="slot">Slot: {esc(slot)}</span></p></div></header>
<div class="strip">{fr}</div>
<div class="cols"><div><h4>Enters, in order</h4><ol class="enters">{ens}</ol></div><div><h4>How it moves</h4><ul class="motion">{mos}</ul><dl class="meta"><dt>Camera</dt><dd>{esc(cam)}</dd><dt>Comes in by</dt><dd>{esc(cin)}</dd><dt>Leaves by</dt><dd>{esc(cout)}</dd></dl></div></div></section>''')
def im(k): return 'data:image/jpeg;base64,'+base64.b64encode(open(f'assets/{k}.jpg','rb').read()).decode()
assets=''.join(f'<figure><img src="{im(k)}" alt="{lab}"><figcaption>{lab}<br><small>{use}</small></figcaption></figure>' for k,lab,use in [('thumb','Title agent thumbnail','Scenes 5, 6, 7, 15'),('edit','Raw cut frame, 12:04','Scenes 6, 7, 13'),('timeline','Editing timeline','Scene 7'),('mo1','Motion frame 1','Scenes 5, 6, 7, 13'),('mo2','Motion frame 2','Scenes 6, 7, 13'),('mo3','Motion frame 3','Scenes 5, 6, 7, 13'),('mo4','Motion frame 4','Scenes 6, 7, 13'),('finalthumb','Final touches thumbnail','Scenes 6, 7, 13')])
CSS=open('sb.css').read()
page=f'''<title>Prompted Film Storyboard</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap">
<style>{CSS}</style>
<div class="wrap">
<h1>Prompted film: storyboard, frame by frame</h1>
<p class="lede">Option B, version 5: "Spending hours editing your videos? Not anymore." Four frames per scene, taken from the animated film itself, so you can see how each scene builds. Real elements from your images are used inside a new look: navy-black, lime and white. Comment on any frame to ask for a change.</p>
<dl class="facts"><div><dt>Length</dt><dd>27.0 s</dd></div><div><dt>Canvas</dt><dd>1920 x 946</dd></div><div><dt>Frame rate</dt><dd>30 fps</dd></div><div><dt>Scenes</dt><dd>17 in 5 acts</dd></div><div><dt>Palette</dt><dd>#07080F, #D4F04A, white</dd></div><div><dt>Sound</dt><dd>one music bed, fade at logo</dd></div></dl>
<p class="note">Structure borrowed from Reference 1: hook, burst, accelerating stack, flattening screen, macro, giant typing, prompt, send, wait, agents at work, approve, number, tagline, logo. Dashes in the top bar mark hard cuts.</p>
<h2>Structure at a glance</h2>
<div class="tl"><div class="blocks">{blocks}</div><div class="cuts">{cuts}</div><div class="axis">{ticks}</div></div>
<ul class="legend">{legend}</ul>
<h2>Elements taken from your images</h2>
<div class="assets">{assets}</div>
<p class="note">Kept as real footage: the five assets above. Everything else is original to this film: a navy-black and lime look (the first film was black and blue), agent badges in the dashboard colours, glossy 3D bulbs, a tap dot instead of a mouse arrow, a command-line typing scene, a pill message bar with a Run button, a slide-to-publish control, a six-agent relay, a VS comparison, a split tagline and a monospaced address as the sign-off. The Prompted symbol stays blue, as it is the brand mark.</p>
<h2>Easing curves used</h2>
<ul class="grid ease">{eleg}</ul>
<h2>Scene by scene</h2>
{''.join(rowshtml)}
<h2>Open points to decide</h2>
<ul class="open"><li><b>Scene 15, "5 videos edited in 1 day":</b> your dashboard shows about 3 hours per video, so five videos take about 15 hours in sequence. Is the claim accurate (for example, are the agents run in parallel)?</li><li><b>Length:</b> 27.0 s. Cutting the macro (scene 8) and the giant typing (scene 9) would bring it to about 22 s.</li><li><b>Script card:</b> same layout as your screenshot, but with skeleton bars where the text was, since you asked for no story on screen. I can put real words in it if you prefer.</li><li><b>Thumbnail text:</b> the thumbnail says "10,000€ Mese". It is real footage, so I left it. Tell me if you want it hidden.</li></ul>
</div>'''
open(OUT,'w').write(page); print(len(page)//1024,'KB')

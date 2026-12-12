# Dark, driving, cinematic score. Intense suspense + energy. No noise whooshes: tonal risers, thuds, plucks, ticks.
import numpy as np
from scipy.signal import fftconvolve, butter, sosfilt
from scipy.io import wavfile
import sys; sys.path.insert(0,'.')
from remap2 import M, TOTAL
SR=44100; N=int(SR*(TOTAL+0.2)); rng=np.random.default_rng(11)
L=np.zeros(N); R=np.zeros(N)
def add(sig,t0,g=1.0,pan=0.0): add_raw(sig,M(t0),g,pan)
def add_raw(sig,t0,g=1.0,pan=0.0):
    i=int(t0*SR)
    if i<0 or i>=N: return
    s=sig[:N-i]; L[i:i+len(s)]+=s*g*np.sqrt((1-pan)/2); R[i:i+len(s)]+=s*g*np.sqrt((1+pan)/2)
def hz(m): return 440*2**((m-69)/12)
def tt(d): return np.arange(int(d*SR))/SR
def lp(x,f,o=2): return sosfilt(butter(o,min(f,20000),'low',fs=SR,output='sos'),x)
def hp(x,f,o=2): return sosfilt(butter(o,f,'high',fs=SR,output='sos'),x)
def saw(f,t,h=8):
    s=np.zeros_like(t)
    for k in range(1,h+1): s+=np.sin(2*np.pi*f*k*t)/k
    return s
def sat(x,k=2.0): return np.tanh(x*k)/np.tanh(k)
# --- voices ---
def boom(vol=1.0,d=1.6):
    t=tt(d); f=30+70*np.exp(-t*14); ph=2*np.pi*np.cumsum(f)/SR
    return sat(np.sin(ph)*np.exp(-t*2.6)*1.3+0.25*np.sin(2*ph)*np.exp(-t*6),1.6)*vol
def kick(vol=1.0):
    t=tt(.5); f=46+110*np.exp(-t*30); ph=2*np.pi*np.cumsum(f)/SR
    return sat(np.sin(ph)*np.exp(-t*8)*1.2,1.8)*vol
def tom(m=43,vol=.8):
    t=tt(.7); f=hz(m)*(1+.6*np.exp(-t*25)); ph=2*np.pi*np.cumsum(f)/SR
    return (np.sin(ph)*np.exp(-t*6)+.2*np.sin(2*ph)*np.exp(-t*12))*vol
def stab(m,d=.9,vol=.5,cut=1800):
    t=tt(d); s=saw(hz(m),t)+saw(hz(m)*1.007,t)+saw(hz(m)*.993,t)
    e=np.minimum(t/.01,1)*np.exp(-t*4.5); return lp(s,cut)*e*vol/3
def pluck(m,vol=.3,d=.5):
    t=tt(d); f=hz(m); s=np.sin(2*np.pi*f*t)+.45*np.sin(4*np.pi*f*t)*np.exp(-t*10)+.2*np.sin(6*np.pi*f*t)*np.exp(-t*18)
    return s*np.exp(-t*8)*(1-np.exp(-t*600))*vol
def bell(m,d=2.0,vol=.25):
    t=tt(d); f=hz(m); s=np.sin(2*np.pi*f*t)+.55*np.sin(2*np.pi*f*2.76*t)*np.exp(-t*3)+.3*np.sin(2*np.pi*f*5.4*t)*np.exp(-t*6)
    return s*np.exp(-t*1.7)*(1-np.exp(-t*800))*vol
def click(vol=.2,f=2400):
    t=tt(.03); n=hp(rng.standard_normal(len(t)),3500)*np.exp(-t*220); return (n*.6+np.sin(2*np.pi*f*t)*np.exp(-t*160)*.5)*vol
def tick(f=1500,vol=.18):
    t=tt(.06); return np.sin(2*np.pi*f*t)*np.exp(-t*100)*vol
def riser(d,vol=.25,m0=50,m1=74):
    # tonal riser: detuned saws rising in pitch, filter opening, no noise
    t=tt(d); p=t/d; f=hz(m0)*(hz(m1)/hz(m0))**(p**1.6); ph=2*np.pi*np.cumsum(f)/SR
    s=np.zeros_like(t)
    for det in (-.012,0,.012):
        for k in range(1,9): s+=np.sin(ph*(1+det)*k)/k
    cut=300+5200*p**2; out=np.zeros_like(t); seg=len(t)//40
    for i in range(40):
        sl=slice(i*seg,(i+1)*seg if i<39 else len(t)); out[sl]=lp(s[sl],cut[sl][0],1)
    return out*p**2*np.minimum((d-t)/.04,1)*vol/3
def fall(d=.5,vol=.3,m0=70,m1=40):
    t=tt(d); p=t/d; f=hz(m0)*(hz(m1)/hz(m0))**p; ph=2*np.pi*np.cumsum(f)/SR
    return sat(np.sin(ph)+.4*np.sin(2*ph),1.5)*np.exp(-t*4)*vol
def pad(notes,d,vol=.2,vib=True):
    t=tt(d); out=np.zeros_like(t)
    for m in notes:
        for det in (-.1,.1):
            f=hz(m+det)*(1+(.003*np.sin(2*np.pi*5.2*t) if vib else 0)); out+=saw(f,t,6)
    out=lp(out,1300,2); e=np.minimum(t/1.0,1)*np.minimum((d-t)/1.0,1); return out*e*vol/len(notes)/2
def bass_note(m,d,vol=.35,cut=500):
    t=tt(d); f=hz(m); s=np.sin(2*np.pi*f*t)*.8+saw(f,t,10)*.5; env=np.minimum(t/.004,1)*np.exp(-t*7)+0.18
    return lp(s,cut,2)*env*np.minimum((d-t)/.02,1)*vol
SC=[62,65,69,72,74,77,81,84,86]   # D minor ladder for pops

# --- bed: drone from 0 ---
add_raw(pad([26,38,45,51],6.5,.30),0.0);
for k in range(1,5): add_raw(pad([26,38,45,51],6.5,.26),k*5.6)
# clock-tick pulse under the opening (suspense), fading in
for k in range(int(0.4/0.5)+1): pass
for k in range(0,12):
    T=0.5+k*0.25
    if T<3.0: add(tick(900+60*k,.05+.012*k),T,pan=-.2 if k%2 else .2)
# beat grid from 6.0 (120 bpm)
B=0.5
def groove(t0,t1,kick_on=True,bass_on=True,toms=False,vol=1.0):
    t0=M(t0); t1=M(t1)
    T=t0; bi=0
    while T<t1-1e-6:
        if kick_on: add_raw(kick(.9*vol),T)
        if bass_on:
            for j,off in enumerate([0,B/4,B/2,3*B/4]):
                m=[26,26,38,26][j] if (bi%4)<2 else [29,29,41,29][j] if (bi%4)==2 else [31,31,43,31][j]
                add_raw(bass_note(m,B/4*0.9,.30*vol,cut=420+260*(j==2)),T+off)
        if toms and bi%2==1: add_raw(tom(40,.55*vol),T+B/2);
        T+=B; bi+=1
# suspense build: heartbeat kicks soft from 4.8, 120bpm bass from 6.0
for T in np.arange(5.4,6.0,B): add(kick(.35),T)
groove(6.0,9.0,kick_on=True,bass_on=True,vol=.55)
groove(9.0,16.2,kick_on=True,bass_on=True,toms=True,vol=1.0)
# breakdown on the relay wait (16.2–16.7) then full drive
groove(16.7,23.95,kick_on=True,bass_on=True,toms=True,vol=1.05)
# pads change with the bar
CH=[[50,53,57],[46,50,53],[43,46,50],[45,49,52]]   # Dm Bb Gm A
t=M(6.0); i=0
while t<M(23.9):
    add_raw(pad(CH[i%4],2.6,.22),t); t+=2.0; i+=1
# --- events synced to elements ---
# Scene 1: typing + underline + silence beat
for k in range(34): add(click(.10+.04*(k%3==0)),0.2+k*(1.7/34),pan=(-.15 if k%2 else .15))
add(riser(.5,.18,45,64),1.55)            # "hours" marker underline
add(stab(38,.6,.35,900),1.5)
add(fall(.5,.30,60,36),2.75)             # drop into the silence beat
# Scene 2: clock
add(boom(1.0),3.4); add(stab(50,.8,.55,2400),3.4); add(bell(86,1.2,.14),3.42)
for k in range(10): add(tick(1100+110*k,.20),3.58+k*.065,pan=(-.3 if k%2 else .3)); add(click(.12,1800+90*k),3.58+k*.065)
add(riser(.65,.35,50,76),3.55)
add(stab(45,.7,.45,1400),3.68)           # "Not anymore." arrives
add(fall(.35,.35,66,44),4.12)            # hands collapse
add(boom(.7,1.2),4.2); add(bell(81,2.0,.35),4.24); add(bell(88,1.8,.22),4.3)  # check: relief
for k,m in enumerate([86,90,93]): add(pluck(m,.18,.5),4.3+k*.05)
add(fall(.3,.25,72,48),4.6)
# Scene 3: Meet Prompted
add(boom(1.2),4.8); add(stab(38,1.0,.6,1600),4.8); add(stab(50,.9,.45,2600),4.8)
for k,m in enumerate([69,74,77]): add(pluck(m,.28,.5),4.95+k*.09)
add(riser(.85,.22,52,70),5.0)
# Scene 4: promise typing, highlight, marker
for k in range(62): add(click(.07),6.1+k*(1.8/62),pan=(-.2 if k%2 else .2))
add(riser(.4,.3,48,72),7.5); add(boom(.8),7.9); add(stab(45,.8,.5,2200),7.9)
# Scene 5: stack pops
for ts,m in zip([9.1,9.5,9.9,10.25,10.5,10.7],[62,65,69,72,74,77]):
    add(boom(.45,.8),ts); add(pluck(m,.34,.45),ts+.02); add(pluck(m+12,.14,.4),ts+.05)
for k in range(5): add(pluck(72+[0,2,3,5,7][k],.20,.3),9.38+k*.13,pan=-.3+.15*k)   # bulbs light up
add(riser(2.0,.30,46,76),9.0)
add(fall(.22,.35,76,42),11.06)
# Scene 6: pipeline lands
add(boom(1.3),11.2); add(stab(38,1.0,.6,2000),11.2)
for i in range(6): add(pluck(SC[i]+0,.22,.35),11.4+i*.07,pan=-.5+.2*i)
for k in range(5): add(tick(1800+150*k,.12),12.1+k*.04)
add(riser(.6,.2,60,84),11.7)
# Scene 7: list hops
for T,m in zip([12.4,12.5,12.6,12.7],[69,72,74,77]): add(pluck(m,.30,.35),T); add(tick(2200,.1),T)
add(boom(.8),12.4)
# Scene 8: command-line typing (mechanical)
for k in range(15): add(click(.2,1600+80*(k%4)),13.4+k*(0.6/15)); add(tick(700,.08),13.4+k*(0.6/15))
add(riser(.7,.25,52,72),13.4); add(boom(.6),13.2)
# Scene 9: message bar
add(fall(.2,.2,70,60),14.2); add(boom(.5),14.2)
for k in range(32): add(click(.09),14.25+k*(0.8/32),pan=(-.2 if k%2 else .2))
add(bell(86,1.0,.25),15.05); add(stab(50,.5,.4,2600),15.05)
# Scene 10: tap on Run
add(riser(.55,.30,50,78),15.5)
add(click(.45,1200),16.05); add(boom(1.4),16.05); add(stab(38,1.0,.7,2000),16.05); add(bell(81,1.6,.30),16.08)
for k in range(3): add(bell(86+3*k,1.2,.14),16.12+k*.06)
# Scene 11: relay of six
for i in range(6): add(pluck(SC[i+1],.30,.4),16.23+i*.06,pan=-.6+.24*i); add(boom(.25,.5),16.23+i*.06)
# Scene 12: agents deliver
add(boom(1.0),16.75); add(stab(45,.8,.5,2000),16.75)
for k in range(48): add(click(.07),17.15+k*(0.95/48),pan=(-.2 if k%2 else .2))
for ts,m in zip([17.4,17.8,18.2],[69,74,77]): add(boom(.6,.9),ts); add(pluck(m,.35,.45),ts); add(pluck(m+7,.2,.45),ts+.04)
add(riser(.5,.25,55,76),18.25)
# Scene 13: slide to publish
add(tick(1400,.15),18.85)
add(riser(M(19.45)-M(19.12),.30,55,81),19.12)
add(boom(1.1),19.42); add(bell(86,2.0,.35),19.42); add(bell(93,1.8,.22),19.46); add(stab(50,.9,.5,2600),19.42)
# Scene 14: comparison
add(pluck(81,.3,.4),19.6); add(boom(.6),19.82)
add(boom(.9),20.25); add(stab(38,1.0,.6,1800),20.25)
add(boom(1.5),20.4); add(stab(33,1.2,.8,1400),20.4); add(bell(74,2.2,.30),20.42); add(tom(38,1.0),20.4)   # VS
for k in range(5): add(tick(1200+200*k,.22),20.5+k*.06)
for i in range(5): add(pluck(72+[0,2,3,5,7][i],.28,.4),20.7+i*.12); add(boom(.3,.5),20.7+i*.12)
add(fall(.3,.3,70,40),22.1)
# Scene 15: tagline
add(boom(1.0),22.2); add(stab(38,.9,.55,1700),22.2)
add(riser(.28,.25,55,75),22.35)
add(boom(.9),22.6); add(stab(45,.9,.5,2200),22.6); add(bell(81,1.4,.2),22.62)
add(fall(.3,.25,70,40),23.25)
# Scene 16: logo wrap-up
add(riser(.55,.45,45,84),23.4)
for i in range(6): add(pluck(SC[(i*2)%9]+12,.14,.3),23.45+i*.07,pan=-.5+.2*i)
add(boom(1.9),23.95); add(stab(38,1.6,.8,2400),23.95); add(stab(50,1.4,.6,3200),23.95); add(stab(57,1.4,.45,3200),23.95)
add(bell(81,2.8,.38),23.97); add(bell(69,3.0,.30),23.97); add(bell(93,2.6,.16),24.0)
add(bell(98,2.0,.12),24.25)   # light sweep sparkle
# reverb (tail) and master
def reverb(x,mix=.22):
    it=tt(2.4); ir=rng.standard_normal(len(it))*np.exp(-it*2.4); ir=lp(ir,5000); ir/=np.sqrt((ir**2).sum())
    w=fftconvolve(x,ir)[:len(x)]; return x*(1-mix)+w*mix*1.8
L=reverb(L); R=reverb(R[::-1].copy())[::-1].copy()
T=np.arange(N)/SR
g=np.minimum(T/0.25,1.0)
f0,f1=M(23.95),TOTAL
fo=np.where(T<f0,1.0,np.where(T>=f1,0.0,0.5*(1+np.cos(np.pi*(T-f0)/(f1-f0)))))
g=g*fo; L*=g; R*=g
L=np.tanh(L*0.9/np.percentile(np.abs(L),99.5)*1.1); R=np.tanh(R*0.9/np.percentile(np.abs(R),99.5)*1.1)
m=max(np.abs(L).max(),np.abs(R).max()); k=.89/m; L*=k; R*=k
out=np.stack([L,R],1)[:int(SR*TOTAL)]
wavfile.write('audio_workflow.wav',SR,(out*32767).astype(np.int16)); print('ok',out.shape)

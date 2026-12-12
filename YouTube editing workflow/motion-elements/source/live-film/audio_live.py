# Dark, driving, cinematic score. Intense suspense + energy. No noise whooshes: tonal risers, thuds, plucks, ticks.
import numpy as np
from scipy.signal import fftconvolve, butter, sosfilt
from scipy.io import wavfile
M=lambda t:t; TOTAL=26.0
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

# ===== Prompted package film: refined modern score. F# minor pentatonic, lifting to A major. 84 bpm. =====
B=60/84
def kick2(vol=.6):
    t=tt(.4); f=46+90*np.exp(-t*38); ph=2*np.pi*np.cumsum(f)/SR
    return np.sin(ph)*np.exp(-t*10)*vol
def sub_swell(d,vol=.5,f0=34,f1=58):
    t=tt(d); p=t/d; f=f0+(f1-f0)*p**1.6; ph=2*np.pi*np.cumsum(f)/SR
    return lp(np.sin(ph)+.25*np.sin(2*ph),300,2)*(p**1.3)*np.minimum((d-t)/.05,1)*vol
def glass(m,vol=.25,d=1.6):
    t=tt(d); f=hz(m); s=np.sin(2*np.pi*f*t)+.38*np.sin(4*np.pi*f*t)*np.exp(-t*4)+.16*np.sin(2*np.pi*f*3.01*t)*np.exp(-t*8)
    return s*np.exp(-t*2.4)*(1-np.exp(-t*900))*vol
def pl(m,vol=.22,d=.7):
    t=tt(d); f=hz(m); s=np.sin(2*np.pi*f*t)+.28*np.sin(4*np.pi*f*t)*np.exp(-t*8)
    return s*np.exp(-t*7.5)*(1-np.exp(-t*700))*vol
def ftick(f=3200,vol=.06):
    t=tt(.04); return (np.sin(2*np.pi*f*t)*.5+hp(rng.standard_normal(len(t)),4000)*.5)*np.exp(-t*140)*vol
def softpad(notes,d,vol=.2):
    t=tt(d); out=np.zeros_like(t)
    for m in notes:
        for det in (-.06,.06):
            f=hz(m+det)*(1+.002*np.sin(2*np.pi*.35*t+m)); out+=np.sin(2*np.pi*f*t)+.3*np.sin(4*np.pi*f*t)
    out=lp(out,1100,2)*np.minimum(t/1.6,1)*np.minimum((d-t)/1.6,1); return out*vol/len(notes)/2
def bass2(m,d,vol=.3):
    t=tt(d); f=hz(m); s=np.sin(2*np.pi*f*t)+.22*np.sin(4*np.pi*f*t)
    return s*np.minimum(t/.02,1)*np.exp(-t*2.2)*np.minimum((d-t)/.05,1)*vol
def sweep(d,vol=.18,m0=66,m1=90):
    t=tt(d); p=t/d; f=hz(m0)*(hz(m1)/hz(m0))**p; ph=2*np.pi*np.cumsum(f)/SR
    return lp(np.sin(ph)+.2*np.sin(2*ph),6000,1)*np.sin(np.pi*np.minimum(p,1))**1.5*vol
FSM=[54,57,61,64,68]   # F#m9
AMJ=[57,61,64,71]      # A major add9

# ===== Prompted full system film: A minor pentatonic lifting to C major add9, 96 bpm =====
B=60/96
AM=[57,60,64,67,71]    # Am9
CM=[60,64,67,74]       # C add9
PEN=[76,79,81,84,86,88]
def groove3(t0,t1,vol,roots):
    T=t0;bi=0
    while T<t1-1e-6:
        add_raw(kick2(.5*vol),M(T))
        if bi%2==0: add_raw(bass2(roots[(bi//2)%len(roots)],B*1.9,.28*vol),M(T))
        add_raw(ftick(3600,.035*vol),M(T+B/2))
        T+=B;bi+=1


# ===== "Prompted is officially live": refined modern score. A minor to C add9. =====
SCA=[57,60,64,67,69,72,76,79,81]
add(softpad([33,40,45],7.0,.30),0.0); add(softpad([33,40,45,48],7.0,.28),6.4); add(softpad([29,36,41,45,48],7.0,.26),12.6); add(softpad([36,43,48,52,55],7.0,.30),19.0)
def words(n,t0,per,base=72,vol=.11):
    for i in range(n): add(pl(SCA[(i+3)%9]+ (0 if i%2 else 0),vol,.45),t0+i*per,pan=-.3+.12*(i%5)); add(ftick(3300,.05),t0+i*per)
# S1: live signal
add(sub_swell(2.5,.4,34,52),0.1); add(glass(76,.14,2.6),.15)
for tm in (.7,1.4,2.1): add(glass(81,.15,2.4),tm); add(sweep(.9,.1,64,88),tm)
for i,tm in enumerate([.55,.83,1.11,1.39]): add(pl(SCA[4+i%3]-12,.15),tm,pan=-.2+.13*i); add(ftick(3000,.06),tm)
add(glass(84,.24,2.6),1.6); add(boom(.4,.8),1.6); add(pl(88,.14),1.65)
add(riser(.9,.2,50,76),2.3); add(fall(.5,.16,80,56),2.85)
# S2: blue floods, creators, carousel
add(boom(.5,1.0),3.0); add(glass(88,.2,2.4),3.05)
words(6,3.4,.2)
for i,tm in enumerate([4.0,4.14,4.28]): add(pl(SCA[i+3],.16),tm,pan=-.4+.4*i); add(click(.08),tm)
add(sweep(1.3,.12,58,84),3.9)
for i,tm in enumerate([5.0,5.15,5.3]): add(glass(SCA[i+5],.15,1.6),tm); add(tick(2600,.1),tm)
add(boom(.3,.5),5.05)
# S3: package manifest
words(11,7.3,.16)
add(boom(.35,.7),7.6); add(sweep(.7,.12,60,84),7.6)
for t0,n in ((7.9,3),(8.5,9),(9.3,4)):
    add(sweep(.5,.1,64,84),t0)
    for i in range(n): add(tick(2000+60*i,.12),t0+.3+i*.09,pan=-.4+.8*i/max(1,n-1)); add(pl(SCA[i%9],.08,.3),t0+.3+i*.09)
add(glass(88,.3,3.0),10.3); add(glass(95,.18,2.6),10.33); add(pl(84,.18),10.3)
add(sweep(.5,.12,60,86),10.4); add(pl(81,.16),10.9); add(glass(79,.14,2.4),11.0)
add(click(.3),11.4); add(boom(.5,.9),11.4); add(glass(88,.2,2.4),11.42)
# S4: hours
words(5,12.2,.2)
add(boom(.3,.6),12.5)
for i in range(12): add(tick(1500+25*i,.12),12.75+i*.05,pan=-.3)
for i in range(3): add(pl(SCA[(i%9)+3],.12,.35),13.4+i*.12,pan=.3)
for i in range(9): add(glass(SCA[i]+12,.12,1.4),14.0+i*.1,pan=-.5+.12*i); add(click(.1),14.0+i*.1)
add(glass(88,.3,3.0),14.8); add(glass(95,.18,2.6),14.83)
# S5: plug in
words(5,15.5,.2)
add(boom(.3,.6),15.8); add(sweep(.6,.12,60,84),16.3)
for i in range(2): add(glass(SCA[i+5],.15,1.6),16.6+i*.25); add(click(.1),16.6+i*.25)
add(riser(.7,.16,52,78),16.4)
add(click(.4),17.1); add(boom(.6,1.0),17.1); add(glass(88,.26,2.8),17.12); add(glass(95,.16,2.6),17.15)
for i in range(2): add(glass(SCA[i+6],.15,1.6),17.3+i*.3); add(click(.1),17.3+i*.3)
add(glass(84,.2,2.4),17.9)
# S6: race + day
words(2,18.55,.2)
add(sweep(.55,.2,62,94),18.8); add(riser(.5,.12,56,84),18.8); add(glass(88,.26,3.0),19.15); add(boom(.4,.7),19.15)
words(2,19.55,.2)
for i in range(6): add(tick(2000+40*i,.1),19.8+i*.04,pan=-.4)
for i in range(6):
    t0=20.05+i*.13
    add(click(.2),t0+.1); add(pl(SCA[i+2],.14,.4),t0+.3,pan=-.4+.16*i); add(glass(SCA[i+2]+12,.08,1.0),t0+.2)
add(glass(88,.3,3.0),20.75); add(glass(95,.18,2.6),20.78); add(bell(84,2.0,.14),20.75)
# S7: close
add(sub_swell(.9,.3,34,48),22.2); add(fall(.6,.2,72,44),22.5)
add(boom(.7,1.6),22.9); add(glass(88,.3,3.2),22.92); add(glass(95,.2,3.0),22.94); add(glass(79,.2,3.0),22.98); add(pl(84,.2),23.1)
add(pl(76,.13,.6),23.6); add(ftick(3300,.05),23.6)
# master
def reverb(x,mix=.22):
    it=tt(2.2); ir=rng.standard_normal(len(it))*np.exp(-it*2.6); ir=lp(ir,4500); ir/=np.sqrt((ir**2).sum())
    w=fftconvolve(x,ir)[:len(x)]; return x*(1-mix)+w*mix*1.8
L=reverb(L); R=reverb(R[::-1].copy())[::-1].copy()
T=np.arange(N)/SR; g=np.minimum(T/0.3,1.0)
f0,f1=24.4,25.9
fo=np.where(T<f0,1.0,np.where(T>=f1,0.0,0.5*(1+np.cos(np.pi*(T-f0)/(f1-f0)))))
g=g*fo; L*=g; R*=g
L=np.tanh(L*0.9/np.percentile(np.abs(L),99.5)*1.05); R=np.tanh(R*0.9/np.percentile(np.abs(R),99.5)*1.05)
m=max(np.abs(L).max(),np.abs(R).max()); k=.89/m; L*=k; R*=k
out=np.stack([L,R],1)[:int(SR*TOTAL)]
wavfile.write('audio_live.wav',SR,(out*32767).astype(np.int16)); print('ok',out.shape)

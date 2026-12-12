# Dark, driving, cinematic score. Intense suspense + energy. No noise whooshes: tonal risers, thuds, plucks, ticks.
import numpy as np
from scipy.signal import fftconvolve, butter, sosfilt
from scipy.io import wavfile
M=lambda t:t; TOTAL=25.0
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

# ===== "Today we launch Prompted": refined modern score. A minor to C add9. Soft pads, tactile ticks, low sub, glass sparkle. =====
SCA=[57,60,64,67,69,72,76,79,81]
add(softpad([33,40,45],7.0,.30),0.0); add(softpad([33,40,45,48],7.0,.28),6.4); add(softpad([29,36,41,45,48],7.0,.26),12.6); add(softpad([36,43,48,52,55],6.0,.30),19.0)
# S1: words arrive
add(sub_swell(2.5,.38,34,52),0.1)
for i,tm in enumerate([.35,.65,.95]): add(pl(SCA[4+i]-12,.16),tm,pan=-.2+.2*i); add(ftick(3000,.06),tm)
add(glass(81,.2,2.4),1.25); add(pl(69,.14),1.25)
add(riser(.8,.2,50,76),2.4); add(fall(.5,.16,80,56),2.9)
# S2 blue floods in
add(boom(.5,1.0),3.0); add(glass(88,.2,2.4),3.05)
for i in range(5): add(pl(SCA[i%9]+12,.11,.5),3.3+i*.2,pan=-.3+.15*i); add(ftick(3300,.05),3.3+i*.2)
add(boom(.45,.8),4.3); add(glass(84,.18,2.0),4.32)
for i,tm in enumerate([4.4,4.55,4.7,4.85]): add(pl(SCA[i+2],.18),tm,pan=-.5+.33*i); add(click(.1),tm)
add(sweep(.7,.12,62,86),5.0)
for i in range(4): add(tick(2000+120*i,.14),5.5+i*.3,pan=-.4); 
for k in range(36): add(ftick(2600+70*(k%5),.045),5.0+k*.044,pan=(.4 if k%2 else .6))
for i in range(3): add(glass(76+i*3,.1,1.2),5.55+i*.3)
add(glass(88,.3,3.0),6.85); add(glass(95,.18,2.6),6.88); add(pl(84,.18),6.85)
# S3 library
for i in range(5): add(ftick(3300,.05),7.4+i*.16,pan=-.3+.15*i)
add(sweep(.7,.14,60,84),7.8); add(boom(.3,.6),7.8)
for i in range(9): add(pl(SCA[i],.14,.55),8.2+i*.11,pan=-.6+.15*i); add(ftick(3400,.04),8.2+i*.11)
for i in range(9): add(ftick(2800,.035),9.3+i*.12,pan=.4)
# S4 pick
for i in range(4): add(ftick(3300,.05),11.15+i*.2)
for i in range(6): add(pl(SCA[i+2],.1,.4),11.1+i*.07,pan=-.4+.16*i)
add(sweep(.65,.1,70,88),11.4); add(tick(2600,.12),12.0); add(tick(2900,.12),12.55)
add(click(.32),13.05); add(pl(81,.2),13.05); add(glass(88,.16,1.6),13.07)
add(fall(.5,.18,76,52),13.3); add(glass(79,.18,2.4),13.35)
for i,tm in enumerate([13.9,13.98,14.06,14.14]): add(pl(SCA[i+3],.12,.35),tm,pan=.1*i)
# S5 guide
for i in range(5): add(ftick(3300,.05),14.35+i*.2)
add(sweep(1.0,.1,60,82),14.5)
for i,tm in enumerate([15.8,16.4,17.0,17.5]): add(glass(SCA[i+4],.17,1.6),tm); add(click(.12),tm)
for k in range(14): add(ftick(2500,.03),15.3+k*.16,pan=-.3)
# S6 ship
for i in range(4): add(ftick(3300,.05),17.75+i*.2)
add(pl(76,.2),18.0); add(sweep(1.1,.18,62,92),18.5); add(riser(1.1,.16,52,80),18.5)
for i in range(6): add(tick(1800+110*i,.12),19.0+i*.1,pan=-.5+.2*i)
add(pl(79,.16),19.4); add(click(.3),20.0); add(boom(.55,1.0),20.0)
add(glass(88,.3,3.2),20.1); add(glass(95,.2,3.0),20.13); add(glass(79,.2,3.0),20.16); add(bell(84,2.4,.18),20.1)
# S7 close
add(sub_swell(.9,.3,34,48),20.5); add(fall(.6,.2,72,44),21.0)
add(boom(.7,1.6),21.7); add(glass(88,.3,3.2),21.72); add(glass(95,.2,3.0),21.74); add(glass(79,.2,3.0),21.78); add(pl(84,.2),21.9)
for i in range(3): add(pl(SCA[6+i],.13,.6),22.1+i*.35,pan=-.2+.2*i); add(ftick(3300,.05),22.1+i*.35)
# master
def reverb(x,mix=.22):
    it=tt(2.2); ir=rng.standard_normal(len(it))*np.exp(-it*2.6); ir=lp(ir,4500); ir/=np.sqrt((ir**2).sum())
    w=fftconvolve(x,ir)[:len(x)]; return x*(1-mix)+w*mix*1.8
L=reverb(L); R=reverb(R[::-1].copy())[::-1].copy()
T=np.arange(N)/SR; g=np.minimum(T/0.3,1.0)
f0,f1=23.4,24.9
fo=np.where(T<f0,1.0,np.where(T>=f1,0.0,0.5*(1+np.cos(np.pi*(T-f0)/(f1-f0)))))
g=g*fo; L*=g; R*=g
L=np.tanh(L*0.9/np.percentile(np.abs(L),99.5)*1.05); R=np.tanh(R*0.9/np.percentile(np.abs(R),99.5)*1.05)
m=max(np.abs(L).max(),np.abs(R).max()); k=.89/m; L*=k; R*=k
out=np.stack([L,R],1)[:int(SR*TOTAL)]
wavfile.write('audio_install.wav',SR,(out*32767).astype(np.int16)); print('ok',out.shape)

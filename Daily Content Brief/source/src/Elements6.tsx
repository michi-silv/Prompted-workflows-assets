import React from 'react';
import {BLUE, Icon, back, c01, ramp} from './Elements';

// Motion language from Michela's reference (pop-ins with overshoot, counting numbers, slide-to-confirm, tick bars,
// dot grids, typed text, tilted card, orbiting dots) drawn free-floating in Prompted branding only:
// Prompted Blue #3D5AFE + tints, white, greys on the dark smoke background. Every scene is 880 x 650, centred.
const SANS = '"Bricolage Grotesque", Inter, Helvetica, Arial, sans-serif';
const LAB = 'Inter, Helvetica, Arial, sans-serif';
const MONO = '"JetBrains Mono", Menlo, monospace';
const ACC = '#3D5AFE';
const ACC2 = '#7C93FF';
const GREY = '#9aa0c0';
const GLOW = '0 4px 30px rgba(0,0,20,.7)';

const Pop: React.FC<{t: number; at: number; children: React.ReactNode; y: number; h: number; style?: React.CSSProperties}> = ({t, at, children, y, h, style}) => {
  const p = back((t - at) / 0.5);
  return <div style={{position: 'absolute', left: 0, top: y, width: 880, height: h, textAlign: 'center', fontFamily: SANS, color: '#fff', textShadow: GLOW, opacity: c01(p * 2), transform: `translateY(${(1 - p) * 34}px) scale(${0.92 + 0.08 * p})`, ...style}}>{children}</div>;
};
const Lab: React.FC<{children: React.ReactNode; color?: string}> = ({children, color = GREY}) => (
  <div style={{fontFamily: LAB, fontSize: 28, fontWeight: 500, letterSpacing: '.04em', color}}>{children}</div>
);
const Cursor: React.FC<{t: number; h?: number}> = ({t, h = 64}) => (
  <span style={{display: 'inline-block', width: 7, height: h, background: Math.floor(t * 2.2) % 2 === 0 ? ACC2 : 'transparent', marginLeft: 8, verticalAlign: 'middle'}} />
);
const Ticks: React.FC<{n: number; fill: number; w: number; h: number; left?: number; top?: number}> = ({n, fill, w, h, left = 0, top = 0}) => (
  <div style={{position: 'absolute', left, top, width: w, height: h, display: 'flex', gap: 8}}>
    {Array.from({length: n}).map((_, i) => <div key={i} style={{flex: 1, borderRadius: 4, background: i < fill ? ACC : 'rgba(255,255,255,.16)', boxShadow: i < fill ? '0 0 14px rgba(61,90,254,.8)' : 'none'}} />)}
  </div>
);
const Slide: React.FC<{left: number; top: number; w: number; p: number; label: string; done: string}> = ({left, top, w, p, label, done}) => (
  <div style={{position: 'absolute', left, top, width: w, height: 104, borderRadius: 52, background: 'rgba(61,90,254,.22)', border: '1.5px solid rgba(124,147,255,.35)'}}>
    <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: 104 + (w - 104) * p, borderRadius: 52, background: 'linear-gradient(90deg,#3D5AFE,#6F86FF)', boxShadow: '0 0 40px rgba(61,90,254,.6)'}} />
    <div style={{position: 'absolute', left: 0, width: w, textAlign: 'center', top: 28, fontFamily: LAB, fontSize: 34, fontWeight: 600, color: p > 0.85 ? '#fff' : 'rgba(255,255,255,.6)'}}>{p > 0.85 ? done : label}</div>
    <div style={{position: 'absolute', left: (w - 104) * p, top: 0, width: 104, height: 104, borderRadius: 52, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 30px rgba(124,147,255,.7)'}}>
      <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="#0a0a14" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">{p > 0.85 ? <path d="M5 12.5l4.5 4.5L19 7.5" /> : <path d="M5 12h14M13 6l6 6-6 6" />}</svg>
    </div>
  </div>
);
const Bars: React.FC<{t: number; at: number; vals: number[]; w: number; h: number; left: number; top: number}> = ({t, at, vals, w, h, left, top}) => (
  <div style={{position: 'absolute', left, top, width: w, height: h, display: 'flex', alignItems: 'flex-end', gap: 22}}>
    {vals.map((b, i) => <div key={i} style={{flex: 1, height: `${b * 100 * ramp(t, at + i * 0.12, 0.5)}%`, borderRadius: 12, background: i === vals.length - 1 ? 'linear-gradient(180deg,#7C93FF,#3D5AFE)' : 'rgba(255,255,255,.2)', boxShadow: i === vals.length - 1 ? '0 0 30px rgba(61,90,254,.85)' : 'none'}} />)}
  </div>
);

// 1. OPENING (original): an orbiting-dot clock rolls to 7:00, "Nothing written yet" flips to "Your brief is ready".
export const MorningOpening: React.FC<{t: number}> = ({t}) => {
  const clock = t < 0.9 ? '6:58' : t < 1.7 ? '6:59' : '7:00';
  const flip = ramp(t, 2.0, 0.4);
  const knob = ramp(t, 2.8, 0.7);
  const rings = [[120, 12], [168, 18], [212, 26]];
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 880, height: 650}}>
      <Pop t={t} at={0} y={0} h={420}>
        {rings.map(([r, n], k) => Array.from({length: n}).map((_, i) => {
          const a = (i / n) * Math.PI * 2 + t * (k % 2 ? -0.35 : 0.35), pu = 0.5 + 0.5 * Math.sin(t * 3 + i + k), g = ramp(t, 0.15 + k * 0.15, 0.8);
          return <div key={`${k}-${i}`} style={{position: 'absolute', left: 440 + Math.cos(a) * r * g - 6, top: 212 + Math.sin(a) * r * g - 6, width: 12, height: 12, borderRadius: 6, background: k === 0 ? ACC2 : '#fff', opacity: 0.25 + 0.55 * pu, boxShadow: k === 0 ? '0 0 12px rgba(124,147,255,.9)' : 'none'}} />;
        }))}
        <div style={{position: 'absolute', left: 0, width: 880, top: 118, fontSize: 150, fontWeight: 800, letterSpacing: '-0.05em', fontVariantNumeric: 'tabular-nums'}}>{clock}</div>
        <div style={{position: 'absolute', left: 0, width: 880, top: 82}}><Lab>Monday morning</Lab></div>
      </Pop>
      <Pop t={t} at={0.5} y={440} h={90}>
        <div style={{position: 'absolute', left: 0, width: 880, top: 0, fontSize: 70, fontWeight: 800, letterSpacing: '-0.035em', color: '#5d6080', opacity: 1 - flip}}>Nothing written yet<Cursor t={t} h={62} /></div>
        <div style={{position: 'absolute', left: 0, width: 880, top: 0, fontSize: 70, fontWeight: 800, letterSpacing: '-0.035em', opacity: flip, transform: `translateY(${(1 - flip) * 24}px)`}}>Your brief is <span style={{color: ACC2}}>ready</span></div>
      </Pop>
      <Pop t={t} at={1.0} y={546} h={104}><Slide left={60} top={0} w={760} p={knob} label="Slide to open" done="3 drafts ready" /></Pop>
    </div>
  );
};

// 2. 12,000 LinkedIn followers: big counter, a ruler with a sliding marker, ascending bars.
export const BriefCard: React.FC<{t: number}> = ({t}) => {
  const p = ramp(t, 0.6, 2.2);
  const count = Math.round(12000 * p);
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 880, height: 650}}>
      <Pop t={t} at={0} y={0} h={44}><Lab>LinkedIn followers</Lab></Pop>
      <Pop t={t} at={0.1} y={44} h={240}><div style={{fontSize: 250, fontWeight: 800, letterSpacing: '-0.06em', lineHeight: 1, fontVariantNumeric: 'tabular-nums'}}>{count.toLocaleString('en-US')}</div></Pop>
      <Pop t={t} at={0.4} y={310} h={40}>
        <div style={{position: 'absolute', left: 60, top: 10, width: 760, height: 24}}>
          {Array.from({length: 39}).map((_, i) => <div key={i} style={{position: 'absolute', left: i * 19.5, bottom: 0, width: 3, height: i % 5 === 0 ? 24 : 12, background: 'rgba(255,255,255,.28)'}} />)}
          <div style={{position: 'absolute', left: 760 * p - 4, top: -6, width: 8, height: 36, borderRadius: 4, background: ACC, boxShadow: `0 0 22px ${ACC}`}} />
        </div>
      </Pop>
      <Bars t={t} at={0.9} vals={[0.2, 0.32, 0.45, 0.58, 0.75, 1]} w={720} h={170} left={80} top={390} />
      <Pop t={t} at={1.2} y={590} h={60}><div style={{display: 'inline-block', padding: '12px 34px', borderRadius: 32, background: ACC, fontFamily: LAB, fontSize: 30, fontWeight: 700, boxShadow: '0 0 40px rgba(61,90,254,.6)'}}>Built by a founder</div></Pop>
    </div>
  );
};

// 3. Writing was never the hard part. Showing up every day was.
export const StreakScene: React.FC<{t: number}> = ({t}) => {
  const days = Math.floor(30 * c01((t - 1.3) / 2.6));
  const typed = 'Never the hard part.'.slice(0, Math.floor(c01((t - 0.3) / 1.0) * 20));
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 880, height: 650}}>
      <Pop t={t} at={0} y={0} h={44}><Lab>Writing</Lab></Pop>
      <Pop t={t} at={0.1} y={46} h={100}><div style={{fontSize: 84, fontWeight: 800, letterSpacing: '-0.04em'}}>{typed}<Cursor t={t} h={72} /></div></Pop>
      <Pop t={t} at={0.2} y={170} h={30}><Ticks n={24} fill={Math.round(24 * ramp(t, 0.4, 1.0))} w={760} h={28} left={60} /></Pop>
      <Pop t={t} at={0.9} y={236} h={44}><Lab>Showing up</Lab></Pop>
      <Pop t={t} at={1.0} y={282} h={150}><div style={{fontSize: 150, fontWeight: 800, letterSpacing: '-0.05em', lineHeight: 1, fontVariantNumeric: 'tabular-nums'}}>{days}<span style={{fontSize: 52, letterSpacing: 0, color: GREY, marginLeft: 16}}>days</span></div></Pop>
      <div style={{position: 'absolute', left: 47, top: 470, width: 786, height: 180}}>
        {Array.from({length: 30}).map((_, i) => {
          const on = i < days, last = i === days - 1;
          return <div key={i} style={{position: 'absolute', left: (i % 10) * 80, top: Math.floor(i / 10) * 62, width: 66, height: 48, borderRadius: 24, background: last ? '#fff' : on ? ACC : 'rgba(255,255,255,.12)', boxShadow: on && !last ? '0 0 18px rgba(61,90,254,.6)' : last ? '0 0 22px rgba(255,255,255,.8)' : 'none', transform: `scale(${last ? 1.12 : 1})`}} />;
        })}
      </div>
    </div>
  );
};

// 4. Download and install: the setup line types, the slide-to-install bar fills, three steps tick off.
export const InstallScene: React.FC<{t: number}> = ({t}) => {
  const line = 'set up my daily content brief';
  const typed = line.slice(0, Math.floor(c01((t - 0.5) / 1.2) * line.length));
  const slide = ramp(t, 1.9, 0.8);
  const items = ['The skill', 'The installer', 'Your settings'];
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 880, height: 650}}>
      <Pop t={t} at={0} y={0} h={44}><Lab>Full setup</Lab></Pop>
      <Pop t={t} at={0.1} y={46} h={90}><div style={{fontSize: 80, fontWeight: 800, letterSpacing: '-0.04em'}}>Download &amp; install</div></Pop>
      <Pop t={t} at={0.3} y={160} h={50}><div style={{fontFamily: MONO, fontSize: 32, color: ACC2}}>&gt; {typed}<Cursor t={t} h={34} /></div></Pop>
      <Pop t={t} at={0.5} y={236} h={104}><Slide left={60} top={0} w={760} p={slide} label="Slide to install" done="Installed" /></Pop>
      {items.map((s, i) => {
        const on = t > 2.9 + i * 0.4;
        return (
          <Pop key={s} t={t} at={0.8 + i * 0.15} y={382 + i * 68} h={56}>
            <div style={{display: 'inline-flex', alignItems: 'center', gap: 20, fontFamily: LAB, fontSize: 38, fontWeight: 600, color: on ? '#fff' : GREY, minWidth: 420}}>
              <div style={{width: 46, height: 46, borderRadius: 23, background: on ? ACC : 'transparent', border: on ? 'none' : '2px solid #5d6080', boxShadow: on ? '0 0 20px rgba(61,90,254,.8)' : 'none', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{on && <Icon name="check" size={28} color="#fff" sw={3.4} />}</div>
              <span style={{textDecoration: on ? 'line-through' : 'none', textDecorationColor: 'rgba(255,255,255,.5)'}}>{s}</span>
            </div>
          </Pop>
        );
      })}
      <Pop t={t} at={4.2} y={596} h={54}><div style={{display: 'inline-block', padding: '10px 36px', borderRadius: 30, background: ACC, fontFamily: LAB, fontSize: 32, fontWeight: 700, boxShadow: '0 0 40px rgba(61,90,254,.7)'}}>That's it</div></Pop>
    </div>
  );
};

// 5. Control: a tilted draft, Later / Approve, a tap, and only then is it scheduled.
export const ApproveGate: React.FC<{t: number}> = ({t}) => {
  const tap = c01((t - 2.1) / 0.25);
  const ok = t > 2.3;
  const cur = ramp(t, 1.2, 0.8);
  const sch = ramp(t, 2.6, 0.5);
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 880, height: 650}}>
      <Pop t={t} at={0} y={0} h={270}>
        <div style={{position: 'absolute', left: 90, top: 10, width: 700, height: 250, borderRadius: 38, background: '#fff', color: '#0a0a14', textShadow: 'none', textAlign: 'left', transform: `rotate(${ok ? 0 : -5}deg) translateY(${ok ? -6 : 0}px)`, boxShadow: '0 30px 70px rgba(0,0,20,.6), 0 0 60px rgba(61,90,254,.35)', padding: '30px 40px', boxSizing: 'border-box'}}>
          <div style={{fontFamily: LAB, fontSize: 26, color: '#8a8fb0', fontWeight: 500}}>LinkedIn · Draft</div>
          <div style={{fontSize: 56, fontWeight: 800, letterSpacing: '-0.035em', lineHeight: 1.05, marginTop: 8}}>Your post for today</div>
          {[92, 68].map((w, i) => <div key={i} style={{marginTop: 18, height: 14, borderRadius: 7, width: `${w}%`, background: '#dfe1f0'}} />)}
        </div>
      </Pop>
      <Pop t={t} at={0.5} y={306} h={104}>
        <div style={{position: 'absolute', left: 70, top: 0, width: 270, height: 104, borderRadius: 52, background: 'rgba(255,255,255,.1)', border: '1.5px solid rgba(255,255,255,.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: LAB, fontSize: 36, fontWeight: 600}}>Later</div>
        <div style={{position: 'absolute', left: 370, top: 0, width: 440, height: 104, borderRadius: 52, background: ok ? '#fff' : ACC, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, fontFamily: LAB, fontSize: 36, fontWeight: 700, boxShadow: `0 0 44px ${ok ? 'rgba(255,255,255,.55)' : 'rgba(61,90,254,.8)'}`, transform: `scale(${1 - 0.07 * Math.sin(tap * Math.PI)})`, textShadow: 'none'}}>{ok && <Icon name="check" size={34} color={ACC} sw={3.4} />}<span style={{color: ok ? ACC : '#fff'}}>{ok ? 'Approved' : 'Approve'}</span></div>
        <svg width={58} height={58} viewBox="0 0 24 24" style={{position: 'absolute', left: 640 + (1 - cur) * 140, top: 50 + (1 - cur) * 110, opacity: cur}}><path d="M5 3l14 8-6 2-3 6z" fill="#fff" stroke="#0a0a14" strokeWidth="1.2" strokeLinejoin="round" /></svg>
      </Pop>
      <Pop t={t} at={0.9} y={456} h={44}><Lab color={ok ? ACC2 : GREY}>{ok ? 'Scheduled' : 'Waiting for your OK'}</Lab></Pop>
      <Pop t={t} at={1.0} y={504} h={110}><div style={{fontSize: 120, fontWeight: 800, letterSpacing: '-0.05em', lineHeight: 1, color: ok ? '#fff' : '#3d3f5a'}}>9:00<span style={{fontSize: 44, letterSpacing: 0, color: GREY, marginLeft: 16}}>tomorrow</span></div></Pop>
      <Ticks n={20} fill={Math.round(20 * sch)} w={760} h={16} left={60} top={634} />
    </div>
  );
};

// 6. Several people comment BRIEF, then the DM link card.
const PPL = [
  {n: 'nora.writes', t: '4m', c: 'BRIEF', l: '14', h1: '#f6b8d8', h2: '#c9a3f5', ring: true},
  {n: 'sam.advises', t: '3m', c: 'BRIEF ✍️', l: '9', h1: '#a5dcf8', h2: '#7aa7f5', ring: false},
  {n: 'priya.builds', t: '1m', c: 'BRIEF', l: '6', h1: '#ffd59e', h2: '#f5a089', ring: true},
  {n: 'jonas.founder', t: 'now', c: 'BRIEF!', l: '2', h1: '#bfe8c4', h2: '#7fcf9d', ring: false},
];
export const BriefComments: React.FC<{t: number}> = ({t}) => (
  <>
    {PPL.map((p, i) => {
      const a = i * 0.5, pr = back((t - a) / 0.45), heart = back((t - a - 0.6) / 0.3);
      return (
        <div key={p.n} style={{position: 'absolute', left: 90, top: 296 + i * 130, width: 900, height: 118, borderRadius: 48, background: '#fff', boxShadow: '0 24px 70px rgba(0,0,20,.45)', fontFamily: 'Poppins, Inter, sans-serif', display: 'flex', alignItems: 'center', gap: 24, padding: '0 36px', boxSizing: 'border-box', transform: `scale(${0.85 + 0.15 * pr}) translateY(${(1 - pr) * 30}px)`, opacity: c01(pr * 2)}}>
          <div style={{width: 80, height: 80, flex: 'none', borderRadius: 40, padding: p.ring ? 5 : 0, boxSizing: 'border-box', background: p.ring ? 'linear-gradient(45deg,#f9ce34,#ee2a7b,#6228d7)' : 'transparent'}}>
            <div style={{width: '100%', height: '100%', borderRadius: 40, background: `linear-gradient(180deg,${p.h1},${p.h2})`, border: p.ring ? '4px solid #fff' : 'none', boxSizing: 'border-box', position: 'relative', overflow: 'hidden'}}>
              <div style={{position: 'absolute', left: 26, top: 14, width: 26, height: 26, borderRadius: 13, background: 'rgba(255,255,255,.9)'}} />
              <div style={{position: 'absolute', left: 14, top: 44, width: 52, height: 42, borderRadius: 26, background: 'rgba(255,255,255,.9)'}} />
            </div>
          </div>
          <div style={{flex: 1, minWidth: 0}}>
            <div style={{display: 'flex', alignItems: 'baseline', gap: 14}}><b style={{fontSize: 27, fontWeight: 600, color: '#111'}}>{p.n}</b><span style={{fontSize: 24, color: '#8b8b8b'}}>{p.t}</span></div>
            <div style={{fontSize: 34, color: '#111', lineHeight: 1.2}}>{p.c}</div>
            <div style={{display: 'flex', gap: 28, fontSize: 22, color: '#8b8b8b'}}><span>{p.l} likes</span><span>Reply</span></div>
          </div>
          <svg width="40" height="40" viewBox="0 0 24 24" style={{transform: `scale(${heart})`}}><path d="M12 21s-7.5-4.6-9.6-9.4C.9 8 3 4.5 6.4 4.5c2 0 3.7 1.1 4.6 2.7h2c.9-1.6 2.6-2.7 4.6-2.7 3.4 0 5.5 3.5 4 7.1C19.5 16.4 12 21 12 21z" fill="#ff2d3d" stroke="#ff2d3d" strokeWidth="1.8" strokeLinejoin="round" /></svg>
        </div>
      );
    })}
    {(() => {
      const pr = back((t - 2.3) / 0.45);
      return (
        <div style={{position: 'absolute', left: 90, top: 836, width: 900, height: 124, borderRadius: 44, background: BLUE, color: '#fff', fontFamily: LAB, boxSizing: 'border-box', padding: '0 36px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', transform: `scale(${pr})`, opacity: c01(pr * 2), boxShadow: '0 24px 70px rgba(61,90,254,.6)'}}>
          <div style={{fontSize: 36, fontWeight: 600}}><span style={{opacity: 0.6, marginRight: 10}}>✓✓</span>Here is your link</div>
          <div style={{background: '#fff', color: '#111', borderRadius: 24, padding: '14px 22px', fontWeight: 700, fontSize: 30}}>Daily content brief</div>
        </div>
      );
    })()}
  </>
);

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

// 1. HOOK: a day planner fills block by block, the LinkedIn and X slots stay empty, "0 min free" ticks.
export const PlannerScene: React.FC<{t: number}> = ({t}) => {
  const rows = [['9:00', 'Meeting'], ['11:00', 'Call'], ['14:00', 'Client'], ['16:00', 'Deadline']];
  const pulse = 0.5 + 0.5 * Math.sin(t * 5);
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 880, height: 650}}>
      {rows.map(([h, n], i) => {
        const p = ramp(t, 0.1 + i * 0.35, 0.5);
        return (
          <div key={h} style={{position: 'absolute', left: 60, top: i * 92, width: 760, height: 78, borderRadius: 39, background: 'rgba(61,90,254,.28)', border: '1.5px solid rgba(124,147,255,.45)', transform: `scaleX(${0.2 + 0.8 * p})`, transformOrigin: 'left center', opacity: p, display: 'flex', alignItems: 'center', gap: 30, padding: '0 34px', boxSizing: 'border-box', fontFamily: SANS, color: '#fff', boxShadow: '0 0 30px rgba(61,90,254,.25)'}}>
            <span style={{fontFamily: MONO, fontSize: 30, color: ACC2, fontWeight: 700}}>{h}</span><span style={{fontSize: 38, fontWeight: 800, letterSpacing: '-0.02em'}}>{n}</span>
          </div>
        );
      })}
      {['LinkedIn', 'X'].map((n, i) => {
        const p = back((t - 1.9 - i * 0.2) / 0.45);
        return <div key={n} style={{position: 'absolute', left: 60 + i * 395, top: 410, width: 365, height: 130, borderRadius: 36, border: `3px dashed rgba(255,255,255,${0.3 + 0.25 * pulse})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontSize: 36, fontWeight: 800, color: '#7d82a6', transform: `scale(${p})`, opacity: c01(p * 2)}}>{n} · empty</div>;
      })}
      <Pop t={t} at={2.4} y={572} h={70}><div style={{display: 'inline-flex', alignItems: 'center', gap: 16, fontFamily: LAB, fontSize: 44, fontWeight: 700, color: ACC2}}><Icon name="clock" size={44} />{Math.floor(t * 3) % 2 === 0 ? '0 min free' : '0 min free'}</div></Pop>
    </div>
  );
};

// 2. REFRAME: "more time" is struck through, a flag lands: a starting point.
export const FlagScene: React.FC<{t: number}> = ({t}) => {
  const sp = ramp(t, 0.9, 0.5);
  const drop = back((t - 1.5) / 0.6);
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 880, height: 650}}>
      <Pop t={t} at={0} y={20} h={170}><div style={{fontSize: 150, fontWeight: 800, letterSpacing: '-0.045em', color: sp > 0.5 ? '#5d6080' : '#fff', lineHeight: 1.1}}>more time</div></Pop>
      <div style={{position: 'absolute', left: 95, top: 122, width: 690 * sp, height: 12, borderRadius: 6, background: ACC, boxShadow: '0 0 24px rgba(61,90,254,.9)'}} />
      <svg width={140} height={220} viewBox="0 0 140 220" style={{position: 'absolute', left: 370, top: 230 + (1 - drop) * -320, opacity: c01(drop * 3)}}>
        <line x1="30" y1="10" x2="30" y2="210" stroke="#fff" strokeWidth="9" strokeLinecap="round" />
        <path d="M34 16 L132 56 L34 100 Z" fill={ACC} stroke="#9fb0ff" strokeWidth="3" strokeLinejoin="round" />
      </svg>
      <div style={{position: 'absolute', left: 180, top: 450, width: 520, borderTop: '4px dashed rgba(255,255,255,.35)'}} />
      <Pop t={t} at={2.0} y={490} h={110}><div style={{fontSize: 84, fontWeight: 800, letterSpacing: '-0.04em'}}>A <span style={{color: ACC2}}>starting point</span></div></Pop>
    </div>
  );
};

// 3. MECHANISM: the sun rises behind several draft cards, each with a "your own style" voice waveform.
export const DraftsScene: React.FC<{t: number}> = ({t}) => {
  const sun = ramp(t, 0, 1.4);
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 880, height: 650}}>
      <div style={{position: 'absolute', left: 260, top: 330 - 250 * sun, width: 360, height: 360, borderRadius: 180, background: 'radial-gradient(circle,#ffffff 0%,#a9b8ff 30%,rgba(61,90,254,.65) 56%,rgba(61,90,254,0) 74%)', opacity: 0.35 + 0.65 * sun}} />
      {[0, 1, 2].map((i) => {
        const p = back((t - 0.6 - i * 0.3) / 0.5);
        return (
          <div key={i} style={{position: 'absolute', left: 40 + i * 275, top: 210, width: 250, height: 310, borderRadius: 36, background: 'linear-gradient(180deg,#14162e,#0b0c1a)', border: '1.5px solid rgba(160,175,255,.45)', boxShadow: '0 24px 60px rgba(0,0,20,.6), 0 0 40px rgba(61,90,254,.3)', transform: `rotate(${(i - 1) * 7}deg) scale(${p}) translateY(${(1 - p) * 50}px)`, opacity: c01(p * 2), padding: '26px 26px', boxSizing: 'border-box', fontFamily: SANS, color: '#fff'}}>
            <div style={{fontFamily: LAB, fontSize: 24, color: GREY, fontWeight: 600}}>Draft {i + 1}</div>
            {[96, 82, 64].map((w, l) => <div key={l} style={{marginTop: 16, height: 12, borderRadius: 6, width: `${w}%`, background: 'rgba(200,208,255,.35)'}} />)}
            <div style={{position: 'absolute', left: 26, right: 26, bottom: 28, height: 60, display: 'flex', alignItems: 'center', gap: 6}}>
              {Array.from({length: 11}).map((_, b) => <div key={b} style={{flex: 1, height: `${25 + 70 * Math.abs(Math.sin(t * 4 + b * 0.8 + i))}%`, borderRadius: 4, background: ACC2}} />)}
            </div>
          </div>
        );
      })}
      <Pop t={t} at={1.6} y={570} h={60}><Lab color={ACC2}>Several drafts · your own writing style</Lab></Pop>
    </div>
  );
};

// 4. PICK ONE: a tap lifts one draft, the others fade, a tick and "That's it".
export const PickScene: React.FC<{t: number}> = ({t}) => {
  const sel = ramp(t, 1.2, 0.4);
  const cur = ramp(t, 0.5, 0.7);
  const tick = back((t - 1.5) / 0.4);
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 880, height: 650}}>
      {[0, 1, 2].map((i) => {
        const p = back((t - i * 0.15) / 0.45);
        const me = i === 1;
        return (
          <div key={i} style={{position: 'absolute', left: 50 + i * 275, top: 60, width: 230, height: 290, borderRadius: 34, background: 'linear-gradient(180deg,#14162e,#0b0c1a)', border: `${me && sel > 0.5 ? 3 : 1.5}px solid ${me && sel > 0.5 ? ACC2 : 'rgba(160,175,255,.4)'}`, boxShadow: me && sel > 0.5 ? '0 0 60px rgba(61,90,254,.85)' : '0 24px 60px rgba(0,0,20,.6)', transform: `scale(${p * (me ? 1 + 0.12 * sel : 1)}) translateY(${me ? -24 * sel : 0}px)`, opacity: c01(p * 2) * (me ? 1 : 1 - 0.7 * sel), padding: '26px', boxSizing: 'border-box'}}>
            {[96, 84, 70, 56].map((w, l) => <div key={l} style={{marginTop: l ? 18 : 4, height: 12, borderRadius: 6, width: `${w}%`, background: 'rgba(200,208,255,.4)'}} />)}
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 500, top: 20, width: 84, height: 84, borderRadius: 42, background: ACC, boxShadow: '0 0 30px rgba(61,90,254,.9)', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${tick})`, opacity: c01(tick * 2)}}><Icon name="check" size={46} color="#fff" sw={3.6} /></div>
      <svg width={58} height={58} viewBox="0 0 24 24" style={{position: 'absolute', left: 560 + (1 - cur) * 160, top: 240 + (1 - cur) * 160, opacity: cur}}><path d="M5 3l14 8-6 2-3 6z" fill="#fff" stroke="#0a0a14" strokeWidth="1.2" strokeLinejoin="round" /></svg>
      <Pop t={t} at={0.3} y={420} h={50}><Lab>Pick one</Lab></Pop>
      <Pop t={t} at={1.6} y={480} h={110}><div style={{display: 'inline-block', padding: '16px 64px', borderRadius: 60, background: ACC, fontFamily: SANS, fontSize: 70, fontWeight: 800, letterSpacing: '-0.03em', boxShadow: '0 0 50px rgba(61,90,254,.7)'}}>That's it</div></Pop>
    </div>
  );
};

// 5. SETUP: a laptop with the Claude asterisk, a thin setup bar fills once, "runs on your own Claude".
export const ClaudeScene: React.FC<{t: number}> = ({t}) => {
  const fill = Math.round(18 * ramp(t, 1.0, 1.4));
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 880, height: 650}}>
      <Pop t={t} at={0} y={0} h={330}>
        <div style={{position: 'absolute', left: 220, top: 0, width: 440, height: 290, borderRadius: 28, border: '4px solid rgba(255,255,255,.45)', background: 'linear-gradient(180deg,#14162e,#0a0b18)', boxShadow: '0 0 70px rgba(61,90,254,.45)'}}>
          <svg width={200} height={200} viewBox="-50 -50 100 100" style={{position: 'absolute', left: 120, top: 45, transform: `rotate(${t * 40}deg)`, filter: 'drop-shadow(0 0 18px rgba(124,147,255,.95))'}}>
            {[0, 45, 90, 135].map((a) => <line key={a} x1="0" y1="-38" x2="0" y2="38" stroke="#fff" strokeWidth="9" strokeLinecap="round" transform={`rotate(${a})`} />)}
          </svg>
        </div>
        <div style={{position: 'absolute', left: 150, top: 288, width: 580, height: 22, borderRadius: '0 0 26px 26px', background: 'rgba(255,255,255,.3)'}} />
      </Pop>
      <Pop t={t} at={0.5} y={352} h={40}><Ticks n={18} fill={fill} w={600} h={26} left={140} top={0} /></Pop>
      <Pop t={t} at={0.8} y={420} h={90}><div style={{fontSize: 74, fontWeight: 800, letterSpacing: '-0.04em'}}>Set up once</div></Pop>
      <Pop t={t} at={1.8} y={520} h={80}><div style={{fontFamily: LAB, fontSize: 46, fontWeight: 600}}>Runs on <span style={{color: ACC2}}>your own Claude</span></div></Pop>
    </div>
  );
};

// 6. PAYOFF: a live personal profile. Avatar pulses, name + headline type, LinkedIn and X connect, the posting week ticks off, posts stack into a feed.
const Badge: React.FC<{kind: 'in' | 'x'; size?: number}> = ({kind, size = 70}) => (
  <div style={{width: size, height: size, borderRadius: size * 0.24, background: kind === 'in' ? ACC : '#0b0b10', border: kind === 'x' ? '2px solid rgba(255,255,255,.55)' : 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontFamily: LAB, fontWeight: 800, fontSize: size * 0.5, boxShadow: '0 8px 24px rgba(0,0,20,.5)'}}>
    {kind === 'in' ? 'in' : <svg width={size * 0.5} height={size * 0.5} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round"><path d="M4 4l16 16M20 4L4 20" /></svg>}
  </div>
);
export const BrandScene: React.FC<{t: number}> = ({t}) => {
  const head = back(t / 0.5);
  const name = 'Alex Rivera'.slice(0, Math.floor(c01((t - 0.3) / 0.7) * 11));
  const sub = 'Founder · Advisor · Writer'.slice(0, Math.floor(c01((t - 0.8) / 0.9) * 26));
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
  const posts = [['in', 'Posted'], ['x', 'Posted'], ['in', 'Posted']] as const;
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 880, height: 650, fontFamily: SANS, color: '#fff', textShadow: GLOW}}>
      {[0, 1, 2].map((r) => {
        const k = ((t * 0.55 + r / 3) % 1);
        return <div key={r} style={{position: 'absolute', left: 120 - 60 - k * 70, top: 85 - 60 - k * 70, width: 120 + k * 140, height: 120 + k * 140, borderRadius: '50%', border: '2px solid rgba(124,147,255,.6)', opacity: (1 - k) * 0.7}} />;
      })}
      <div style={{position: 'absolute', left: 60, top: 25, width: 120, height: 120, borderRadius: 60, background: 'linear-gradient(135deg,#b3c0ff,#3D5AFE)', border: '4px solid rgba(255,255,255,.85)', boxShadow: '0 0 50px rgba(61,90,254,.85)', transform: `scale(${head})`}}>
        <div style={{position: 'absolute', left: 40, top: 20, width: 40, height: 40, borderRadius: 20, background: 'rgba(255,255,255,.9)'}} />
        <div style={{position: 'absolute', left: 22, top: 66, width: 76, height: 60, borderRadius: 38, background: 'rgba(255,255,255,.9)'}} />
      </div>
      <div style={{position: 'absolute', left: 215, top: 22, fontSize: 58, fontWeight: 800, letterSpacing: '-0.03em', whiteSpace: 'nowrap'}}>{name}<Cursor t={t} h={50} /></div>
      <div style={{position: 'absolute', left: 215, top: 94, fontFamily: LAB, fontSize: 30, fontWeight: 500, color: GREY, whiteSpace: 'nowrap'}}>{sub}</div>
      <svg width={880} height={150} style={{position: 'absolute', left: 0, top: 0}}>
        <line x1="640" y1="80" x2="720" y2="50" stroke={ACC2} strokeWidth="3" strokeDasharray="6 8" opacity={ramp(t, 1.0, 0.4)} />
        <line x1="640" y1="80" x2="720" y2="112" stroke={ACC2} strokeWidth="3" strokeDasharray="6 8" opacity={ramp(t, 1.2, 0.4)} />
      </svg>
      <div style={{position: 'absolute', left: 722, top: 14, transform: `scale(${back((t - 1.0) / 0.4)})`}}><Badge kind="in" /></div>
      <div style={{position: 'absolute', left: 722, top: 90, transform: `scale(${back((t - 1.2) / 0.4)})`}}><Badge kind="x" /></div>
      <div style={{position: 'absolute', left: 50, top: 190, display: 'flex', gap: 20}}>
        {days.map((d, i) => {
          const on = t > 1.3 + i * 0.28;
          const p = back((t - 1.3 - i * 0.28) / 0.35);
          return <div key={d} style={{width: 136, height: 58, borderRadius: 29, background: on ? ACC : 'rgba(255,255,255,.08)', border: `1.5px solid ${on ? '#9fb0ff' : 'rgba(255,255,255,.18)'}`, boxShadow: on ? '0 0 26px rgba(61,90,254,.7)' : 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, fontFamily: LAB, fontSize: 26, fontWeight: 700, color: on ? '#fff' : '#7d82a6', transform: `scale(${on ? 0.9 + 0.1 * p : 1})`}}>{d}{on && <Icon name="check" size={24} color="#fff" sw={3.4} />}</div>;
        })}
      </div>
      {posts.map(([k, label], i) => {
        const p = back((t - 1.5 - i * 0.45) / 0.5);
        const last = i === 2;
        return (
          <div key={i} style={{position: 'absolute', left: 60, top: 285 + i * 108, width: 760, height: 98, borderRadius: 30, background: last ? 'linear-gradient(135deg,#6F86FF,#3D5AFE)' : 'linear-gradient(180deg,#14162e,#0b0c1a)', border: '1.5px solid rgba(160,175,255,.45)', boxShadow: last ? '0 0 44px rgba(61,90,254,.8)' : '0 18px 40px rgba(0,0,20,.5)', display: 'flex', alignItems: 'center', gap: 22, padding: '0 24px', boxSizing: 'border-box', transform: `translateX(${(1 - p) * (i % 2 ? -140 : 140)}px) scale(${0.9 + 0.1 * p})`, opacity: c01(p * 2)}}>
            <Badge kind={k} size={62} />
            <div style={{flex: 1}}>{[92, 62].map((w, l) => <div key={l} style={{marginTop: l ? 14 : 0, height: 13, borderRadius: 7, width: `${w}%`, background: last ? 'rgba(255,255,255,.75)' : 'rgba(200,208,255,.35)'}} />)}</div>
            <div style={{display: 'flex', alignItems: 'center', gap: 8, padding: '8px 18px', borderRadius: 24, background: last ? 'rgba(255,255,255,.22)' : 'rgba(61,90,254,.3)', fontFamily: LAB, fontSize: 24, fontWeight: 700}}><Icon name="check" size={22} color="#fff" sw={3.4} />{label}</div>
          </div>
        );
      })}
      <Pop t={t} at={2.4} y={612} h={36}><Lab color={ACC2}>Your personal brand</Lab></Pop>
    </div>
  );
};

// 6. Several people comment CONTENT, then the DM link card.
const PPL = [
  {n: 'maya.creates', t: '4m', c: 'CONTENT', l: '14', h1: '#f6b8d8', h2: '#c9a3f5', ring: true},
  {n: 'tom.consults', t: '3m', c: 'CONTENT ✍️', l: '9', h1: '#a5dcf8', h2: '#7aa7f5', ring: false},
  {n: 'lena.leads', t: '1m', c: 'CONTENT', l: '6', h1: '#ffd59e', h2: '#f5a089', ring: true},
  {n: 'omar.builds', t: 'now', c: 'CONTENT!', l: '2', h1: '#bfe8c4', h2: '#7fcf9d', ring: false},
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

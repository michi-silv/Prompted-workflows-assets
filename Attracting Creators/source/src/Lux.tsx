import React from 'react';
import {Img, staticFile} from 'remotion';
import {back, c01, eo, ramp} from './Elements';

// "Sell to Creators" premium element kit.
// Near-black surfaces, hairline borders, one accent (Prompted Blue), mono eyebrow labels, tabular numerals.
// Depth comes from soft real shadows and a fine inner highlight, not from glow. Motion is smooth (no cartoon overshoot).

export const INK = '#F3F4FA';
export const MUTE = '#8D93AC';
export const DIM = '#5B6179';
export const BLUE = '#3D5AFE';
export const BLUE_HI = '#8FA1FF';
export const UI = 'Inter, "Helvetica Neue", Arial, sans-serif';
export const MONO = '"JetBrains Mono", Menlo, monospace';
export const DISPLAY = '"Bricolage Grotesque", Inter, sans-serif';

const ICONS: Record<string, string> = {
  file: 'M7 3h7l4 4v14H7z M14 3v4h4 M9.5 12h5 M9.5 15.5h5',
  cube: 'M12 3l8 4.5v9L12 21l-8-4.5v-9z M12 12l8-4.5 M12 12v9 M12 12L4 7.5',
  terminal: 'M4 5h16v14H4z M7.5 10l3 2-3 2 M12.5 15h4',
  window: 'M3 5h18v14H3z M3 9.5h18 M6.2 7.3h.01 M8.8 7.3h.01',
  bolt: 'M13 3L5 13.5h6L10 21l8-10.5h-6z',
  mail: 'M3 6h18v12H3z M3 7.5l9 6.5 9-6.5',
  scissors: 'M6 5.5a2.5 2.5 0 100 5 2.5 2.5 0 000-5z M6 13.5a2.5 2.5 0 100 5 2.5 2.5 0 000-5z M8 9.8l12-5.8 M8 14.2l12 5.8',
  globe: 'M12 3a9 9 0 100 18 9 9 0 000-18z M3 12h18 M12 3c3.2 3 3.2 15 0 18 M12 3c-3.2 3-3.2 15 0 18',
  sparkle: 'M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z M18.5 16l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z',
  refund: 'M4 12a8 8 0 0113.9-5.4L20 8.5 M20 4v4.5h-4.5 M20 12a8 8 0 01-13.9 5.4L4 15.5 M4 20v-4.5h4.5',
  headset: 'M4 14v-2a8 8 0 0116 0v2 M4 13.5h3.2V19H4z M16.8 13.5H20V19h-3.2z M18.4 19c0 1.7-2.2 2.2-5.4 2.2',
  card: 'M3 6h18v12H3z M3 10h18 M6.5 15h4',
  tick: 'M5 12.5l4.5 4.5L19 7.5',
  arrow: 'M12 4v15 M6 13.5l6 6 6-6',
  video: 'M3 7h12v10H3z M15 11l6-3v8l-6-3',
  bulb: 'M9 18.5h6 M10 21h4 M12 3a6 6 0 00-3.6 10.8c.6.5 1 1.2 1 2v.2h5.2v-.2c0-.8.4-1.5 1-2A6 6 0 0012 3z',
  mic: 'M12 3a3 3 0 00-3 3v5a3 3 0 006 0V6a3 3 0 00-3-3z M6 11a6 6 0 0012 0 M12 17v4',
  chart: 'M4 20V4 M4 20h16 M8 16v-4 M12 16V8 M16 16v-6',
  folder: 'M3 6h6l2 2h10v11H3z',
  play: 'M8 5l11 7-11 7z',
  clock: 'M12 3a9 9 0 100 18 9 9 0 000-18z M12 7v5l3.2 2',
  lock: 'M6 11h12v9H6z M8.5 11V8a3.5 3.5 0 017 0v3 M12 14.5v2',
  unlock: 'M6 11h12v9H6z M8.5 11V8a3.5 3.5 0 016.800-1.200 M12 14.5v2',
  send: 'M21 3L3 10.500l7 3 3 7z M10 13.500L21 3',
  shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z M8.5 12l2.5 2.5 5-5',
  sliders: 'M4 7h9 M17 7h3 M4 12h3 M11 12h9 M4 17h11 M19 17h1 M13 5v4 M7 10v4 M15 15v4',
  user: 'M12 4a4 4 0 100 8 4 4 0 000-8z M4.5 20c.6-4 3.8-6 7.5-6s6.9 2 7.5 6',
  store: 'M4 9l1.5-5h13L20 9 M4 9v11h16V9 M4 9c0 2 1.6 3 3.3 3S10.700 11 12 9c1.300 2 2.600 3 4.700 3S20 11 20 9 M9.500 20v-5h5v5',
  repeat: 'M17 3l3 3-3 3 M4 11V9a3 3 0 013-3h13 M7 21l-3-3 3-3 M20 13v2a3 3 0 01-3 3H4',
  search: 'M11 4a7 7 0 100 14 7 7 0 000-14z M16.2 16.2L21 21',
  cart: 'M3 4h2.5l2.2 11h10.300L20 7.500H6.200 M9.500 19.500h.01 M17 19.500h.01',
};

export const Ico: React.FC<{n: string; s?: number; c?: string; w?: number; style?: React.CSSProperties}> = ({n, s = 28, c = 'currentColor', w = 1.7, style}) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" style={{display: 'block', flex: 'none', ...style}}>
    {ICONS[n].split(' M').map((d, i) => <path key={i} d={(i ? 'M' : '') + d} />)}
  </svg>
);

// soft entrance: fade and rise, no overshoot
export const rise = (t: number, at: number, d = 0.6, dy = 22): React.CSSProperties => {
  const p = ramp(t, at, d);
  return {opacity: c01(p * 1.5), transform: `translateY(${(1 - p) * dy}px)`};
};

export const Stage: React.FC<{children: React.ReactNode}> = ({children}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: 880, height: 650, fontFamily: UI, color: INK}}>{children}</div>
);

export const Eyebrow: React.FC<{t: number; at?: number; y: number; x?: number; w?: number; align?: 'left' | 'center'; color?: string; children: React.ReactNode}> = ({t, at = 0, y, x = 0, w = 880, align = 'center', color = MUTE, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: align, fontFamily: MONO, fontSize: 19, letterSpacing: '0.2em', textTransform: 'uppercase', color, ...rise(t, at, 0.6, 10)}}>{children}</div>
);

export const Panel: React.FC<{x: number; y: number; w: number; h: number; t: number; at?: number; r?: number; hi?: boolean; dim?: number; children?: React.ReactNode; style?: React.CSSProperties}> = ({x, y, w, h, t, at = 0, r = 30, hi, dim = 1, children, style}) => {
  const p = ramp(t, at, 0.7);
  return (
    <div
      style={{
        position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: r, boxSizing: 'border-box',
        background: hi ? 'linear-gradient(180deg,#171a2e,#0d0f1c)' : 'linear-gradient(180deg,#14161f,#0a0b12)',
        border: `1px solid ${hi ? 'rgba(143,161,255,.42)' : 'rgba(255,255,255,.09)'}`,
        boxShadow: `inset 0 1px 0 rgba(255,255,255,${hi ? 0.1 : 0.06}), 0 34px 60px -26px rgba(0,0,10,.85), 0 0 0 1px rgba(0,0,0,.5)${hi ? ', 0 24px 56px -22px rgba(61,90,254,.55)' : ''}`,
        opacity: c01(p * 1.5) * dim, transform: `translateY(${(1 - p) * 26}px) scale(${0.975 + 0.025 * p})`, transformOrigin: '50% 60%', ...style,
      }}
    >
      {children}
    </div>
  );
};

export const Tile: React.FC<{n: string; s?: number; hi?: boolean; on?: number}> = ({n, s = 72, hi = true, on = 1}) => (
  <div
    style={{
      width: s, height: s, flex: 'none', borderRadius: s * 0.28, display: 'flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box',
      background: hi ? 'linear-gradient(150deg,#5873FF,#3D5AFE 60%,#3149D6)' : 'rgba(255,255,255,.05)',
      border: hi ? '1px solid rgba(255,255,255,.22)' : '1px solid rgba(255,255,255,.1)',
      boxShadow: hi ? 'inset 0 1px 0 rgba(255,255,255,.4), 0 14px 26px -10px rgba(61,90,254,.7)' : 'inset 0 1px 0 rgba(255,255,255,.05)',
      color: hi ? '#fff' : MUTE, opacity: 0.35 + 0.65 * on,
    }}
  >
    <Ico n={n} s={s * 0.46} w={1.8} />
  </div>
);

// Tick badge that draws itself in. p: 0..1
export const Tick: React.FC<{p: number; s?: number; hollow?: boolean}> = ({p, s = 38, hollow}) => (
  <div style={{width: s, height: s, flex: 'none', borderRadius: '50%', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', background: hollow ? 'transparent' : `rgba(61,90,254,${0.25 + 0.75 * c01(p * 2)})`, border: hollow ? '1.5px solid rgba(255,255,255,.18)' : '1px solid rgba(160,175,255,.5)', boxShadow: p > 0.5 ? 'inset 0 1px 0 rgba(255,255,255,.35), 0 8px 18px -8px rgba(61,90,254,.8)' : 'none'}}>
    <svg width={s * 0.52} height={s * 0.52} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" style={{opacity: c01(p * 2 - 0.4)}}>
      <path d="M5 12.5l4.5 4.5L19 7.5" strokeDasharray={20} strokeDashoffset={20 * (1 - c01(p * 1.6 - 0.2))} />
    </svg>
  </div>
);

export const Pill: React.FC<{children: React.ReactNode; s?: number; icon?: string; solid?: boolean; style?: React.CSSProperties}> = ({children, s = 28, icon, solid = true, style}) => (
  <div
    style={{
      display: 'inline-flex', alignItems: 'center', gap: s * 0.38, padding: `${s * 0.42}px ${s * 0.9}px`, borderRadius: 999, fontFamily: UI, fontWeight: 600, fontSize: s, letterSpacing: '-0.01em', whiteSpace: 'nowrap',
      background: solid ? 'linear-gradient(180deg,#5873FF,#3D5AFE)' : 'rgba(255,255,255,.05)', color: '#fff',
      border: solid ? '1px solid rgba(255,255,255,.25)' : '1px solid rgba(255,255,255,.12)',
      boxShadow: solid ? 'inset 0 1px 0 rgba(255,255,255,.4), 0 16px 30px -12px rgba(61,90,254,.75)' : 'inset 0 1px 0 rgba(255,255,255,.05)', ...style,
    }}
  >
    {icon && <Ico n={icon} s={s * 1.05} w={1.9} />}
    {children}
  </div>
);

export const Chip: React.FC<{icon: string; children: React.ReactNode; x: number; y: number; w: number; h?: number; t: number; at: number}> = ({icon, children, x, y, w, h = 64, t, at}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: h * 0.34, display: 'flex', alignItems: 'center', gap: 14, padding: '0 20px', boxSizing: 'border-box', background: 'rgba(255,255,255,.045)', border: '1px solid rgba(255,255,255,.1)', boxShadow: 'inset 0 1px 0 rgba(255,255,255,.05)', ...rise(t, at, 0.55, 14)}}>
    <Ico n={icon} s={26} c={BLUE_HI} />
    <span style={{fontFamily: MONO, fontSize: 22, color: INK, letterSpacing: '-0.01em'}}>{children}</span>
  </div>
);

export const Hair: React.FC<{x: number; y: number; w: number; h?: number; t: number; at: number; d?: number; vertical?: boolean; color?: string}> = ({x, y, w, h = 2, t, at, d = 0.7, vertical, color = 'rgba(143,161,255,.55)'}) => {
  const p = ramp(t, at, d);
  return <div style={{position: 'absolute', left: x, top: y, width: vertical ? h : w * p, height: vertical ? w * p : h, background: color, borderRadius: 2}} />;
};

export const Arrow: React.FC<{x: number; y: number; t: number; at: number; len?: number}> = ({x, y, t, at, len = 40}) => {
  const p = ramp(t, at, 0.6);
  return (
    <svg width={30} height={len + 14} viewBox={`0 0 30 ${len + 14}`} style={{position: 'absolute', left: x - 15, top: y, opacity: c01(p * 2)}}>
      <path d={`M15 2 V${len}`} stroke={BLUE_HI} strokeWidth={2} strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - p)} fill="none" />
      <path d={`M7 ${len - 9} L15 ${len} L23 ${len - 9}`} stroke={BLUE_HI} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={c01(p * 3 - 1.5)} />
    </svg>
  );
};

export const typed = (s: string, t: number, at: number, dur: number) => s.slice(0, Math.floor(c01((t - at) / dur) * s.length));

export const Caret: React.FC<{t: number; h?: number; color?: string}> = ({t, h = 30, color = BLUE_HI}) => (
  <span style={{display: 'inline-block', width: 3, height: h, marginLeft: 4, verticalAlign: -h * 0.18, background: color, opacity: Math.floor(t * 2.4) % 2 === 0 ? 1 : 0.15, borderRadius: 2}} />
);

export const Pointer: React.FC<{x: number; y: number; press?: number; opacity?: number}> = ({x, y, press = 0, opacity = 1}) => (
  <svg width={46} height={56} viewBox="0 0 24 28" style={{position: 'absolute', left: x, top: y, opacity, transform: `scale(${1 - 0.1 * press})`, transformOrigin: '4px 3px', filter: 'drop-shadow(0 8px 10px rgba(0,0,10,.55))'}}>
    <path d="M3 2l15 11.5-6.700 1.200 3.700 7.800-3.200 1.500-3.700-7.800L3 20.500z" fill="#fff" stroke="#0b0c12" strokeWidth={1.4} strokeLinejoin="round" />
  </svg>
);

export const Logo: React.FC<{s?: number; style?: React.CSSProperties}> = ({s = 52, style}) => (
  <Img src={staticFile('a/prompted-symbol.svg')} style={{width: s, height: s, borderRadius: s * 0.27, border: '1px solid rgba(255,255,255,.18)', ...style}} />
);

// Instagram-style comment stack + DM link card (full 1080x1920 frame), parametrised by keyword.
const PPL = (kw: string) => [
  {n: 'ravi.builds', t: '4m', c: kw, l: '11', h1: '#f6b8d8', h2: '#c9a3f5', ring: true},
  {n: 'lucia.makes', t: '3m', c: kw + ' 🙌', l: '8', h1: '#a5dcf8', h2: '#7aa7f5', ring: false},
  {n: 'dan.ships', t: '1m', c: kw, l: '5', h1: '#ffd59e', h2: '#f5a089', ring: true},
  {n: 'sofia.workflows', t: 'now', c: kw + '!', l: '2', h1: '#bfe8c4', h2: '#7fcf9d', ring: false},
];
const popb = (p: number) => {
  const x = c01(p);
  if (x <= 0) return 0;
  const c1 = 1.2, c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
};
export const CommentsDM: React.FC<{t: number; kw: string; link?: string}> = ({t, kw, link = 'Sell your workflow'}) => (
  <>
    {PPL(kw).map((p, i) => {
      const a = i * 0.5, pr = popb((t - a) / 0.5), heart = popb((t - a - 0.6) / 0.35);
      return (
        <div key={p.n} style={{position: 'absolute', left: 90, top: 296 + i * 130, width: 900, height: 118, borderRadius: 48, background: '#fff', boxShadow: '0 26px 60px -20px rgba(0,0,20,.6)', fontFamily: 'Poppins, Inter, sans-serif', display: 'flex', alignItems: 'center', gap: 24, padding: '0 36px', boxSizing: 'border-box', transform: `scale(${0.88 + 0.12 * pr}) translateY(${(1 - pr) * 26}px)`, opacity: c01(pr * 2)}}>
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
      const pr = popb((t - 2.3) / 0.5);
      return (
        <div style={{position: 'absolute', left: 90, top: 836, width: 900, height: 124, borderRadius: 44, background: 'linear-gradient(180deg,#5873FF,#3D5AFE)', color: '#fff', fontFamily: UI, boxSizing: 'border-box', padding: '0 36px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', transform: `scale(${pr})`, opacity: c01(pr * 2), boxShadow: 'inset 0 1px 0 rgba(255,255,255,.4), 0 28px 60px -20px rgba(61,90,254,.7)'}}>
          <div style={{fontSize: 36, fontWeight: 600}}><span style={{opacity: 0.6, marginRight: 10}}>✓✓</span>Here is your link</div>
          <div style={{background: '#fff', color: '#111', borderRadius: 24, padding: '14px 22px', fontWeight: 700, fontSize: 30}}>{link}</div>
        </div>
      );
    })()}
  </>
);

// "You should DM us" card: logo with sending badge, pulse rings, words rise in, light sweep. Everything centred as one group.
export const DmCard: React.FC<{x: number; y: number; w: number; h: number; t: number; at?: number; eyebrow: string}> = ({x, y, w, h, t, at = 0, eyebrow}) => {
  const L = Math.round(h * 0.54), F = Math.round(h * 0.34);
  const words = ['You', 'should', 'DM', 'us'];
  const pb = back(ramp(t, at + 0.7, 0.45));
  const sweep = c01((t - at - 1.1) / 1.1);
  const ringOn = c01((t - at - 0.4) / 0.3);
  return (
    <Panel x={x} y={y} w={w} h={h} t={t} at={at} hi r={32}>
      <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 36}}>
        <div style={{position: 'relative', width: L, height: L, flex: 'none'}}>
          {[0, 1].map((k) => {
            const ph = ((t - at - 0.5) * 0.55 + k * 0.5) % 1;
            return <div key={k} style={{position: 'absolute', inset: -6, borderRadius: L * 0.34, border: '1.5px solid rgba(143,161,255,.55)', opacity: ringOn * (1 - ph) * 0.55, transform: `scale(${1 + ph * 0.55})`}} />;
          })}
          <Logo s={L} style={{boxShadow: '0 18px 40px -14px rgba(61,90,254,.8), 0 0 0 1px rgba(143,161,255,.35)', ...rise(t, at + 0.2, 0.5, 10)}} />
          <div style={{position: 'absolute', right: -14, bottom: -12, width: Math.round(L * 0.44), height: Math.round(L * 0.44), borderRadius: '50%', background: 'linear-gradient(160deg,#6E86FF,#3D5AFE)', border: '1.5px solid rgba(255,255,255,.4)', boxShadow: '0 10px 20px -6px rgba(61,90,254,.9)', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `translate(${(1 - pb) * -70}px, ${(1 - pb) * 46}px) scale(${0.4 + 0.6 * pb}) rotate(${(1 - pb) * -30}deg)`, opacity: c01(pb * 3)}}>
            <Ico n="send" s={Math.round(L * 0.24)} c="#fff" w={2} />
          </div>
        </div>
        <div style={{width: 1, height: L * 0.92, flex: 'none', background: 'linear-gradient(180deg,transparent,rgba(143,161,255,.55),transparent)', opacity: c01((t - at - 0.3) / 0.4)}} />
        <div>
          <div style={{fontFamily: MONO, fontSize: 16, letterSpacing: '0.22em', color: MUTE, ...rise(t, at + 0.35, 0.5, 8)}}>{eyebrow}</div>
          <div style={{display: 'flex', gap: F * 0.26, fontSize: F, fontWeight: 680, letterSpacing: '-0.035em', marginTop: 8, lineHeight: 1}}>
            {words.map((wd, i) => <span key={wd} style={{color: wd === 'DM' ? BLUE_HI : INK, ...rise(t, at + 0.5 + i * 0.13, 0.45, 14)}}>{wd}</span>)}
          </div>
        </div>
      </div>
      <div style={{position: 'absolute', inset: 0, borderRadius: 32, overflow: 'hidden', pointerEvents: 'none'}}>
        <div style={{position: 'absolute', top: 0, bottom: 0, width: 220, left: -220 + sweep * (w + 440), background: 'linear-gradient(100deg,transparent,rgba(160,178,255,.16),transparent)', opacity: sweep > 0 && sweep < 1 ? 1 : 0}} />
      </div>
    </Panel>
  );
};

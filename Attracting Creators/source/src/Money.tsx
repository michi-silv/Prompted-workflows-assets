import React from 'react';
import {c01, ramp} from './Elements';
import {BLUE, BLUE_HI, DIM, Ico, INK, Logo, MONO, MUTE, Panel, Pill, Stage, Tick, Tile, rise} from './Lux';

// Sales visuals: payment notification, earnings counter, sparkline chart, activity rows. Illustrative figures only.

export const GRN = '#35D98B';
export const GRN_D = '#17A25F';
const GLOW = '0 0 42px rgba(53,217,139,.5)';
const fmt = (n: number) => n.toLocaleString('en-US');
const NUM: React.CSSProperties = {fontVariantNumeric: 'tabular-nums', letterSpacing: '-0.04em'};

export const SaleNote: React.FC<{amount: string; ago: string; x?: number; y: number; w?: number; t: number; at: number; fade?: number}> = ({amount, ago, x = 30, y, w = 820, t, at, fade = 1}) => (
  <Panel x={x} y={y} w={w} h={96} t={t} at={at} r={28} dim={fade}>
    <div style={{position: 'absolute', left: 24, top: 22}}><Logo s={52} /></div>
    <div style={{position: 'absolute', left: 98, top: 14, display: 'flex', gap: 12, alignItems: 'baseline', fontFamily: MONO, fontSize: 16, letterSpacing: '0.2em', color: MUTE}}>PROMPTED</div>
    <div style={{position: 'absolute', left: 98, top: 42, fontSize: 28, fontWeight: 560, letterSpacing: '-0.02em', color: INK}}>You received a payment of <b style={{fontWeight: 750, color: GRN, textShadow: '0 0 22px rgba(53,217,139,.55)', ...NUM}}>{amount}</b></div>
    <div style={{position: 'absolute', right: 26, top: 16, fontFamily: MONO, fontSize: 17, color: DIM}}>{ago}</div>
  </Panel>
);

// Deterministic earnings curve
const PTS = [0.18, 0.26, 0.22, 0.34, 0.3, 0.42, 0.38, 0.52, 0.47, 0.6, 0.56, 0.7, 0.66, 0.78, 0.74, 0.9];
export const Spark: React.FC<{w: number; h: number; t: number; at: number; dur?: number; showDot?: boolean}> = ({w, h, t, at, dur = 1.4, showDot = true}) => {
  const p = ramp(t, at, dur);
  const pts = PTS.map((v, i) => [(i / (PTS.length - 1)) * w, h - v * h * 0.92 - 6]);
  const d = pts.map((q, i) => `${i ? 'L' : 'M'}${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join(' ');
  const idx = p * (PTS.length - 1), i0 = Math.floor(idx), i1 = Math.min(PTS.length - 1, i0 + 1), f = idx - i0;
  const dot = [pts[i0][0] + (pts[i1][0] - pts[i0][0]) * f, pts[i0][1] + (pts[i1][1] - pts[i0][1]) * f];
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{display: 'block', overflow: 'visible'}}>
      <defs>
        <linearGradient id="sp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={GRN} stopOpacity=".38" /><stop offset="1" stopColor={GRN} stopOpacity="0" /></linearGradient>
        <clipPath id="spc"><rect x={0} y={-10} width={w * p} height={h + 20} /></clipPath>
      </defs>
      {[0.25, 0.5, 0.75].map((g) => <line key={g} x1={0} x2={w} y1={h * g} y2={h * g} stroke="rgba(255,255,255,.06)" strokeWidth={1} />)}
      <g clipPath="url(#spc)">
        <path d={`${d} L${w} ${h} L0 ${h} Z`} fill="url(#sp)" />
        <path d={d} fill="none" stroke={GRN} strokeWidth={3.5} strokeLinejoin="round" strokeLinecap="round" style={{filter: 'drop-shadow(0 0 8px rgba(53,217,139,.7))'}} />
      </g>
      {showDot && p > 0.02 && <circle cx={dot[0]} cy={dot[1]} r={8} fill="#fff" stroke={GRN} strokeWidth={3.5} />}
    </svg>
  );
};

export const Count: React.FC<{to: number; t: number; at: number; dur?: number; prefix?: string; size?: number}> = ({to, t, at, dur = 1.6, prefix = '€', size = 84}) => (
  <div style={{fontSize: size, fontWeight: 700, lineHeight: 1, color: '#EFFFF7', textShadow: '0 0 46px rgba(53,217,139,.55)', ...NUM}}>{prefix}{fmt(Math.round(to * ramp(t, at, dur)))}</div>
);

export const Example: React.FC<{t: number; at: number; x?: number; y: number}> = ({t, at, x = 0, y}) => (
  <div style={{position: 'absolute', left: x, top: y, fontFamily: MONO, fontSize: 14, letterSpacing: '0.18em', color: DIM, ...rise(t, at, 0.4, 4)}}>EXAMPLE</div>
);

// Row 7 scene 4: three sale notifications, then a compact earnings card.
export const PaidSales7: React.FC<{t: number}> = ({t}) => {
  const amt = ['$24.00', '$38.00', '$46.00'], ago = ['now', '2m ago', '9m ago'];
  return (
    <Stage>
      {amt.map((a, i) => <SaleNote key={a} amount={a} ago={ago[i]} y={i * 106} t={t} at={0.1 + i * 0.3} />)}
      <Panel x={30} y={338} w={820} h={298} t={t} at={1.0} hi r={34}>
        <div style={{position: 'absolute', left: 36, top: 30, fontFamily: MONO, fontSize: 18, letterSpacing: '0.2em', color: MUTE}}>EARNINGS</div>
        <div style={{position: 'absolute', left: 36, top: 66}}><Count to={2500} t={t} at={1.2} dur={1.3} /></div>
        <div style={{position: 'absolute', right: 36, top: 30, display: 'flex', gap: 8}}>
          {['1W', '1M', '1Y'].map((l, i) => <span key={l} style={{padding: '7px 16px', borderRadius: 12, fontFamily: MONO, fontSize: 16, color: i === 1 ? '#fff' : MUTE, background: i === 1 ? 'linear-gradient(180deg,#5873FF,#3D5AFE)' : 'rgba(255,255,255,.05)', border: '1px solid rgba(255,255,255,.1)'}}>{l}</span>)}
        </div>
        <div style={{position: 'absolute', left: 36, top: 168}}><Spark w={748} h={96} t={t} at={1.3} dur={1.3} /></div>
        <Example t={t} at={1.6} x={36} y={272} />
      </Panel>
    </Stage>
  );
};

// Row 8 scene 5: full earnings dashboard with activity.
export const Earnings8: React.FC<{t: number}> = ({t}) => {
  const rows: [string, string, string][] = [['New sale', 'Dec 12', '$24.00'], ['New sale', 'Dec 11', '$38.00'], ['New sale', 'Dec 9', '$46.00']];
  return (
    <Stage>
      <Panel x={30} y={0} w={820} h={636} t={t} at={0.1} r={36}>
        <div style={{position: 'absolute', left: 36, top: 26, fontSize: 38, fontWeight: 650, letterSpacing: '-0.03em'}}>Earnings</div>
        <div style={{position: 'absolute', right: 36, top: 30, display: 'flex', gap: 8}}>
          {['All', '1W', '1M', '1Y'].map((l, i) => <span key={l} style={{padding: '8px 18px', borderRadius: 12, fontFamily: MONO, fontSize: 17, color: i === 2 ? '#fff' : MUTE, background: i === 2 ? 'linear-gradient(180deg,#5873FF,#3D5AFE)' : 'rgba(255,255,255,.05)', border: '1px solid rgba(255,255,255,.1)', ...rise(t, 0.3 + i * 0.08, 0.4, 6)}}>{l}</span>)}
        </div>
        <div style={{position: 'absolute', left: 36, top: 100, fontFamily: MONO, fontSize: 17, letterSpacing: '0.2em', color: MUTE, ...rise(t, 0.3, 0.4, 6)}}>THIS MONTH</div>
        <div style={{position: 'absolute', left: 36, top: 134}}><Count to={1700} t={t} at={0.4} dur={1.3} size={92} /></div>
        <div style={{position: 'absolute', left: 36, top: 252}}><Spark w={748} h={130} t={t} at={0.5} dur={1.5} /></div>
        <div style={{position: 'absolute', left: 36, top: 412, fontFamily: MONO, fontSize: 17, letterSpacing: '0.2em', color: MUTE, ...rise(t, 1.5, 0.4, 6)}}>ACTIVITY</div>
        {rows.map(([n, d, a], i) => (
          <div key={a} style={{position: 'absolute', left: 36, top: 448 + i * 62, width: 748, height: 56, display: 'flex', alignItems: 'center', gap: 18, borderTop: '1px solid rgba(255,255,255,.07)', ...rise(t, 1.7 + i * 0.3, 0.4, 10)}}>
            <Tile n="cart" s={38} hi={i === 0} />
            <div style={{flex: 1}}><span style={{fontSize: 25, fontWeight: 600, letterSpacing: '-0.02em'}}>{n}</span><span style={{fontFamily: MONO, fontSize: 16, color: DIM, marginLeft: 16}}>{d}</span></div>
            <div style={{fontSize: 30, fontWeight: 750, color: GRN, textShadow: '0 0 18px rgba(53,217,139,.45)', ...NUM}}>+{a}</div>
            <div style={{width: 30, height: 30, borderRadius: 15, background: 'rgba(53,217,139,.2)', border: '1px solid rgba(53,217,139,.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: ramp(t, 2.0 + i * 0.3, 0.4)}}><Ico n="tick" s={18} c={GRN} w={3} /></div>
          </div>
        ))}
      </Panel>
      <Example t={t} at={1} x={730} y={103} />
    </Stage>
  );
};

// Falling banknotes: stylised notes in Prompted Blue (no real currency design), tumbling in 3D from the top of the frame.
const R = (n: number) => {
  const x = Math.sin(n * 91.7 + 12.3) * 43758.5453;
  return x - Math.floor(x);
};
const Bill: React.FC<{w: number; hi?: boolean}> = ({w}) => {
  const h = w * 0.47;
  return (
    <div style={{position: 'relative', width: w, height: h, borderRadius: w * 0.04, boxSizing: 'border-box', background: 'linear-gradient(135deg,#0c5a37,#1fa463 52%,#6fe3a8)', border: '1px solid rgba(220,255,236,.6)', boxShadow: '0 18px 30px -14px rgba(0,20,10,.7), 0 0 34px -6px rgba(53,217,139,.55), inset 0 1px 0 rgba(255,255,255,.35)', overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: w * 0.035, borderRadius: w * 0.02, border: '1px solid rgba(255,255,255,.4)', background: 'repeating-linear-gradient(115deg, rgba(255,255,255,.1) 0 2px, transparent 2px 8px)'}} />
      <div style={{position: 'absolute', left: w / 2 - h * 0.3, top: h / 2 - h * 0.3, width: h * 0.6, height: h * 0.6, borderRadius: '50%', boxSizing: 'border-box', border: '1.5px solid rgba(255,255,255,.7)', background: 'radial-gradient(circle at 35% 30%, rgba(255,255,255,.3), rgba(255,255,255,.05))', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255,255,255,.95)', fontFamily: '"Bricolage Grotesque", Inter, sans-serif', fontWeight: 800, fontSize: h * 0.34}}>$</div>
      {[[0.08, 0.1], [0.84, 0.1], [0.08, 0.72], [0.84, 0.72]].map(([a, b], i) => <div key={i} style={{position: 'absolute', left: w * a, top: h * b, color: 'rgba(255,255,255,.85)', fontFamily: '"Bricolage Grotesque", Inter, sans-serif', fontWeight: 800, fontSize: h * 0.17}}>$</div>)}
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(115deg, rgba(255,255,255,.22), transparent 38%)'}} />
    </div>
  );
};

export const MoneyRain: React.FC<{t: number; count?: number; start?: number; edge?: boolean}> = ({t, count = 26, start = 0.3, edge}) => (
  <div style={{position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', perspective: 1400}}>
    {Array.from({length: count}).map((_, i) => {
      const d = 0.62 + R(i + 1) * 0.7;
      const delay = start + R(i + 40) * 2.4;
      const age = t - delay;
      if (age < 0) return null;
      const w = (edge ? 250 : 205) * d, speed = 430 + 330 * d;
      const x0 = edge ? (i % 2 ? -70 + R(i + 7) * 90 : 930 + R(i + 7) * 120) : -60 + R(i + 7) * 1060;
      const y = -140 + age * speed;
      const x = x0 + Math.sin(age * (1.2 + R(i + 3)) + i) * 38;
      const fade = c01(y / 160) * (1 - c01((y - 1180) / 300));
      if (fade <= 0) return null;
      const blur = edge ? 2.5 : d > 1.18 ? 3 : d < 0.72 ? 1.6 : 0;
      return (
        <div key={i} style={{position: 'absolute', left: x, top: y, opacity: fade * (0.5 + 0.45 * d), filter: blur ? `blur(${blur}px)` : undefined, transform: `rotateZ(${(R(i + 11) - 0.5) * 110 + 30 * Math.sin(age * 1.3 + i)}deg) rotateX(${58 * Math.sin(age * (1.6 + R(i + 9)) + i)}deg) rotateY(${42 * Math.sin(age * (1.2 + R(i + 4)) + i * 2)}deg)`, zIndex: Math.round(d * 10)}}>
          {i % 3 === 1 ? <div style={{fontFamily: '"Bricolage Grotesque", Inter, sans-serif', fontWeight: 800, fontSize: w * 0.62, lineHeight: 1, color: GRN, textShadow: '0 0 30px rgba(53,217,139,.8), 0 4px 0 rgba(0,60,30,.5)'}}>$</div> : <Bill w={w} />}
        </div>
      );
    })}
  </div>
);

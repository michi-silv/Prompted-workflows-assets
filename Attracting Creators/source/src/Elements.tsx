import React from 'react';
import {Easing, Img, staticFile} from 'remotion';

// Story elements rebuilt as live, animated components with NO slide background: every piece has its own edge and floats on the reel background.
export const BLUE = '#3D5AFE';
export const BLUE2 = '#4c5cf0';
export const SOFT = '#7c8cff';
const MONO = '"JetBrains Mono", Menlo, monospace';
const FONT = 'Inter, Helvetica, Arial, sans-serif';

export const c01 = (x: number) => Math.max(0, Math.min(1, x));
export const eo = Easing.bezier(0.16, 1, 0.3, 1);
export const ramp = (t: number, a: number, d: number) => eo(c01((t - a) / d));
export const back = (p: number) => {
  const x = c01(p);
  if (x <= 0) return 0;
  const c1 = 1.70158, c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
};
const rnd = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

const PANEL: React.CSSProperties = {
  position: 'absolute',
  borderRadius: 36,
  background: 'linear-gradient(180deg,#11121f,#0b0c16)',
  border: '1.5px solid rgba(160,175,255,.16)',
  boxShadow: '0 30px 80px rgba(0,0,12,.6), 0 0 70px rgba(61,90,254,.22)',
  fontFamily: FONT,
  color: '#fff',
};

// Place an element that is designed at native size w x h, scaled and positioned on the 1080x1920 frame.
export const Fit: React.FC<{w: number; h: number; scale: number; left?: number; top: number; children: React.ReactNode; opacity?: number; dy?: number}> = ({
  w, h, scale, left, top, children, opacity = 1, dy = 0,
}) => {
  const l = left === undefined ? (1080 - w * scale) / 2 : left;
  return (
    <div style={{position: 'absolute', left: l, top: top + dy, width: w * scale, height: h * scale, opacity}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: w, height: h, transform: `scale(${scale})`, transformOrigin: '0 0'}}>{children}</div>
    </div>
  );
};

export const Icon: React.FC<{name: string; size?: number; color?: string; sw?: number}> = ({name, size = 28, color = 'currentColor', sw = 1.8}) => {
  const p: Record<string, React.ReactNode> = {
    sparkle: <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" />,
    search: <><circle cx="11" cy="11" r="6" /><path d="M16 16l5 5" /></>,
    tag: <><path d="M3 12V4h8l10 10-8 8z" /><circle cx="7.5" cy="8.5" r="1" /></>,
    image: <><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="9" cy="10" r="1.8" /><path d="M21 16l-5-5-9 9" /></>,
    scissors: <><circle cx="6" cy="6" r="2.5" /><circle cx="6" cy="18" r="2.5" /><path d="M8 8l12 10M8 16L20 6" /></>,
    video: <><rect x="2" y="6" width="14" height="12" rx="2" /><path d="M16 10l6-3v10l-6-3z" /></>,
    sliders: <><path d="M4 6h8M16 6h4M4 12h3M11 12h9M4 18h11M19 18h1" /><circle cx="14" cy="6" r="2" /><circle cx="9" cy="12" r="2" /><circle cx="17" cy="18" r="2" /></>,
    doc: <><path d="M7 3h8l4 4v14H7z" /><path d="M10 12h6M10 16h6" /></>,
    bolt: <path d="M13 2L5 14h6l-1 8 8-12h-6z" />,
    check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
    bell: <><path d="M6 16V11a6 6 0 0112 0v5l2 2H4z" /><path d="M10 21h4" /></>,
    thumb: <><path d="M7 11v9H4v-9z" /><path d="M7 11l4-7c1.5 0 2.5 1 2.2 2.6L12.8 9H19a2 2 0 011.9 2.6l-2 7A2 2 0 0117 20H7" /></>,
    play: <path d="M8 5l12 7-12 7z" />,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    bellO: <><path d="M6 16V11a6 6 0 0112 0v5l2 2H4z" /><path d="M10 21h4" /></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></>,
    list: <path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01" />,
    star: <path d="M12 3l2.8 5.8 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.3l1-6.2L3 9.7l6.2-.9z" />,
    shield: <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
      {p[name]}
    </svg>
  );
};

const Mono: React.FC<{children: React.ReactNode; size?: number; color?: string; style?: React.CSSProperties}> = ({children, size = 22, color = '#9aa3c7', style}) => (
  <div style={{fontFamily: MONO, fontSize: size, letterSpacing: '.16em', color, ...style}}>{children}</div>
);

// ------------------------------------------------------------------ OPENING: the channel grows
const fmtSubs = (n: number) => (n < 1000 ? `${Math.round(n)}` : `${(n / 1000).toFixed(1)}K`);
const END_SUBS = 12400;
export const GrowthOpening: React.FC<{t: number}> = ({t}) => {
  const enter = ramp(t, 0, 0.6);
  const grow = c01((t - 0.5) / 4.2); // growth progress 0..1
  const K = 4.6;
  const ex = (x: number) => (Math.exp(K * x) - 1) / (Math.exp(K) - 1);
  const subs = 40 + (END_SUBS - 40) * ex(grow);
  // chart
  const CW = 812, CH = 300;
  const N = 70;
  let line = '';
  let area = '';
  const upto = Math.max(1, Math.floor(N * grow));
  for (let i = 0; i <= upto; i++) {
    const x = (i / N) * CW;
    const y = CH - CH * 0.94 * ex(i / N);
    line += `${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)} `;
  }
  const lx = (upto / N) * CW;
  const ly = CH - CH * 0.94 * ex(upto / N);
  area = `${line} L${lx.toFixed(1)} ${CH} L0 ${CH} Z`;
  const pulse = 1 + 0.25 * Math.sin(t * 7);
  const chips = [
    {a: 1.2, label: '+1 subscriber', icon: 'bell'},
    {a: 1.9, label: '+128 views', icon: 'play'},
    {a: 2.5, label: 'New like', icon: 'thumb'},
    {a: 3.1, label: '+1.2K subscribers', icon: 'bell'},
    {a: 3.7, label: 'New video live', icon: 'video'},
    {a: 4.3, label: '+4.8K subscribers', icon: 'bell'},
  ];
  return (
    <>
      {/* header: the channel */}
      <div style={{...PANEL, left: 100, top: 300 + (1 - enter) * 40, width: 880, height: 290, opacity: enter}}>
        <div style={{position: 'absolute', left: 24, top: 24, width: 832, height: 104, borderRadius: 22, overflow: 'hidden', background: 'linear-gradient(100deg,#2a38c8,#4b63ff 55%,#2a37b8)'}}>
          <div style={{position: 'absolute', top: 0, bottom: 0, width: 160, left: -160 + ((t * 420) % 1100), background: 'linear-gradient(100deg,transparent,rgba(255,255,255,.28),transparent)', transform: 'skewX(-18deg)'}} />
        </div>
        <div style={{position: 'absolute', left: 36, top: 82, width: 104, height: 104, borderRadius: 52, background: BLUE2, border: '8px solid #0d0e19', boxShadow: `0 0 ${24 * pulse}px rgba(76,92,240,.75)`}}>
          <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Icon name="play" size={40} color="#fff" sw={2.2} /></div>
        </div>
        <div style={{position: 'absolute', left: 164, top: 142, fontSize: 40, fontWeight: 700}}>Your channel</div>
        <div style={{position: 'absolute', left: 164, top: 194, fontSize: 28, color: '#aab0cf'}}>@your.channel</div>
        <div style={{position: 'absolute', right: 34, top: 132, textAlign: 'right', fontSize: 84, fontWeight: 800, letterSpacing: -2, lineHeight: 1, color: '#fff', textShadow: '0 0 30px rgba(124,140,255,.7)', fontVariantNumeric: 'tabular-nums'}}>{fmtSubs(subs)}<div style={{fontSize: 24, fontWeight: 500, letterSpacing: 0, color: '#aab0cf', textShadow: 'none', marginTop: 4}}>subscribers</div></div>
      </div>
      {/* chart: exponential growth */}
      <div style={{...PANEL, left: 100, top: 616 + (1 - ramp(t, 0.25, 0.6)) * 40, width: 880, height: 420, opacity: ramp(t, 0.25, 0.6)}}>
        <Mono style={{position: 'absolute', left: 34, top: 28}}>SUBSCRIBERS · GROWTH</Mono>
        <div style={{position: 'absolute', right: 34, top: 20, padding: '6px 18px', borderRadius: 24, background: 'rgba(61,90,254,.28)', border: '1px solid rgba(124,140,255,.5)', fontSize: 26, fontWeight: 600, color: '#cdd4ff', opacity: ramp(t, 1.0, 0.4)}}>x10 in weeks</div>
        <svg width={CW} height={CH + 8} style={{position: 'absolute', left: 34, top: 84, overflow: 'visible'}}>
          <defs>
            <linearGradient id="gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5b73ff" stopOpacity=".55" /><stop offset="1" stopColor="#5b73ff" stopOpacity="0" /></linearGradient>
            <linearGradient id="gl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#4b63ff" /><stop offset="1" stopColor="#bcc6ff" /></linearGradient>
          </defs>
          {[0, 1, 2, 3].map((i) => <line key={i} x1="0" x2={CW} y1={(CH / 4) * i + 10} y2={(CH / 4) * i + 10} stroke="rgba(255,255,255,.07)" />)}
          <path d={area} fill="url(#gr)" />
          <path d={line} fill="none" stroke="url(#gl)" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" style={{filter: 'drop-shadow(0 0 14px rgba(124,140,255,.9))'}} />
          <circle cx={lx} cy={ly} r={14 * pulse} fill="#fff" style={{filter: 'drop-shadow(0 0 18px rgba(160,175,255,1))'}} />
          <circle cx={lx} cy={ly} r={34 * pulse} fill="none" stroke="rgba(160,175,255,.4)" strokeWidth="3" />
        </svg>
      </div>
      {/* floating activity chips */}
      {chips.map((c, i) => {
        const p = c01((t - c.a) / 1.3);
        if (p <= 0 || p >= 1) return null;
        const gx = c01((c.a - 0.5) / 4.2);
        const cxp = 134 + gx * CW;
        const cyp = 700 + CH - CH * 0.94 * ex(gx);
        const o = Math.min(1, p * 6) * (1 - c01((p - 0.7) / 0.3));
        void cxp; const left = i % 2 === 0 ? 130 : 520;
        return (
          <div key={i} style={{position: 'absolute', left, top: cyp - 110 - p * 70, opacity: o, transform: `scale(${0.8 + 0.2 * back(p * 4)})`, display: 'flex', alignItems: 'center', gap: 12, padding: '12px 22px', borderRadius: 40, background: 'rgba(18,20,40,.94)', border: '1.5px solid rgba(160,175,255,.45)', boxShadow: '0 12px 40px rgba(0,0,0,.5), 0 0 30px rgba(61,90,254,.35)', fontFamily: FONT, fontSize: 28, fontWeight: 600, color: '#fff', whiteSpace: 'nowrap'}}>
            <span style={{color: '#8ea0ff', display: 'flex'}}><Icon name={c.icon} size={30} /></span>
            {c.label}
          </div>
        );
      })}
    </>
  );
};

// ------------------------------------------------------------------ week calendar (the problem)
export const WeekCard: React.FC<{t: number}> = ({t}) => {
  const enter = ramp(t, 0, 0.5);
  const rows = ['WORK', 'MEETINGS', 'FAMILY', 'ERRANDS'];
  const hrs = Math.max(0, Math.round(6 * (1 - c01((t - 0.3) / 2.1))));
  const pill = (i: number, icon: string, label: string, x: number, y: number) => {
    const p = back((t - (2.4 + i * 0.22)) / 0.4);
    return (
      <div key={label} style={{position: 'absolute', left: x, top: y, transform: `scale(${p})`, transformOrigin: 'left center', opacity: c01(p * 2), display: 'flex', alignItems: 'center', gap: 10, padding: '10px 22px', borderRadius: 30, background: 'rgba(120,40,50,.35)', border: '1.5px solid rgba(255,107,115,.55)', color: '#ff9aa0', fontSize: 28, fontWeight: 500}}>
        <Icon name={icon} size={26} />{label}
      </div>
    );
  };
  return (
    <div style={{...PANEL, left: 0, top: 0, width: 860, height: 510, opacity: enter, transform: `translateY(${(1 - enter) * 40}px)`}}>
      <Mono style={{position: 'absolute', left: 34, top: 28}}>YOUR WEEK</Mono>
      <div style={{position: 'absolute', right: 34, top: 20, display: 'flex', alignItems: 'center', gap: 10, fontSize: 34, color: '#ff7a82', fontWeight: 500}}>
        <Icon name="clock" size={32} />{hrs} h for your channel
      </div>
      {['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'].map((d, i) => (
        <Mono key={d} size={15} style={{position: 'absolute', left: 170 + i * 99 + 28, top: 76, letterSpacing: '.1em'}}>{d}</Mono>
      ))}
      {rows.map((r, ri) => (
        <React.Fragment key={r}>
          <Mono size={15} style={{position: 'absolute', left: 34, top: 126 + ri * 62, letterSpacing: '.1em'}}>{r}</Mono>
          {Array.from({length: 7}).map((_, ci) => {
            const a = 0.35 + ri * 0.55 + ci * 0.045;
            const p = ramp(t, a, 0.3);
            const meet = ri === 1;
            return <div key={ci} style={{position: 'absolute', left: 170 + ci * 99, top: 112 + ri * 62, width: 86, height: 48, borderRadius: 12, background: meet ? '#4a53ad' : '#2a2b38', opacity: p, transform: `scale(${0.6 + 0.4 * p})`}} />;
          })}
        </React.Fragment>
      ))}
      {pill(0, 'bellO', 'Deadline tomorrow', 34, 372)}
      {pill(1, 'mail', '12 unread', 400, 372)}
      {pill(2, 'list', '47 tasks pending', 34, 440)}
    </div>
  );
};

// ------------------------------------------------------------------ "Meet the workflow" + a video editor that cuts and tightens the raw take
const CONF = ['#4b63ff', '#ffffff', '#ffd23f', '#2fd68b', '#ff6fb0', '#8fa0ff'];
export const MeetPill: React.FC<{t: number}> = ({t}) => {
  const enter = back((t - 0.05) / 0.5);
  return (
    <>
      <div style={{...PANEL, left: 0, top: 0, width: 860, height: 170, borderRadius: 85, transform: `scale(${0.85 + 0.15 * enter})`, opacity: c01(enter * 2), display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontSize: 52, fontWeight: 700, lineHeight: 1.08, boxShadow: '0 30px 80px rgba(0,0,12,.6), 0 0 90px rgba(61,90,254,.5)'}}>
        <div style={{position: 'absolute', left: 38, top: 62, color: '#8a96ff', transform: `rotate(${t * 90}deg)`}}><Icon name="sparkle" size={46} /></div>
        <div style={{position: 'absolute', right: 38, top: 62, color: '#8a96ff', transform: `rotate(${-t * 90}deg)`}}><Icon name="sparkle" size={46} /></div>
        <div>Meet the <span style={{color: SOFT}}>YouTube Video</span><br /><span style={{color: SOFT}}>Editing Workflow</span></div>
      </div>
      {Array.from({length: 34}).map((_, i) => {
        const a = 0.3, p = c01((t - a) / 1.5);
        if (p <= 0 || p >= 1) return null;
        const ang = rnd(i) * Math.PI * 2, sp = 180 + rnd(i + 50) * 340;
        const x = 430 + Math.cos(ang) * sp * p;
        const y = 85 + Math.sin(ang) * sp * p * 0.8 + 520 * p * p * 0.5;
        return <div key={i} style={{position: 'absolute', left: x, top: y, width: 14, height: 22, background: CONF[i % CONF.length], opacity: 1 - c01((p - 0.6) / 0.4), transform: `rotate(${rnd(i + 9) * 360 + p * 540}deg)`}} />;
      })}
    </>
  );
};

type Seg = {x0: number; w: number; x1: number; keep: boolean; col: string};
const SEGS: Seg[] = [
  {x0: 0, w: 170, x1: 0, keep: true, col: '#4b63ff'},
  {x0: 170, w: 70, x1: 170, keep: false, col: '#2b3166'},
  {x0: 240, w: 280, x1: 170, keep: true, col: '#6b7dff'},
  {x0: 520, w: 70, x1: 450, keep: false, col: '#2b3166'},
  {x0: 590, w: 234, x1: 450, keep: true, col: '#3f55e6'},
];
export const EditorTimeline: React.FC<{t: number}> = ({t}) => {
  const enter = ramp(t, 0, 0.5);
  const cutXs = [170, 240, 520, 590];
  const tl = 28; // timeline left padding
  const bars = 64;
  const finalEnd = 684;
  const play = c01((t - 3.4) / 1.4);
  const ph = play * finalEnd;
  const done = t > 4.7;
  return (
    <div style={{...PANEL, left: 0, top: 0, width: 880, height: 560, opacity: enter, transform: `translateY(${(1 - enter) * 40}px)`}}>
      {/* title bar */}
      <div style={{position: 'absolute', left: 28, top: 22, display: 'flex', gap: 10}}>
        {['#ff6b73', '#ffd23f', '#2fd68b'].map((c) => <div key={c} style={{width: 14, height: 14, borderRadius: 7, background: c}} />)}
      </div>
      <Mono size={20} style={{position: 'absolute', left: 120, top: 18}}>VIDEO EDITING WORKFLOW</Mono>
      <div style={{position: 'absolute', right: 28, top: 14, padding: '6px 16px', borderRadius: 20, background: 'rgba(61,90,254,.3)', border: '1px solid rgba(124,140,255,.6)', fontSize: 22, fontWeight: 700, color: '#cdd4ff', opacity: 0.7 + 0.3 * Math.sin(t * 6)}}>AUTO</div>
      {/* preview */}
      <div style={{position: 'absolute', left: 28, top: 64, width: 824, height: 200, borderRadius: 20, overflow: 'hidden', background: 'linear-gradient(135deg,#1a2266,#0d1030 70%)'}}>
        <div style={{position: 'absolute', inset: 0, background: `radial-gradient(circle at ${30 + 40 * Math.sin(t * 0.8)}% 50%, rgba(91,115,255,.45), transparent 60%)`}} />
        <div style={{position: 'absolute', left: 372, top: 50, width: 100, height: 100, borderRadius: 50, background: 'rgba(255,255,255,.14)', border: '2px solid rgba(255,255,255,.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 + 0.06 * Math.sin(t * 5)})`}}>
          <Icon name="play" size={44} color="#fff" sw={2} />
        </div>
        <div style={{position: 'absolute', left: 20, bottom: 16, padding: '6px 16px', borderRadius: 14, background: done ? '#2fd68b' : 'rgba(255,255,255,.16)', color: done ? '#04210f' : '#fff', fontSize: 24, fontWeight: 700}}>
          {done ? '✓ Final cut' : t < 2.9 ? 'Raw take · 12 min' : 'Cutting...'}
        </div>
      </div>
      {/* ruler */}
      {Array.from({length: 42}).map((_, i) => <div key={i} style={{position: 'absolute', left: tl + i * 20, top: 292, width: 2, height: i % 5 === 0 ? 14 : 7, background: 'rgba(255,255,255,.22)'}} />)}
      {/* V1: the raw clip that gets cut */}
      <Mono size={13} style={{position: 'absolute', left: tl, top: 314, letterSpacing: '.1em'}}>VIDEO</Mono>
      {SEGS.map((s, i) => {
        const appear = ramp(t, 0.2 + i * 0.06, 0.4);
        const gone = !s.keep ? c01((t - 2.0) / 0.4) : 0;
        const slide = s.keep ? ramp(t, 2.3, 0.6) : 0;
        const x = s.x0 + (s.x1 - s.x0) * slide;
        const gap = s.keep ? 0 : 0;
        const cutShift = (ci: number) => (t > 1.0 + ci * 0.3 ? 4 : 0);
        void cutShift;
        const nCutsBefore = cutXs.filter((cx, ci) => cx <= s.x0 && t > 0.9 + ci * 0.3).length;
        return (
          <div key={i} style={{position: 'absolute', left: tl + x + nCutsBefore * 3 * (1 - slide), top: 330, width: s.w * (1 - gone) - 3, height: 52, borderRadius: 10, background: s.col, opacity: appear * (1 - gone), border: '1.5px solid rgba(255,255,255,.25)', transform: `scaleY(${0.5 + 0.5 * appear})`, transformOrigin: 'bottom', boxShadow: s.keep ? '0 0 20px rgba(91,115,255,.4)' : 'none', display: 'flex', alignItems: 'center', paddingLeft: 12, fontSize: 18, fontWeight: 600, overflow: 'hidden'}}>
            {s.keep ? '' : '...um'}
          </div>
        );
      })}
      {/* cut marks + scissors */}
      {cutXs.map((cx, ci) => {
        const a = 0.9 + ci * 0.3;
        const p = c01((t - a) / 0.4);
        if (p <= 0 || p >= 1) return null;
        return (
          <React.Fragment key={ci}>
            <div style={{position: 'absolute', left: tl + cx - 1, top: 312, width: 3, height: 92, background: '#fff', opacity: 1 - p, boxShadow: '0 0 20px #fff'}} />
            <div style={{position: 'absolute', left: tl + cx - 16, top: 292 + p * 20, opacity: 1 - p * 0.6, color: '#fff'}}><Icon name="scissors" size={32} /></div>
          </React.Fragment>
        );
      })}
      {/* A1: waveform following the final layout */}
      <Mono size={13} style={{position: 'absolute', left: tl, top: 400, letterSpacing: '.1em'}}>AUDIO</Mono>
      {Array.from({length: bars}).map((_, i) => {
        const bx = (i / bars) * 824;
        const seg = SEGS.find((s) => bx >= s.x0 && bx < s.x0 + s.w);
        const keep = seg ? seg.keep : true;
        const gone = !keep ? c01((t - 2.0) / 0.4) : 0;
        const slide = keep && seg ? ramp(t, 2.3, 0.6) : 0;
        const x = bx + (seg ? (seg.x1 - seg.x0) * slide : 0);
        const h = 8 + rnd(i) * 26;
        const ap = ramp(t, 0.4 + i * 0.006, 0.3);
        return <div key={i} style={{position: 'absolute', left: tl + x, top: 420 + (36 - h) / 2, width: 7, height: h * ap * (1 - gone), borderRadius: 3, background: keep ? '#8fa0ff' : '#3b4170'}} />;
      })}
      {/* V2: b-roll tiles pop in after the tightening */}
      <Mono size={13} style={{position: 'absolute', left: tl, top: 470, letterSpacing: '.1em'}}>B-ROLL</Mono>
      {[{x: 40, w: 110, c: '#ff8a3d'}, {x: 230, w: 150, c: '#2fd68b'}, {x: 470, w: 120, c: '#ff6fb0'}].map((b, i) => {
        const p = back((t - (2.95 + i * 0.22)) / 0.4);
        return <div key={i} style={{position: 'absolute', left: tl + b.x, top: 488, width: b.w, height: 40, borderRadius: 10, background: b.c, opacity: c01(p * 2) * 0.92, transform: `scale(${p})`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0a0a14'}}><Icon name="image" size={24} /></div>;
      })}
      {/* playhead */}
      {play > 0 && (
        <div style={{position: 'absolute', left: tl + ph - 1, top: 286, width: 3, height: 246, background: '#fff', boxShadow: '0 0 18px #fff, 0 0 40px rgba(124,140,255,1)'}}>
          <div style={{position: 'absolute', left: -8, top: -4, width: 19, height: 19, background: '#fff', borderRadius: 4, transform: 'rotate(45deg)'}} />
        </div>
      )}
    </div>
  );
};

// ------------------------------------------------------------------ step cards
export const StepsCards: React.FC<{t: number}> = ({t}) => {
  const e1 = ramp(t, 0, 0.5), e2 = ramp(t, 0.6, 0.5);
  const labels = ['The idea', 'The title', 'The rough cut', 'The b-roll'];
  const done = (i: number) => ramp(t, 1.3 + i * 0.5, 0.3);
  const prog = c01((t - 1.2) / 2.2);
  return (
    <>
      <div style={{...PANEL, left: 0, top: 0, width: 866, height: 270, opacity: e1, transform: `translateY(${(1 - e1) * 30}px)`}}>
        <Mono style={{position: 'absolute', left: 36, top: 52}}>STEP 1 · YOU</Mono>
        <div style={{position: 'absolute', left: 36, top: 100, fontSize: 82, fontWeight: 700, letterSpacing: -2}}>You film</div>
        <Img src={staticFile('a/thumb.png')} style={{position: 'absolute', right: 30, top: 36, width: 358, height: 203, borderRadius: 18, border: '1.5px solid rgba(255,255,255,.2)'}} />
        <div style={{position: 'absolute', right: 52, top: 56, display: 'flex', alignItems: 'center', gap: 8, padding: '4px 12px', borderRadius: 12, background: 'rgba(0,0,0,.55)', fontFamily: MONO, fontSize: 16, color: '#fff', opacity: 0.6 + 0.4 * (Math.sin(t * 7) > 0 ? 1 : 0)}}>
          <div style={{width: 10, height: 10, borderRadius: 5, background: '#ff4d5a'}} />REC
        </div>
      </div>
      <div style={{position: 'absolute', left: 430, top: 276, width: 4, height: 46, background: BLUE2, opacity: e2, boxShadow: '0 0 14px rgba(76,92,240,.9)'}} />
      <div style={{...PANEL, left: 0, top: 326, width: 866, height: 404, opacity: e2, transform: `translateY(${(1 - e2) * 30}px)`}}>
        <Mono style={{position: 'absolute', left: 36, top: 34}}>STEP 2 · THE WORKFLOW</Mono>
        <div style={{position: 'absolute', left: 36, top: 76, fontSize: 56, fontWeight: 700, letterSpacing: -1.2}}>The workflow handles the rest</div>
        <div style={{position: 'absolute', left: 36, top: 156, width: 794, height: 16, borderRadius: 8, background: '#23264a'}}>
          <div style={{width: `${prog * 100}%`, height: '100%', borderRadius: 8, background: 'linear-gradient(90deg,#4a5cf5,#9aa8ff)', boxShadow: '0 0 20px rgba(124,140,255,.8)'}} />
        </div>
        {labels.map((l, i) => {
          const d = done(i);
          return (
            <div key={l} style={{position: 'absolute', left: 36 + (i % 2) * 404, top: 206 + Math.floor(i / 2) * 92, width: 390, height: 76, borderRadius: 24, background: '#0e0f1b', border: `1.5px solid ${d > 0.5 ? 'rgba(124,140,255,.6)' : 'rgba(255,255,255,.1)'}`, display: 'flex', alignItems: 'center', paddingLeft: 24, fontSize: 38, fontWeight: 500}}>
              {l}
              <div style={{position: 'absolute', right: 20, top: 20, width: 36, height: 36, borderRadius: 18, background: `rgba(76,92,240,${0.25 + 0.75 * d})`, border: '2px solid #7c8cff', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${0.7 + 0.3 * back(d)})`}}>
                <div style={{opacity: d}}><Icon name="check" size={22} color="#fff" sw={3} /></div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};

// ------------------------------------------------------------------ agent list (light cards, as in the story)
const LIST = [
  {t1: 'Idea Scout', t2: ' finds what to make', icon: 'sparkle'},
  {t1: 'Title & Thumbnail', t2: ' packages it', icon: 'tag'},
  {t1: 'Raw Cut', t2: ' tightens your take', icon: 'scissors'},
  {t1: 'Motion Graphics', t2: ' adds the b-roll', icon: 'video'},
  {t1: 'Brand Kit', t2: ' keeps your style', icon: 'sliders'},
];
export const AgentList: React.FC<{t: number}> = ({t}) => (
  <>
    {LIST.map((it, i) => {
      const a = 0.15 + i * 0.7;
      const p = ramp(t, a, 0.5);
      const ck = back((t - (a + 0.55)) / 0.35);
      const w = t - a;
      return (
        <div key={it.t1} style={{position: 'absolute', left: 0, top: i * 164, width: 782, height: 148, borderRadius: 30, background: 'linear-gradient(180deg,#f7f8fd,#eceefa)', boxShadow: '0 20px 60px rgba(0,0,20,.5), 0 0 50px rgba(124,140,255,.35)', opacity: p, transform: `translateY(${(1 - p) * 40}px) scale(${0.96 + 0.04 * p})`, fontFamily: FONT}}>
          <div style={{position: 'absolute', left: 24, top: 24, width: 66, height: 66, borderRadius: 20, background: 'linear-gradient(135deg,#6f86ff,#3D5AFE)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Icon name={it.icon} size={34} /></div>
          <div style={{position: 'absolute', left: 112, top: 20, fontSize: 34, fontWeight: 500, color: '#10111c', whiteSpace: 'nowrap'}}>
            <span style={{color: '#3D5AFE', fontWeight: 600}}>{it.t1}</span>{it.t2}
          </div>
          <div style={{position: 'absolute', left: 112, top: 76, display: 'flex', alignItems: 'center', gap: 10}}>
            {i === 0 && ['idea 1', 'idea 2', 'idea 3'].map((s, k) => <div key={s} style={{padding: '4px 16px', borderRadius: 18, background: '#dfe3f6', fontSize: 22, fontWeight: 600, color: '#3a3f66', opacity: ramp(w, 0.2 + k * 0.15, 0.3)}}>{s}</div>)}
            {i === 1 && <><div style={{width: 76, height: 36, borderRadius: 18, background: '#10111c', display: 'flex', alignItems: 'center', paddingLeft: 10}}><div style={{width: 22, height: 22, borderRadius: 11, background: '#fff'}} /></div><div style={{fontFamily: MONO, fontSize: 20, color: '#68709a', opacity: ramp(w, 0.3, 0.3)}}>Best title</div></>}
            {i === 2 && <div style={{display: 'flex', alignItems: 'center', gap: 4, height: 36}}>{Array.from({length: 34}).map((_, k) => <div key={k} style={{width: 5, height: (6 + rnd(k) * 28) * ramp(w, 0.1 + k * 0.01, 0.3), background: '#5b73ff', borderRadius: 3}} />)}</div>}
            {i === 3 && <div style={{display: 'flex', alignItems: 'flex-end', gap: 8, height: 40}}>{[16, 26, 36, 22, 30].map((h, k) => <div key={k} style={{width: 12, height: h * ramp(w, 0.15 + k * 0.12, 0.3), background: '#4b63ff', borderRadius: 4}} />)}</div>}
            {i === 4 && ['#3D5AFE', '#8fa0ff', '#ffffff', '#10111c'].map((c, k) => <div key={c} style={{width: 30, height: 30, borderRadius: 10, background: c, border: '1.5px solid #cdd2ea', transform: `scale(${back((w - 0.2 - k * 0.12) / 0.3)})`}} />)}
          </div>
          <div style={{position: 'absolute', right: 26, top: 50, width: 48, height: 48, borderRadius: 24, background: '#3D5AFE', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${ck})`}}><Icon name="check" size={28} color="#fff" sw={3} /></div>
        </div>
      );
    })}
  </>
);

// ------------------------------------------------------------------ nine agent nodes
const GP: [number, number][] = [[135, 100], [405, 100], [675, 100], [675, 370], [405, 370], [135, 370], [135, 640], [405, 640], [675, 640]];
const GI = ['sparkle', 'search', 'tag', 'image', 'scissors', 'video', 'sliders', 'doc', 'bolt'];
export const NodeGrid: React.FC<{t: number}> = ({t}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: 810, height: 760, fontFamily: FONT}}>
    <svg width={810} height={760} style={{position: 'absolute', left: 0, top: 0}}>
      {GP.slice(0, 8).map((p, i) => {
        const q = GP[i + 1];
        const pr = c01((t - (0.35 + i * 0.5 + 0.35)) / 0.35);
        const x2 = p[0] + (q[0] - p[0]) * pr, y2 = p[1] + (q[1] - p[1]) * pr;
        return <line key={i} x1={p[0]} y1={p[1]} x2={x2} y2={y2} stroke="#4a5cf5" strokeWidth="5" strokeLinecap="round" style={{filter: 'drop-shadow(0 0 10px rgba(91,115,255,.9))'}} />;
      })}
    </svg>
    {GP.map((p, i) => {
      const pr = back((t - (0.2 + i * 0.5)) / 0.45);
      return (
        <React.Fragment key={i}>
          <div style={{position: 'absolute', left: p[0] - 56, top: p[1] - 56, width: 112, height: 112, borderRadius: 32, background: 'linear-gradient(135deg,#6f86ff,#3D5AFE)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${pr})`, boxShadow: '0 0 40px rgba(91,115,255,.7), 0 18px 40px rgba(0,0,20,.5)'}}><Icon name={GI[i]} size={54} /></div>
          <Mono size={20} style={{position: 'absolute', left: p[0] - 20, top: p[1] + 66, color: '#7a80a8', opacity: c01(pr)}}>{`0${i + 1}`}</Mono>
        </React.Fragment>
      );
    })}
  </div>
);

// ------------------------------------------------------------------ setup hub
export const Hub: React.FC<{t: number}> = ({t}) => {
  const cx = 400, cy = 310, R = 270;
  const pills = [{i: 'bolt', l: 'Automated'}, {i: 'shield', l: 'Well-tested'}, {i: 'star', l: 'Built by experts'}];
  const bp = back((t - 3.5) / 0.5);
  const cur = ramp(t, 4.1, 0.6);
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 800, height: 940, fontFamily: FONT}}>
      <svg width={800} height={620} style={{position: 'absolute', left: 0, top: 0}}>
        <circle cx={cx} cy={cy} r={R} fill="none" stroke="rgba(124,140,255,.25)" strokeDasharray="6 10" strokeWidth="2" />
        {Array.from({length: 9}).map((_, k) => {
          const ang = ((70 + k * 40) * Math.PI) / 180;
          const pr = c01((t - (0.5 + k * 0.28)) / 0.3);
          return <line key={k} x1={cx} y1={cy} x2={cx + Math.cos(ang) * R * pr} y2={cy + Math.sin(ang) * R * pr} stroke="rgba(124,140,255,.55)" strokeWidth="3" />;
        })}
      </svg>
      <div style={{position: 'absolute', left: cx - 100, top: cy - 100, width: 200, height: 200, borderRadius: 50, background: '#fff', boxShadow: '0 0 80px rgba(124,140,255,.7)', transform: `scale(${back(t / 0.5)})`, overflow: 'hidden'}}>
        <Img src={staticFile('a/prompted-symbol.svg')} style={{width: 200, height: 200, filter: 'invert(1) hue-rotate(180deg)'}} />
      </div>
      {Array.from({length: 9}).map((_, k) => {
        const ang = ((70 + k * 40) * Math.PI) / 180;
        const pr = back((t - (0.5 + k * 0.28)) / 0.4);
        return <div key={k} style={{position: 'absolute', left: cx + Math.cos(ang) * R - 29, top: cy + Math.sin(ang) * R - 29, width: 58, height: 58, borderRadius: 16, background: 'linear-gradient(135deg,#6f86ff,#3D5AFE)', color: '#fff', fontSize: 30, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${pr})`, boxShadow: '0 0 24px rgba(91,115,255,.8)'}}>{k + 1}</div>;
      })}
      <div style={{position: 'absolute', left: 0, top: 640, width: 800, display: 'flex', justifyContent: 'center', gap: 12}}>
        {pills.map((p, i) => {
          const pr = back((t - (3.0 + i * 0.18)) / 0.35);
          return <div key={p.l} style={{display: 'flex', alignItems: 'center', gap: 10, padding: '12px 22px', borderRadius: 32, background: '#2b3cc8', fontSize: 26, fontWeight: 600, color: '#fff', whiteSpace: 'nowrap', transform: `scale(${pr})`}}><Icon name={p.i} size={26} />{p.l}</div>;
        })}
      </div>
      <div style={{position: 'absolute', left: 210, top: 740, width: 380, height: 100, borderRadius: 30, background: 'linear-gradient(180deg,#3ee0a0,#22c486)', display: 'flex', alignItems: 'center', gap: 22, paddingLeft: 24, fontSize: 44, fontWeight: 700, color: '#fff', transform: `scale(${bp * (1 + 0.03 * Math.sin(t * 6))})`, boxShadow: '0 0 60px rgba(62,224,160,.6)'}}>
        <div style={{width: 58, height: 58, borderRadius: 29, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#22c486'}}><Icon name="play" size={28} sw={2.4} /></div>Ready to run
      </div>
      <svg width={40} height={40} viewBox="0 0 24 24" style={{position: 'absolute', left: 520 - (1 - cur) * 120, top: 800 + (1 - cur) * 90, opacity: cur}}><path d="M5 3l14 8-6 2-3 6z" fill="#fff" stroke="#10111c" strokeWidth="1.2" strokeLinejoin="round" /></svg>
    </div>
  );
};

// ------------------------------------------------------------------ several people comment YOUTUBE
const PPL = [
  {n: 'maya.edits', t: '3m', c: 'YOUTUBE', l: '12', h1: '#f6b8d8', h2: '#c9a3f5', ring: true},
  {n: 'leo.builds', t: '2m', c: 'YOUTUBE 🔥', l: '8', h1: '#a5dcf8', h2: '#7aa7f5', ring: false},
  {n: 'sara.creates', t: '1m', c: 'YOUTUBE', l: '5', h1: '#ffd59e', h2: '#f5a089', ring: true},
  {n: 'daniel.makes', t: 'now', c: 'YOUTUBE!', l: '2', h1: '#bfe8c4', h2: '#7fcf9d', ring: false},
];
export const CommentStack: React.FC<{t: number; typedAt?: number}> = ({t}) => (
  <>
    {PPL.map((p, i) => {
      const a = i * 0.5;
      const pr = back((t - a) / 0.45);
      const heart = back((t - a - 0.6) / 0.3);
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
        <div style={{position: 'absolute', left: 90, top: 836, width: 900, height: 124, borderRadius: 44, background: BLUE, color: '#fff', fontFamily: FONT, boxSizing: 'border-box', padding: '0 36px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', transform: `scale(${pr})`, transformOrigin: 'center', opacity: c01(pr * 2), boxShadow: '0 24px 70px rgba(61,90,254,.6)'}}>
          <div style={{fontSize: 36, fontWeight: 600}}><span style={{opacity: 0.6, marginRight: 10}}>✓✓</span>Here is your link</div>
          <div style={{background: '#fff', color: '#111', borderRadius: 24, padding: '14px 22px', fontWeight: 700, fontSize: 30}}>YouTube Content Machine</div>
        </div>
      );
    })()}
  </>
);

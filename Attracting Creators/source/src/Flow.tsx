import React from 'react';
import {c01, ramp} from './Elements';
import {BLUE, BLUE_HI, DIM, Ico, INK, MONO, MUTE, rise} from './Lux';

// Workflow canvas kit: node graph elements in the Prompted style (agent nodes, trigger, sub-nodes with dashed links, branches).
// Hairline borders, one accent, no third-party logos. Edges draw on, a signal travels along them.

const ICONS_EXTRA: Record<string, string> = {
  robot: 'M7 8h10a3 3 0 013 3v5a3 3 0 01-3 3H7a3 3 0 01-3-3v-5a3 3 0 013-3z M12 4v4 M9 13.500h.01 M15 13.500h.01 M9.500 16.500h5',
  branch: 'M4 12h6 M10 12c4 0 4-7 9-7 M10 12c4 0 4 7 9 7 M16.500 2.500l3 2.500-3 2.500 M16.500 16.500l3 2.500-3 2.500',
  bolt: 'M13 3L5 13.500h6L10 21l8-10.500h-6z',
  pointer: 'M5 3l13 9.500-5.500 1 3 6.500-2.800 1.300-3-6.500L5 18z',
};

export const Gi: React.FC<{n: string; s?: number; c?: string; w?: number}> = ({n, s = 40, c = 'currentColor', w = 1.7}) => {
  const d = ICONS_EXTRA[n];
  if (!d) return <Ico n={n} s={s} c={c} w={w} />;
  return (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" style={{display: 'block', flex: 'none'}}>
      {d.split(' M').map((p, i) => <path key={i} d={(i ? 'M' : '') + p} />)}
    </svg>
  );
};

const SURF = 'linear-gradient(180deg,#191b27,#0d0e17)';
const EDGE = 'rgba(205,212,255,.6)';

export type NodeP = {
  x: number; y: number; w?: number; h?: number; icon: string; label: string; sub?: string; t: number; at: number;
  kind?: 'node' | 'trigger' | 'wide'; active?: number; done?: number; out?: boolean; inp?: boolean; title?: string; labelW?: number;
};

export const FNode: React.FC<NodeP> = ({x, y, w = 108, h = 108, icon, label, sub, t, at, kind = 'node', active = 0, done = 0, out = true, inp = true, title, labelW = 220}) => {
  const rad = kind === 'trigger' ? `${h * 0.5}px ${h * 0.18}px ${h * 0.18}px ${h * 0.5}px` : h * 0.2;
  const a = c01(active);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, ...rise(t, at, 0.55, 14)}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: rad, boxSizing: 'border-box', background: SURF, border: `1.5px solid ${a > 0.05 ? `rgba(143,161,255,${0.35 + 0.6 * a})` : 'rgba(255,255,255,.22)'}`, boxShadow: `inset 0 1px 0 rgba(255,255,255,.08), 0 22px 40px -20px rgba(0,0,10,.9)${a > 0.05 ? `, 0 0 ${30 * a}px -4px rgba(61,90,254,${0.6 * a})` : ''}`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, color: a > 0.05 ? '#fff' : '#cdd3f5'}}>
        <Gi n={icon} s={kind === 'wide' ? 52 : 46} c={a > 0.05 ? BLUE_HI : '#cdd3f5'} w={1.6} />
        {kind === 'wide' && title && (
          <div>
            <div style={{fontSize: 27, fontWeight: 620, letterSpacing: '-0.02em', color: INK}}>{title}</div>
            {sub && <div style={{fontSize: 17, color: MUTE, marginTop: 2}}>{sub}</div>}
          </div>
        )}
      </div>
      {kind === 'trigger' && <div style={{position: 'absolute', left: -26, top: h / 2 - 15, opacity: 0.9}}><Gi n="bolt" s={26} c={BLUE_HI} w={1.8} /></div>}
      {inp && kind !== 'trigger' && <div style={{position: 'absolute', left: -6, top: h / 2 - 9, width: 10, height: 18, borderRadius: 3, background: '#8f95b8'}} />}
      {out && <div style={{position: 'absolute', right: -11, top: h / 2 - 11, width: 22, height: 22, borderRadius: 11, boxSizing: 'border-box', background: '#c3c8e8', border: '1.5px solid #0d0e17', boxShadow: '0 0 0 1.5px rgba(255,255,255,.25)'}} />}
      {done > 0 && (
        <div style={{position: 'absolute', right: -9, top: -9, width: 30, height: 30, borderRadius: 15, background: BLUE, border: '1.5px solid rgba(255,255,255,.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${c01(done)})`, boxShadow: '0 6px 14px -4px rgba(61,90,254,.8)'}}>
          <Ico n="tick" s={17} c="#fff" w={3} />
        </div>
      )}
      {kind !== 'wide' && (
        <div style={{position: 'absolute', left: w / 2 - labelW / 2, top: h + 14, width: labelW, textAlign: 'center'}}>
          <div style={{fontSize: 23, fontWeight: 600, letterSpacing: '-0.02em', color: INK, lineHeight: 1.15}}>{label}</div>
          {sub && <div style={{fontFamily: MONO, fontSize: 15, color: DIM, marginTop: 4}}>{sub}</div>}
        </div>
      )}
    </div>
  );
};

export const SubNode: React.FC<{cx: number; cy: number; r?: number; icon: string; label: string; sub?: string; t: number; at: number; active?: number}> = ({cx, cy, r = 46, icon, label, sub, t, at, active = 0}) => (
  <div style={{position: 'absolute', left: cx - r, top: cy - r, width: r * 2, height: r * 2, ...rise(t, at, 0.55, 12)}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: r, boxSizing: 'border-box', background: SURF, border: `1.5px solid ${active > 0.05 ? 'rgba(143,161,255,.9)' : 'rgba(255,255,255,.22)'}`, boxShadow: `inset 0 1px 0 rgba(255,255,255,.08), 0 18px 34px -18px rgba(0,0,10,.9)${active > 0.05 ? ', 0 0 26px -4px rgba(61,90,254,.6)' : ''}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <Gi n={icon} s={r * 0.8} c={active > 0.05 ? BLUE_HI : '#cdd3f5'} w={1.6} />
    </div>
    <div style={{position: 'absolute', left: r - 7, top: -7, width: 14, height: 14, background: '#8f95b8', transform: 'rotate(45deg)', borderRadius: 2}} />
    <div style={{position: 'absolute', left: r - 110, top: r * 2 + 12, width: 220, textAlign: 'center'}}>
      <div style={{fontSize: 22, fontWeight: 600, letterSpacing: '-0.02em', color: INK, lineHeight: 1.15}}>{label}</div>
      {sub && <div style={{fontFamily: MONO, fontSize: 15, color: DIM, marginTop: 4}}>{sub}</div>}
    </div>
  </div>
);

export const Plus: React.FC<{x: number; y: number; t: number; at: number}> = ({x, y, t, at}) => (
  <div style={{position: 'absolute', left: x - 16, top: y - 16, width: 32, height: 32, borderRadius: 7, boxSizing: 'border-box', border: '1.5px solid #8f95b8', background: '#0d0e17', display: 'flex', alignItems: 'center', justifyContent: 'center', ...rise(t, at, 0.4, 6)}}>
    <svg width={16} height={16} viewBox="0 0 16 16"><path d="M8 2v12 M2 8h12" stroke="#c3c8e8" strokeWidth={1.8} strokeLinecap="round" /></svg>
  </div>
);

// Edge between two points (S-curve, or straight when same y). `signal` runs a blue pulse along it after it has drawn.
export const Edge: React.FC<{x1: number; y1: number; x2: number; y2: number; t: number; at: number; dashed?: boolean; signal?: number; d?: string; len?: number; dur?: number}> = ({x1, y1, x2, y2, t, at, dashed, signal, d, len = 700, dur = 0.6}) => {
  const p = ramp(t, at, dur);
  const path = d || (y1 === y2 ? `M${x1} ${y1} L${x2} ${y2}` : `M${x1} ${y1} C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}`);
  const sig = signal === undefined ? -1 : c01((t - signal) / 0.8);
  return (
    <svg width={880} height={650} viewBox="0 0 880 650" style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', pointerEvents: 'none'}}>
      <path d={path} pathLength={1} fill="none" stroke={dashed ? 'rgba(180,188,230,.55)' : EDGE} strokeWidth={2} strokeLinecap="round" strokeDasharray={dashed ? '0.012 0.012' : '1'} strokeDashoffset={dashed ? 0 : 1 - p} opacity={dashed ? c01(p * 2) : 1} />
      {sig > 0 && sig < 1 && <path d={path} pathLength={1} fill="none" stroke={BLUE_HI} strokeWidth={4} strokeLinecap="round" strokeDasharray="0.09 1" strokeDashoffset={0.09 - sig * 1.09} style={{filter: 'drop-shadow(0 0 6px rgba(120,140,255,.9))'}} />}
    </svg>
  );
};

export const MonoTag: React.FC<{x: number; y: number; t: number; at: number; children: React.ReactNode; color?: string}> = ({x, y, t, at, children, color = DIM}) => (
  <div style={{position: 'absolute', left: x - 60, top: y, width: 120, textAlign: 'center', fontFamily: MONO, fontSize: 15, color, ...rise(t, at, 0.4, 4)}}>{children}</div>
);

// Canvas with the faint dot grid of a workflow editor.
export const Canvas: React.FC<{x?: number; y?: number; w?: number; h?: number; t: number; at?: number; children: React.ReactNode}> = ({x = 0, y = 0, w = 880, h = 650, t, at = 0, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 34, overflow: 'hidden', background: 'radial-gradient(rgba(255,255,255,.1) 1.3px, transparent 1.6px) 0 0/26px 26px, linear-gradient(180deg,#0e0f17,#08090f)', border: '1px solid rgba(255,255,255,.09)', boxShadow: 'inset 0 1px 0 rgba(255,255,255,.06), 0 34px 60px -26px rgba(0,0,10,.85)', opacity: c01(ramp(t, at, 0.6) * 1.5), transform: `translateY(${(1 - ramp(t, at, 0.7)) * 22}px)`}}>
    {children}
  </div>
);

// 1. Agent workflow with branches: trigger, AI agent with model / memory / tools, a condition and two outcomes.
export const AgentFlowGraph: React.FC<{t: number; frame?: number}> = ({t, frame = 0}) => {
  const sig = (i: number) => 1.9 + i * 0.5;
  return (
    <Canvas t={t} w={880} h={500}>
      <Edge x1={176} y1={160} x2={224} y2={160} t={t} at={0.6} signal={sig(0)} />
      <FNode x={66} y={106} icon="file" label="Form submitted" sub="trigger" t={t} at={0.2} kind="trigger" inp={false} labelW={190} active={ramp(t, 1.6, 0.4)} />
      <FNode x={228} y={104} w={244} h={112} icon="robot" title="AI Agent" sub="Tools Agent" label="" t={t} at={0.5} kind="wide" active={ramp(t, 2.1, 0.4)} />
      <Edge x1={484} y1={160} x2={560} y2={160} t={t} at={1.0} signal={sig(1)} />
      <FNode x={564} y={106} icon="branch" label="Is a fit?" t={t} at={0.9} active={ramp(t, 2.6, 0.4)} labelW={150} />
      <Edge x1={682} y1={140} x2={742} y2={72} t={t} at={1.3} signal={sig(2)} />
      <Edge x1={682} y1={180} x2={742} y2={246} t={t} at={1.35} signal={sig(2)} />
      <FNode x={746} y={22} w={100} h={100} icon="store" label="Listed" sub="catalog" t={t} at={1.2} inp active={ramp(t, 3.1, 0.4)} out={false} labelW={150} />
      <FNode x={746} y={196} w={100} h={100} icon="mail" label="Reviewed" sub="by a person" t={t} at={1.3} out={false} labelW={170} />
      {[[0, 'cube', 'Model', 'language model', 150], [1, 'folder', 'Memory', 'context', 290], [2, 'search', 'Research', 'tool', 430], [3, 'file', 'Docs', 'tool', 570]].map(([i, ic, lb, sb, cx]) => {
        const k = i as number, c = cx as number, ax = 262 + k * 52, at = 1.0 + k * 0.18;
        return (
          <React.Fragment key={lb as string}>
            <Edge x1={ax} y1={216} x2={c} y2={352} t={t} at={at} dashed d={`M${ax} 216 C${ax} 290 ${c} 270 ${c} 352`} />
            <SubNode cx={c} cy={404} r={42} icon={ic as string} label={lb as string} t={t} at={at + 0.2} active={k === 1 ? ramp(t, 2.8, 0.4) : 0} />
          </React.Fragment>
        );
      })}
      <Plus x={870 - 24} y={72} t={t} at={1.6} />
      {frame > 0 && (
        <div style={{position: 'absolute', left: 12, top: 10, right: 12, bottom: 10, borderRadius: 26, border: '2px dashed rgba(143,161,255,.8)', opacity: frame, boxShadow: '0 0 40px -6px rgba(61,90,254,.5)'}} />
      )}
    </Canvas>
  );
};

// 2. Simple agent: trigger and agent with model, memory and two tools.
export const AgentToolsGraph: React.FC<{t: number}> = ({t}) => (
  <Canvas t={t} w={880} h={440}>
    <Edge x1={214} y1={104} x2={286} y2={104} t={t} at={0.6} signal={1.8} />
    <FNode x={104} y={50} icon="pointer" label="" t={t} at={0.2} kind="trigger" inp={false} active={ramp(t, 1.5, 0.4)} labelW={10} />
    <FNode x={290} y={48} w={300} h={112} icon="robot" title="AI Agent" label="" t={t} at={0.5} kind="wide" out active={ramp(t, 2.2, 0.4)} />
    <Edge x1={594} y1={104} x2={664} y2={104} t={t} at={1.0} signal={2.6} />
    <FNode x={668} y={50} icon="store" label="" t={t} at={1.1} kind="node" inp out={false} active={ramp(t, 3.1, 0.4)} labelW={10} />
    {[[0, 'cube', 'Model', 215], [1, 'folder', 'Memory', 365], [2, 'search', 'Research', 515], [3, 'file', 'Docs', 665]].map(([i, ic, lb, cx]) => {
      const k = i as number, c = cx as number, ax = 335 + k * 70, at = 0.9 + k * 0.18;
      return (
        <React.Fragment key={lb as string}>
          <Edge x1={ax} y1={160} x2={c} y2={268} t={t} at={at} dashed d={`M${ax} 160 C${ax} 224 ${c} 204 ${c} 268`} />
          <SubNode cx={c} cy={318} r={42} icon={ic as string} label={lb as string} t={t} at={at + 0.2} active={k >= 2 ? ramp(t, 2.8 + (k - 2) * 0.4, 0.4) : 0} />
        </React.Fragment>
      );
    })}
  </Canvas>
);

// 3. A long chain that snaps across two rows; nodes light up one by one as it runs.
export const ChainGraph: React.FC<{t: number}> = ({t}) => {
  const icons = ['file', 'shield', 'robot', 'cube', 'folder', 'window', 'mail', 'chart'];
  const labels = ['Start', 'Check', 'AI Agent', 'Build', 'Save', 'Publish', 'Notify', 'Report'];
  const n = icons.length;
  const pos = (i: number) => ({x: 40 + (i % 4) * 206, y: i < 4 ? 40 : 224});
  const ta = (i: number) => 0.5 + i * 0.32;
  return (
    <Canvas t={t} w={880} h={420}>
      {icons.map((_, i) => {
        if (i === n - 1) return null;
        const a = pos(i), b = pos(i + 1);
        const wrap = i === 3;
        const d = wrap ? 'M760 92 H774 Q800 92 800 118 V180 Q800 206 774 206 H42 Q16 206 16 232 V250 Q16 276 38 276' : `M${a.x + 102} ${a.y + 52} L${b.x - 2} ${b.y + 52}`;
        return <Edge key={i} x1={0} y1={0} x2={0} y2={0} d={d} t={t} at={0.4 + i * 0.12} signal={ta(i) + 0.15} />;
      })}
      {icons.map((ic, i) => {
        const p = pos(i);
        return <FNode key={i} x={p.x} y={p.y} w={102} h={102} icon={ic} label={labels[i]} t={t} at={0.15 + i * 0.1} kind={i === 0 ? 'trigger' : 'node'} inp={i > 0} out={i < n - 1} labelW={150} active={ramp(t, ta(i), 0.3)} done={ramp(t, ta(i) + 0.45, 0.3)} />;
      })}
    </Canvas>
  );
};

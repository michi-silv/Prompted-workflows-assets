import React from 'react';
import {c01, eo, ramp} from './Elements';
import {Count, Example, Spark} from './Money';
import {Arrow, Chip, DIM, Eyebrow, DmCard, Hair, Ico, INK, Logo, MONO, MUTE, BLUE, BLUE_HI, Panel, Pill, Stage, Tick, Tile, rise} from './Lux';

// Row 9 (Reference 3): "Three questions tell you if your AI workflow is worth selling."

const Q = ['You use it yourself every week', "It saves you hours, or does what you couldn't", 'You can show it working, start to finish'];

// 1. The three questions, empty.
export const ThreeQuestions: React.FC<{t: number}> = ({t}) => (
  <Stage>
    <Eyebrow t={t} y={0}>Is it worth selling?</Eyebrow>
    {Q.map((q, i) => (
      <Panel key={i} x={30} y={46 + i * 196} w={820} h={176} t={t} at={0.3 + i * 0.5} r={30}>
        <div style={{position: 'absolute', left: 32, top: 52, width: 72, height: 72, borderRadius: 36, boxSizing: 'border-box', border: '1.5px solid rgba(143,161,255,.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 34, color: BLUE_HI}}>{i + 1}</div>
        <div style={{position: 'absolute', left: 134, top: 0, width: 580, height: 176, display: 'flex', alignItems: 'center', fontSize: 34, fontWeight: 600, letterSpacing: '-0.03em', lineHeight: 1.2}}>{q}</div>
        <div style={{position: 'absolute', right: 34, top: 62}}><Tick p={0} s={52} hollow /></div>
      </Panel>
    ))}
  </Stage>
);

// 2. One: you use it yourself every week. A week strip fills in.
export const WeekUse: React.FC<{t: number}> = ({t}) => {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const on = [1, 1, 0, 1, 1, 0, 1];
  const done = ramp(t, 3.4, 0.5);
  return (
    <Stage>
      <Eyebrow t={t} y={0}>One</Eyebrow>
      <Panel x={30} y={44} w={820} h={380} t={t} at={0.1} r={34}>
        <div style={{position: 'absolute', left: 36, top: 32, display: 'flex', alignItems: 'center', gap: 16}}>
          <Tile n="terminal" s={64} />
          <div style={{fontSize: 34, fontWeight: 640, letterSpacing: '-0.03em'}}>Your workflow, in use</div>
        </div>
        {days.map((d, i) => {
          const at = 0.7 + i * 0.32, k = ramp(t, at, 0.4);
          const lit = !!on[i] && k > 0.3;
          return (
            <div key={d} style={{position: 'absolute', left: 36 + i * 106, top: 140, width: 92, ...rise(t, 0.5 + i * 0.1, 0.4, 8)}}>
              <div style={{height: 170, borderRadius: 24, boxSizing: 'border-box', background: lit ? 'linear-gradient(180deg,#5873FF,#3D5AFE 70%,#3149D6)' : 'rgba(255,255,255,.035)', border: `1px solid ${lit ? 'rgba(255,255,255,.28)' : 'rgba(255,255,255,.08)'}`, boxShadow: lit ? 'inset 0 1px 0 rgba(255,255,255,.4), 0 16px 28px -12px rgba(61,90,254,.7)' : 'none', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                {lit && <Ico n="tick" s={40} c="#fff" w={2.6} />}
              </div>
              <div style={{textAlign: 'center', marginTop: 14, fontFamily: MONO, fontSize: 19, color: lit ? INK : DIM}}>{d}</div>
            </div>
          );
        })}
      </Panel>
      <Panel x={30} y={456} w={820} h={150} t={t} at={3.0} hi>
        <div style={{position: 'absolute', left: 36, top: 37, display: 'flex', alignItems: 'center', gap: 20}}>
          <Tick p={done} s={76} hollow={done < 0.05} />
          <div style={{fontSize: 40, fontWeight: 650, letterSpacing: '-0.03em'}}>Used every week</div>
        </div>
      </Panel>
    </Stage>
  );
};

// 3. Two: it saves you hours, or does what you couldn't.
const fmtM = (m: number) => {
  const h = Math.floor(m / 60), mm = Math.round(m % 60);
  return h ? `${h}h ${String(mm).padStart(2, '0')}m` : `${mm}m`;
};
export const SavesHours: React.FC<{t: number}> = ({t}) => {
  const TW = 740, SC = TW / 300; // ruler: 0 to 5 hours
  const grow = eo(ramp(t, 0.35, 0.9));
  const fall = eo(ramp(t, 1.35, 0.75));
  const m1 = 260 * grow;
  const m2 = (260 - 248 * fall) * grow;
  const w1 = m1 * SC, w2 = m2 * SC;
  const full = 260 * SC;
  const saved = c01((fall - 0.6) / 0.4);
  const u = eo(ramp(t, 3.0, 0.4));
  const burst = ramp(t, 3.0, 0.7);
  const hand = t * 300;
  return (
    <Stage>
      <Eyebrow t={t} y={0}>Two</Eyebrow>
      <Panel x={30} y={40} w={820} h={312} t={t} at={0.1} r={34}>
        <div style={{position: 'absolute', left: 40, top: 22, fontFamily: MONO, fontSize: 18, letterSpacing: '0.2em', color: MUTE}}>TIME PER RUN</div>
        <svg width={34} height={34} viewBox="0 0 34 34" style={{position: 'absolute', right: 40, top: 14, opacity: c01(t / 0.4)}}>
          <circle cx={17} cy={17} r={14} fill="none" stroke="rgba(143,161,255,.7)" strokeWidth={1.8} />
          <path d="M17 6v3 M28 17h-3 M17 28v-3 M6 17h3" stroke="rgba(143,161,255,.7)" strokeWidth={1.6} strokeLinecap="round" />
          <path d="M17 17V9" stroke="#fff" strokeWidth={2} strokeLinecap="round" transform={`rotate(${hand} 17 17)`} />
          <circle cx={17} cy={17} r={2.4} fill="#fff" />
        </svg>
        {Array.from({length: 31}).map((_, i) => {
          const x = 40 + (i * TW) / 30, major = i % 6 === 0;
          const lit = x - 40 < w1 && grow > 0.01;
          return (
            <React.Fragment key={i}>
              <div style={{position: 'absolute', left: x - 0.75, top: major ? 70 : 76, width: 1.5, height: major ? 16 : 10, borderRadius: 1, background: lit ? BLUE_HI : 'rgba(255,255,255,.2)', opacity: c01((t - 0.15 - i * 0.012) / 0.2)}} />
              {major && <div style={{position: 'absolute', left: x - 30, top: 50, width: 60, textAlign: 'center', fontFamily: MONO, fontSize: 14, color: lit ? INK : DIM, opacity: c01((t - 0.2) / 0.3)}}>{i / 6}h</div>}
            </React.Fragment>
          );
        })}
        <div style={{position: 'absolute', left: 40, top: 112, fontFamily: MONO, fontSize: 18, letterSpacing: '0.2em', color: MUTE}}>BEFORE</div>
        <div style={{position: 'absolute', left: 40, top: 96, width: TW, textAlign: 'right', fontSize: 40, fontWeight: 650, letterSpacing: '-0.03em', fontVariantNumeric: 'tabular-nums', color: INK}}>{fmtM(m1)}</div>
        <div style={{position: 'absolute', left: 40, top: 148, width: TW, height: 34, borderRadius: 17, background: 'rgba(255,255,255,.05)'}} />
        <div style={{position: 'absolute', left: 40, top: 148, width: Math.max(w1, 0), height: 34, borderRadius: 17, background: 'repeating-linear-gradient(135deg, rgba(255,255,255,.2) 0 7px, rgba(255,255,255,.08) 7px 14px)', border: '1px solid rgba(255,255,255,.14)', boxSizing: 'border-box'}} />
        <div style={{position: 'absolute', left: 40, top: 206, fontFamily: MONO, fontSize: 18, letterSpacing: '0.2em', color: BLUE_HI}}>WITH YOUR WORKFLOW</div>
        <div style={{position: 'absolute', left: 40, top: 190, width: TW, textAlign: 'right', fontSize: 40, fontWeight: 650, letterSpacing: '-0.03em', fontVariantNumeric: 'tabular-nums', color: fall > 0.9 ? '#fff' : INK, textShadow: fall > 0.9 ? '0 0 24px rgba(110,134,255,.8)' : 'none'}}>{fmtM(m2)}</div>
        <div style={{position: 'absolute', left: 40, top: 242, width: TW, height: 34, borderRadius: 17, background: 'rgba(255,255,255,.05)'}} />
        <div style={{position: 'absolute', left: 40 + w2 + 8, top: 242, width: Math.max(full - w2 - 8, 0), height: 34, borderRadius: 17, boxSizing: 'border-box', border: '1.5px dashed rgba(143,161,255,.5)', background: 'rgba(61,90,254,.08)', opacity: saved, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, fontSize: 19, fontWeight: 650, color: BLUE_HI, transform: `scaleX(${0.9 + 0.1 * saved})`}}>
          <Ico n="clock" s={22} c={BLUE_HI} w={2} />4h 08m saved
        </div>
        <div style={{position: 'absolute', left: 40, top: 242, width: Math.max(w2, 0), height: 34, borderRadius: 17, overflow: 'hidden', background: 'linear-gradient(90deg,#3D5AFE,#6E86FF)', boxShadow: '0 10px 24px -10px rgba(61,90,254,.85), inset 0 1px 0 rgba(255,255,255,.4)'}}>
          <div style={{position: 'absolute', top: 0, bottom: 0, width: 120, left: ((t * 520) % (full + 240)) - 140, background: 'linear-gradient(100deg,transparent,rgba(255,255,255,.4),transparent)'}} />
        </div>
        <div style={{position: 'absolute', left: 40 + w2 - 3, top: 232, width: 6, height: 54, borderRadius: 3, background: '#fff', boxShadow: '0 0 18px 4px rgba(120,140,255,.8)', opacity: c01(grow * 3) * (1 - saved * 0.7)}} />
      </Panel>
      <div style={{position: 'absolute', left: 0, top: 368, width: 880, textAlign: 'center', fontFamily: MONO, fontSize: 21, letterSpacing: '0.24em', color: DIM, ...rise(t, 2.3, 0.5, 8)}}>OR</div>
      <Panel x={30} y={406} w={820} h={232} t={t} at={2.5} hi>
        <div style={{position: 'absolute', left: 36, top: 30, width: 92, height: 92}}>
          <div style={{position: 'absolute', inset: 0, opacity: 1 - u, transform: `scale(${1 - 0.1 * u})`}}><Tile n="lock" s={92} hi={false} /></div>
          <div style={{position: 'absolute', inset: 0, opacity: u, transform: `scale(${0.8 + 0.2 * u})`}}><Tile n="sparkle" s={92} /></div>
          <div style={{position: 'absolute', inset: -4, borderRadius: 30, border: '2px solid rgba(143,161,255,.8)', opacity: burst > 0 ? 1 - burst : 0, transform: `scale(${1 + burst * 0.9})`}} />
          {Array.from({length: 8}).map((_, k) => {
            const ang = (k * Math.PI) / 4, d = 54 + 44 * burst;
            return <div key={k} style={{position: 'absolute', left: 46 + Math.cos(ang) * d - 4, top: 46 + Math.sin(ang) * d - 4, width: 8, height: 8, background: BLUE_HI, transform: `rotate(45deg) scale(${1 - burst * 0.6})`, borderRadius: 2, opacity: burst > 0 ? 1 - burst : 0}} />;
          })}
        </div>
        <div style={{position: 'absolute', left: 156, top: 32, fontSize: 40, fontWeight: 650, letterSpacing: '-0.03em', ...rise(t, 2.65, 0.5, 12)}}>Does what you couldn't</div>
        <div style={{position: 'absolute', left: 156, top: 90, fontFamily: MONO, fontSize: 17, letterSpacing: '0.2em', color: DIM, opacity: (1 - u) * c01((t - 2.7) / 0.3)}}>NOT POSSIBLE BEFORE</div>
        <div style={{position: 'absolute', left: 156, top: 90, fontFamily: MONO, fontSize: 17, letterSpacing: '0.2em', color: BLUE_HI, opacity: u}}>POSSIBLE NOW</div>
        {[['mail', 'Reads 400 emails'], ['video', 'Joins every call'], ['clock', 'Runs at 3 am']].map(([ic, tx], i) => {
          const k = ramp(t, 3.0 + i * 0.26, 0.4);
          const on = k > 0.5;
          return (
            <div key={tx} style={{position: 'absolute', left: 30 + i * 260, top: 150, width: 240, height: 52, borderRadius: 16, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 12, padding: '0 16px', fontSize: 20, fontWeight: 600, letterSpacing: '-0.01em', background: on ? 'rgba(61,90,254,.16)' : 'rgba(255,255,255,.03)', border: on ? '1px solid rgba(143,161,255,.6)' : '1.5px dashed rgba(255,255,255,.2)', color: on ? INK : DIM, opacity: c01((t - 2.8 - i * 0.2) / 0.3), transform: `scale(${on ? 1 + 0.04 * Math.sin(Math.PI * Math.min(1, (k - 0.5) * 3)) : 1})`}}>
              <Ico n={on ? 'tick' : 'lock'} s={22} c={on ? BLUE_HI : DIM} w={2.2} />
              {tx}
            </div>
          );
        })}
      </Panel>
    </Stage>
  );
};

// 4. Three: you can show it working, start to finish.
export const ShowWorking: React.FC<{t: number}> = ({t}) => {
  const prog = ramp(t, 0.9, 3.0);
  const stages = ['Start', 'Running', 'Done'];
  const idx = prog < 0.34 ? 0 : prog < 0.99 ? 1 : 2;
  return (
    <Stage>
      <Eyebrow t={t} y={0}>Three</Eyebrow>
      <Panel x={30} y={44} w={820} h={410} t={t} at={0.1} r={34}>
        <div style={{position: 'absolute', left: 30, top: 30, width: 760, height: 280, borderRadius: 24, boxSizing: 'border-box', background: '#06070d', border: '1px solid rgba(255,255,255,.07)', overflow: 'hidden'}}>
          <div style={{display: 'flex', gap: 7, padding: '14px 18px'}}>{[0, 1, 2].map((d) => <span key={d} style={{width: 10, height: 10, borderRadius: 5, background: 'rgba(255,255,255,.18)'}} />)}</div>
          {[0, 1, 2, 3].map((l) => {
            const k = ramp(t, 1.0 + l * 0.7, 0.5);
            return (
              <div key={l} style={{position: 'absolute', left: 30, top: 58 + l * 52, display: 'flex', alignItems: 'center', gap: 14, opacity: k}}>
                {idx === 2 || l < 3 ? <Ico n="tick" s={24} c={BLUE_HI} w={2.4} /> : <span style={{width: 24, height: 24, borderRadius: 12, border: '2px solid rgba(143,161,255,.5)', boxSizing: 'border-box'}} />}
                <div style={{height: 12, width: [330, 250, 380, 190][l] * k, borderRadius: 6, background: l === 3 ? 'rgba(143,161,255,.7)' : 'rgba(255,255,255,.2)'}} />
              </div>
            );
          })}
          <div style={{position: 'absolute', right: 26, bottom: 24, opacity: c01((prog - 0.96) * 25)}}><Pill s={22} icon="tick" style={{padding: '9px 24px'}}>Done</Pill></div>
        </div>
        <div style={{position: 'absolute', left: 30, top: 336, width: 760, height: 6, borderRadius: 3, background: 'rgba(255,255,255,.08)'}}>
          <div style={{width: `${prog * 100}%`, height: '100%', borderRadius: 3, background: BLUE_HI}} />
          <div style={{position: 'absolute', left: `calc(${prog * 100}% - 9px)`, top: -6, width: 18, height: 18, borderRadius: 9, background: '#fff', boxShadow: '0 0 0 5px rgba(143,161,255,.25)'}} />
        </div>
        <div style={{position: 'absolute', left: 30, top: 362, width: 760, display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontSize: 18, letterSpacing: '0.18em'}}>
          {stages.map((s, i) => <span key={s} style={{color: i <= idx ? INK : DIM}}>{s.toUpperCase()}</span>)}
        </div>
      </Panel>
      <Panel x={30} y={486} w={820} h={120} t={t} at={3.4} r={28}>
        <div style={{position: 'absolute', left: 30, top: 22, display: 'flex', alignItems: 'center', gap: 20}}>
          <Tile n="video" s={76} />
          <div style={{fontSize: 36, fontWeight: 640, letterSpacing: '-0.03em'}}>Show it, start to finish</div>
        </div>
      </Panel>
    </Stage>
  );
};

// 5. Three yeses? Contact Prompted. Our team will sell it for you.
export const ThreeYeses: React.FC<{t: number}> = ({t}) => {
  return (
    <Stage>
      <Panel x={30} y={0} w={820} h={124} t={t} at={0.05} r={30}>
        {[0, 1, 2].map((i) => {
          const k = ramp(t, 0.4 + i * 0.45, 0.5);
          return (
            <div key={i} style={{position: 'absolute', left: 30 + i * 262, top: 20, width: 246, height: 84, borderRadius: 22, boxSizing: 'border-box', background: 'rgba(255,255,255,.04)', border: '1px solid rgba(255,255,255,.09)', display: 'flex', alignItems: 'center', gap: 16, padding: '0 20px'}}>
              <Tick p={k} s={46} hollow={k < 0.05} />
              <span style={{fontFamily: MONO, fontSize: 24, letterSpacing: '0.12em', color: k > 0.4 ? INK : DIM}}>YES</span>
            </div>
          );
        })}
      </Panel>
      <Arrow x={440} y={130} t={t} at={1.8} len={36} />
      <DmCard x={30} y={178} w={820} h={136} t={t} at={2.0} eyebrow="THREE YESES?" />
      <Arrow x={440} y={314} t={t} at={3.0} len={36} />
      <Panel x={30} y={362} w={820} h={274} t={t} at={3.2} r={30}>
        <div style={{position: 'absolute', left: 36, top: 28, display: 'flex', alignItems: 'center', gap: 20}}>
          <Tile n="store" s={70} />
          <div style={{fontSize: 36, fontWeight: 650, letterSpacing: '-0.03em'}}>Our team will sell it for you</div>
        </div>
        <div style={{position: 'absolute', left: 36, top: 126, fontFamily: MONO, fontSize: 17, letterSpacing: '0.2em', color: MUTE, ...rise(t, 3.7, 0.4, 6)}}>EARNINGS</div>
        <div style={{position: 'absolute', left: 36, top: 158}}><Count to={4100} t={t} at={3.8} dur={1.6} size={66} /></div>
        {['$24.00', '$38.00', '$46.00', '$31.00'].slice(0, 3).map((a, i) => (
          <div key={a} style={{position: 'absolute', right: 36, top: 110 + i * 52, width: 380, height: 44, borderRadius: 14, boxSizing: 'border-box', padding: '0 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(255,255,255,.04)', border: '1px solid rgba(255,255,255,.08)', ...rise(t, 3.8 + i * 0.35, 0.4, 10)}}>
            <span style={{display: 'flex', alignItems: 'center', gap: 10, fontSize: 20, fontWeight: 600}}><Logo s={26} />New sale</span>
            <span style={{fontSize: 24, fontWeight: 750, color: '#35D98B', textShadow: '0 0 16px rgba(53,217,139,.5)', fontVariantNumeric: 'tabular-nums', letterSpacing: '-0.03em'}}>+{a}</span>
          </div>
        ))}
        <Example t={t} at={4.0} x={36} y={236} />
      </Panel>
    </Stage>
  );
};

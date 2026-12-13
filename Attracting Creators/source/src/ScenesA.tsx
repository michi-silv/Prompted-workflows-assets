import React from 'react';
import {c01, eo, ramp} from './Elements';
import {Arrow, Caret, Chip, DIM, Eyebrow, Hair, Ico, INK, Logo, MONO, MUTE, BLUE, BLUE_HI, Panel, Pill, Pointer, Stage, Tick, Tile, UI, rise, typed} from './Lux';

// Row 7 (Reference 1): "You can sell the AI workflow you already use every day."

// 1. The setup you use every day becomes a product that goes live on Prompted.
export const SetupToProduct: React.FC<{t: number}> = ({t}) => {
  const files = ['setup.md', 'prompts.md', 'config.json'];
  return (
    <Stage>
      <Eyebrow t={t} y={0}>The setup you use every day</Eyebrow>
      <Panel x={30} y={40} w={820} h={116} t={t} at={0.1}>
        {files.map((f, i) => <Chip key={f} icon="file" x={22 + i * 262} y={26} w={246} t={t} at={0.35 + i * 0.16}>{f}</Chip>)}
      </Panel>
      <Arrow x={440} y={164} t={t} at={0.95} len={34} />
      <Panel x={30} y={216} w={820} h={190} t={t} at={1.2} hi>
        <div style={{position: 'absolute', left: 0, top: 26, width: 820, display: 'flex', justifyContent: 'center', ...rise(t, 1.45, 0.6, 10)}}><Tile n="cube" s={86} /></div>
        <div style={{position: 'absolute', left: 0, top: 128, width: 820, textAlign: 'center', fontSize: 38, fontWeight: 650, letterSpacing: '-0.03em', ...rise(t, 1.6, 0.6, 10)}}>Packaged as a product</div>
      </Panel>
      <Arrow x={440} y={414} t={t} at={2.0} len={34} />
      <Panel x={30} y={466} w={820} h={176} t={t} at={2.3}>
        <div style={{position: 'absolute', left: 30, top: 18, fontFamily: MONO, fontSize: 18, letterSpacing: '0.2em', color: MUTE}}>ON PROMPTED</div>
        {[0, 1, 2].map((i) => {
          const mid = i === 1;
          const lift = ramp(t, 2.9, 0.7);
          return (
            <div key={i} style={{position: 'absolute', left: 30 + i * 262, top: 56 + (mid ? -6 * lift : 0), width: 246, height: 96, borderRadius: 24, boxSizing: 'border-box', background: mid ? 'linear-gradient(180deg,#1a1e36,#0f1224)' : 'rgba(255,255,255,.035)', border: `1px solid ${mid ? 'rgba(143,161,255,.5)' : 'rgba(255,255,255,.08)'}`, boxShadow: mid ? '0 20px 40px -18px rgba(61,90,254,.6), inset 0 1px 0 rgba(255,255,255,.1)' : 'none', display: 'flex', alignItems: 'center', gap: 16, padding: '0 20px', ...rise(t, 2.5 + i * 0.12, 0.5, 12)}}>
              <Tile n={['video', 'cube', 'chart'][i]} s={50} hi={mid} />
              <div style={{flex: 1}}>
                <div style={{height: 11, borderRadius: 6, width: mid ? '90%' : '80%', background: mid ? 'rgba(255,255,255,.7)' : 'rgba(255,255,255,.16)'}} />
                <div style={{height: 9, borderRadius: 5, width: '55%', marginTop: 10, background: mid ? 'rgba(143,161,255,.6)' : 'rgba(255,255,255,.09)'}} />
              </div>
              {mid && <div style={{position: 'absolute', right: 14, top: 12, display: 'flex', alignItems: 'center', gap: 6, fontFamily: MONO, fontSize: 14, letterSpacing: '0.14em', color: BLUE_HI}}><span style={{width: 7, height: 7, borderRadius: 4, background: BLUE_HI, opacity: 0.4 + 0.6 * lift}} />LIVE</div>}
            </div>
          );
        })}
      </Panel>
    </Stage>
  );
};

// 2. We build the installer. We build the sales page. We sell it for you.
export const ThreeSteps: React.FC<{t: number}> = ({t}) => {
  const card = (n: number, title: string, y: number, at: number, body: React.ReactNode) => (
    <Panel x={30} y={y} w={820} h={198} t={t} at={at}>
      <div style={{position: 'absolute', left: 28, top: 22, display: 'flex', alignItems: 'center', gap: 16}}>
        <div style={{width: 38, height: 38, borderRadius: 19, boxSizing: 'border-box', border: '1.5px solid rgba(143,161,255,.7)', color: BLUE_HI, fontFamily: MONO, fontSize: 20, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{n}</div>
        <div style={{fontSize: 33, fontWeight: 650, letterSpacing: '-0.03em'}}>{title}</div>
      </div>
      {body}
    </Panel>
  );
  const line = (txt: string, at: number, ok?: boolean) => (
    <div style={{display: 'flex', alignItems: 'center', gap: 12, height: 31, ...rise(t, at, 0.35, 6)}}>
      {ok ? <Ico n="tick" s={22} c={BLUE_HI} w={2.4} /> : <span style={{width: 22, color: DIM}}>$</span>}
      <span style={{fontFamily: MONO, fontSize: 23, color: ok ? INK : MUTE, letterSpacing: '-0.02em'}}>{txt}</span>
    </div>
  );
  const bar = (w: number, h: number, at: number, col = 'rgba(255,255,255,.16)') => <div style={{height: h, borderRadius: h / 2, width: w * ramp(t, at, 0.6), background: col}} />;
  const curve = 'M0 70 C60 68 90 40 140 44 S230 62 290 34 S380 14 440 6';
  const dl = 520 * ramp(t, 3.6, 1.2);
  return (
    <Stage>
      {card(1, 'We build the installer', 0, 0.05,
        <div style={{position: 'absolute', left: 28, top: 76, width: 764, height: 112, borderRadius: 18, boxSizing: 'border-box', padding: '8px 22px', background: '#06070d', border: '1px solid rgba(255,255,255,.07)'}}>
          {line(typed('install your-workflow', t, 0.5, 0.7), 0.4)}
          {line('installer built', 1.3, true)}
          {line('one command to run', 1.6, true)}
        </div>)}
      {card(2, 'We build the sales page', 226, 1.9,
        <div style={{position: 'absolute', left: 28, top: 76, width: 764, height: 102, borderRadius: 18, boxSizing: 'border-box', background: '#06070d', border: '1px solid rgba(255,255,255,.07)', overflow: 'hidden'}}>
          <div style={{display: 'flex', gap: 7, padding: '10px 16px'}}>{[0, 1, 2].map((d) => <span key={d} style={{width: 9, height: 9, borderRadius: 5, background: 'rgba(255,255,255,.18)'}} />)}</div>
          <div style={{position: 'absolute', left: 24, top: 40, width: 300}}>{bar(290, 14, 2.4, 'rgba(255,255,255,.55)')}<div style={{height: 10}} />{bar(210, 10, 2.7)}</div>
          <div style={{position: 'absolute', left: 372, top: 34, width: 160, height: 56, borderRadius: 12, background: 'linear-gradient(135deg,#3b4fd6,#16205a)', border: '1px solid rgba(255,255,255,.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: ramp(t, 2.9, 0.5)}}><Ico n="play" s={24} c="#fff" w={1.8} /></div>
          <div style={{position: 'absolute', left: 560, top: 40, ...rise(t, 3.2, 0.5, 8)}}><Pill s={22} style={{padding: '9px 26px'}}>Get it</Pill></div>
        </div>)}
      {card(3, 'We sell it for you', 452, 3.5,
        <div style={{position: 'absolute', left: 28, top: 74, width: 764, height: 106}}>
          <svg width={764} height={106} viewBox="0 0 764 106">
            <defs><linearGradient id="ar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={BLUE} stopOpacity=".38" /><stop offset="1" stopColor={BLUE} stopOpacity="0" /></linearGradient></defs>
            <g transform="translate(270 12) scale(1.0 1)">
              <path d={curve + ' L440 94 L0 94 Z'} fill="url(#ar)" opacity={c01((t - 4.0) / 0.8)} />
              <path d={curve} stroke={BLUE_HI} strokeWidth={2.4} fill="none" strokeLinecap="round" strokeDasharray={520} strokeDashoffset={520 - dl} />
            </g>
          </svg>
          <div style={{position: 'absolute', left: 0, top: 18, fontFamily: MONO, fontSize: 18, letterSpacing: '0.2em', color: MUTE, ...rise(t, 3.7, 0.5, 6)}}>LIVE ON PROMPTED</div>
          <div style={{position: 'absolute', left: 0, top: 54, display: 'flex', alignItems: 'center', gap: 10, fontSize: 25, color: INK, ...rise(t, 3.9, 0.5, 6)}}><Tile n="cube" s={34} />Your workflow</div>
        </div>)}
    </Stage>
  );
};

// 3. We handle checkout, refunds and support.
export const HandleRows: React.FC<{t: number}> = ({t}) => {
  const rows = [
    {n: 'card', h: 'Checkout', s: 'Payment taken, receipt sent'},
    {n: 'refund', h: 'Refunds', s: 'Requests handled for you'},
    {n: 'headset', h: 'Support', s: "Buyers' questions answered"},
  ];
  return (
    <Stage>
      <Eyebrow t={t} y={0}>We handle</Eyebrow>
      {rows.map((r, i) => {
        const at = 0.25 + i * 0.85;
        const k = ramp(t, at + 0.55, 0.5);
        return (
          <Panel key={r.h} x={30} y={46 + i * 196} w={820} h={178} t={t} at={at} hi={k > 0.5 && i === 2}>
            <div style={{position: 'absolute', left: 32, top: 51}}><Tile n={r.n} s={76} hi={k > 0.2} /></div>
            <div style={{position: 'absolute', left: 140, top: 46, fontSize: 40, fontWeight: 650, letterSpacing: '-0.03em'}}>{r.h}</div>
            <div style={{position: 'absolute', left: 140, top: 100, fontSize: 25, color: MUTE}}>{r.s}</div>
            <div style={{position: 'absolute', right: 34, top: 66}}><Tick p={k} s={46} hollow={k < 0.05} /></div>
          </Panel>
        );
      })}
    </Stage>
  );
};

// 4. You get paid for every sale: notifications land, the payout completes.
export const PaidSales: React.FC<{t: number}> = ({t}) => {
  const rows = [['now', 0.2], ['2m ago', 0.7], ['5m ago', 1.2]] as const;
  const prog = ramp(t, 1.9, 1.3);
  const done = ramp(t, 3.2, 0.5);
  return (
    <Stage>
      <Eyebrow t={t} y={0}>Every sale</Eyebrow>
      {rows.map(([ago, at], i) => (
        <Panel key={i} x={30} y={40 + i * 108} w={820} h={94} t={t} at={at} r={26}>
          <div style={{position: 'absolute', left: 24, top: 21}}><Logo s={52} /></div>
          <div style={{position: 'absolute', left: 100, top: 14, fontFamily: MONO, fontSize: 16, letterSpacing: '0.2em', color: MUTE}}>PROMPTED</div>
          <div style={{position: 'absolute', left: 100, top: 40, fontSize: 31, fontWeight: 620, letterSpacing: '-0.02em'}}>New sale</div>
          <div style={{position: 'absolute', right: 28, top: 18, fontFamily: MONO, fontSize: 18, color: DIM}}>{ago}</div>
        </Panel>
      ))}
      <Panel x={30} y={376} w={820} h={250} t={t} at={1.7} hi>
        <div style={{position: 'absolute', left: 36, top: 28, fontFamily: MONO, fontSize: 18, letterSpacing: '0.2em', color: MUTE}}>PAYOUT</div>
        <div style={{position: 'absolute', left: 36, top: 74, display: 'flex', alignItems: 'center', width: 748, gap: 0}}>
          <Tile n="card" s={64} hi={false} />
          <div style={{position: 'relative', flex: 1, height: 64, margin: '0 18px'}}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 31, height: 2, background: 'rgba(255,255,255,.1)'}} />
            <div style={{position: 'absolute', left: 0, top: 31, height: 2, width: `${prog * 100}%`, background: BLUE_HI}} />
            <div style={{position: 'absolute', left: `calc(${prog * 100}% - 9px)`, top: 22, width: 18, height: 18, borderRadius: 9, background: '#fff', boxShadow: '0 0 0 5px rgba(143,161,255,.25)', opacity: c01(1 - (done - 0.2) * 3)}} />
          </div>
          <Tile n="user" s={64} hi={done > 0.3} />
        </div>
        <div style={{position: 'absolute', left: 0, top: 168, width: 820, display: 'flex', justifyContent: 'center', ...rise(t, 3.2, 0.5, 10)}}>
          <Pill s={28} icon="tick" style={{padding: '12px 30px'}}>Paid out to you</Pill>
        </div>
      </Panel>
    </Stage>
  );
};

// 5. You keep doing what you're good at. We handle the rest.
export const KeepDoing: React.FC<{t: number}> = ({t}) => {
  const rest = [
    {n: 'terminal', h: 'Installer'},
    {n: 'window', h: 'Sales page'},
    {n: 'card', h: 'Selling'},
    {n: 'headset', h: 'Support'},
  ];
  return (
    <Stage>
      <Panel x={30} y={0} w={820} h={124} t={t} at={0.05}>
        <div style={{position: 'absolute', left: 28, top: 24}}><Tile n="video" s={76} /></div>
        {[['bulb', 'Ideas', 130], ['video', 'Filming', 128], ['mic', 'Your voice', 190]].reduce<{x: number; els: React.ReactNode[]}>((a, [ic, lb, w], i) => {
          a.els.push(<Chip key={lb as string} icon={ic as string} x={a.x} y={30} w={w as number + 46} h={64} t={t} at={0.3 + i * 0.18}>{lb}</Chip>);
          a.x += (w as number) + 46 + 12;
          return a;
        }, {x: 128, els: []}).els}
      </Panel>
      <div style={{position: 'absolute', left: 0, top: 148, width: 880, textAlign: 'center', fontSize: 48, fontWeight: 650, letterSpacing: '-0.035em', color: BLUE_HI, ...rise(t, 1.3, 0.7, 14)}}>We handle the rest</div>
      <Panel x={30} y={222} w={820} h={414} t={t} at={1.5} r={32}>
        {rest.map((r, i) => {
          const k = ramp(t, 1.9 + i * 0.4, 0.5);
          return (
            <div key={r.h} style={{position: 'absolute', left: 22, top: 22 + i * 94, width: 776, height: 82, borderRadius: 22, boxSizing: 'border-box', background: 'rgba(255,255,255,.03)', border: '1px solid rgba(255,255,255,.07)', display: 'flex', alignItems: 'center', gap: 20, padding: '0 22px', ...rise(t, 1.75 + i * 0.4, 0.5, 10)}}>
              <Ico n={r.n} s={32} c={BLUE_HI} />
              <div style={{flex: 1, fontSize: 33, fontWeight: 620, letterSpacing: '-0.025em'}}>{r.h}</div>
              <Tick p={k} s={40} hollow={k < 0.05} />
            </div>
          );
        })}
      </Panel>
    </Stage>
  );
};

import React from 'react';
import {c01, ramp} from './Elements';
import {Arrow, Caret, Chip, DIM, Eyebrow, Hair, Ico, INK, Logo, MONO, MUTE, BLUE, BLUE_HI, Panel, Pill, Pointer, Stage, Tick, Tile, rise, typed} from './Lux';

// Row 8 (Reference 2): "Are you a creator building with AI? ... a marketplace whose only job is selling your AI workflow."

// 1. A creator, building with AI, reaches Prompted.
export const CreatorReach: React.FC<{t: number}> = ({t}) => {
  return (
    <Stage>
      <Panel x={30} y={20} w={820} h={190} t={t} at={0.1}>
        <div style={{position: 'absolute', left: 30, top: 28, display: 'flex', alignItems: 'center', gap: 22}}>
          <Tile n="user" s={84} hi={false} />
          <div>
            <div style={{fontFamily: MONO, fontSize: 17, letterSpacing: '0.2em', color: MUTE}}>CREATOR</div>
            <div style={{fontSize: 38, fontWeight: 650, letterSpacing: '-0.03em', marginTop: 4}}>Building with AI</div>
          </div>
        </div>
        {['terminal', 'sparkle', 'sliders'].map((n, i) => (
          <Chip key={n} icon={n} x={30 + i * 262} y={128} w={246} h={44} t={t} at={0.5 + i * 0.2}>{['agents', 'prompts', 'workflows'][i]}</Chip>
        ))}
      </Panel>
      <Arrow x={440} y={222} t={t} at={1.2} len={64} />
      <Panel x={30} y={318} w={820} h={290} t={t} at={1.6} hi>
        <div style={{position: 'absolute', left: 0, top: 36, width: 820, display: 'flex', justifyContent: 'center', ...rise(t, 1.9, 0.6, 10)}}><Logo s={96} /></div>
        <div style={{position: 'absolute', left: 0, top: 150, width: 820, textAlign: 'center', fontSize: 42, fontWeight: 650, letterSpacing: '-0.03em', ...rise(t, 2.1, 0.6, 10)}}>Contact Prompted</div>
        <div style={{position: 'absolute', left: 0, top: 208, width: 820, display: 'flex', justifyContent: 'center', ...rise(t, 2.4, 0.6, 10)}}>
          <Pill s={25} icon="mail" solid={false} style={{padding: '12px 28px', fontFamily: MONO, fontWeight: 500}}>hello@prompted.sh</Pill>
        </div>
      </Panel>
    </Stage>
  );
};

// 2. A marketplace whose only job is selling your workflow: grid of listings, yours rises.
const LIST = [
  ['file', 'Meeting recap'], ['video', 'Clip finder'], ['mail', 'Inbox triage'],
  ['chart', 'Weekly report'], ['globe', 'Site audit'], ['mic', 'Podcast notes'],
];
export const Marketplace: React.FC<{t: number}> = ({t}) => {
  const lift = ramp(t, 2.6, 0.8);
  return (
    <Stage>
      <Eyebrow t={t} y={0}>Prompted marketplace</Eyebrow>
      <Panel x={30} y={44} w={820} h={590} t={t} at={0.1} r={34}>
        <div style={{position: 'absolute', left: 30, top: 26, right: 30, height: 56, borderRadius: 18, boxSizing: 'border-box', background: 'rgba(255,255,255,.04)', border: '1px solid rgba(255,255,255,.08)', display: 'flex', alignItems: 'center', gap: 14, padding: '0 20px', ...rise(t, 0.4, 0.5, 8)}}>
          <Ico n="search" s={26} c={MUTE} />
          <span style={{fontFamily: MONO, fontSize: 21, color: DIM}}>AI workflows</span>
        </div>
        {LIST.map(([ic, name], i) => {
          const col = i % 2, row = Math.floor(i / 2), mine = i === 4;
          const l = 30 + col * 390, tp = 106 + row * 154;
          return (
            <div key={name} style={{position: 'absolute', left: l, top: tp - (mine ? 8 * lift : 0), width: 370, height: 138, borderRadius: 26, boxSizing: 'border-box', padding: '0 24px', display: 'flex', alignItems: 'center', gap: 20, background: mine ? 'linear-gradient(180deg,#1a1e36,#0f1224)' : 'rgba(255,255,255,.03)', border: `1px solid ${mine ? 'rgba(143,161,255,.55)' : 'rgba(255,255,255,.07)'}`, boxShadow: mine ? `0 ${20 + 12 * lift}px 44px -18px rgba(61,90,254,.65), inset 0 1px 0 rgba(255,255,255,.1)` : 'none', opacity: mine ? 1 : 1 - 0.45 * lift, ...rise(t, 0.7 + i * 0.12, 0.5, 14)}}>
              <Tile n={ic} s={64} hi={mine && lift > 0.1} on={mine ? 1 : 0.6} />
              <div>
                <div style={{fontSize: 27, fontWeight: 620, letterSpacing: '-0.025em'}}>{name}</div>
                <div style={{height: 9, width: 92, borderRadius: 5, marginTop: 12, background: mine ? 'rgba(143,161,255,.6)' : 'rgba(255,255,255,.1)'}} />
              </div>
              {mine && <div style={{position: 'absolute', right: 16, top: 12, fontFamily: MONO, fontSize: 14, letterSpacing: '0.16em', color: BLUE_HI, opacity: lift}}>YOURS</div>}
            </div>
          );
        })}
      </Panel>
    </Stage>
  );
};

// 3. You tell us what it does and the results you get (form fills in).
export const TellUs: React.FC<{t: number}> = ({t}) => {
  const a = 'Turns raw call notes into a clean client brief.';
  const b = 'Briefs ready before the next call.';
  const aT = typed(a, t, 0.8, 1.6), bT = typed(b, t, 2.8, 1.3);
  const field = (label: string, y: number, h: number, txt: string, active: boolean, ic: string) => (
    <div style={{position: 'absolute', left: 0, top: y, width: 760, ...rise(t, y > 100 ? 2.3 : 0.4, 0.5, 10)}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 12, fontFamily: MONO, fontSize: 18, letterSpacing: '0.2em', color: active ? BLUE_HI : MUTE}}><Ico n={ic} s={22} c={active ? BLUE_HI : MUTE} />{label}</div>
      <div style={{marginTop: 14, height: h, borderRadius: 20, boxSizing: 'border-box', padding: '20px 24px', background: '#06070d', border: `1px solid ${active ? 'rgba(143,161,255,.6)' : 'rgba(255,255,255,.09)'}`, boxShadow: active ? '0 0 0 4px rgba(61,90,254,.14)' : 'none', fontSize: 32, lineHeight: 1.3, fontWeight: 520, letterSpacing: '-0.02em'}}>
        {txt}{active && <Caret t={t} h={34} />}
      </div>
    </div>
  );
  const doneB = t > 4.2;
  return (
    <Stage>
      <Panel x={30} y={20} w={820} h={600} t={t} at={0.1} r={34}>
        <div style={{position: 'absolute', left: 30, top: 30}}>
          {field('WHAT IT DOES', 0, 118, aT, t < 2.5, 'terminal')}
          {field('THE RESULTS YOU GET', 220, 118, bT, t >= 2.5 && !doneB, 'chart')}
        </div>
        <div style={{position: 'absolute', left: 0, top: 504, width: 820, display: 'flex', justifyContent: 'center', ...rise(t, 4.3, 0.5, 10)}}><Pill s={26} icon="tick" style={{padding: '12px 32px'}}>Sent to Prompted</Pill></div>
      </Panel>
    </Stage>
  );
};

// 4. Our team tests it, packages it, builds the installer and the sales page.
export const TeamBuilds: React.FC<{t: number}> = ({t}) => {
  const steps = [['shield', 'Tested'], ['folder', 'Packaged'], ['terminal', 'Installer built'], ['window', 'Sales page built']];
  return (
    <Stage>
      <Eyebrow t={t} y={0}>Our team</Eyebrow>
      {steps.map(([ic, lb], i) => {
        const at = 0.3 + i * 0.95, k = ramp(t, at + 0.55, 0.5);
        return (
          <React.Fragment key={lb}>
            <Panel x={30} y={44 + i * 150} w={820} h={122} t={t} at={at} r={28} hi={i === 3 && k > 0.5}>
              <div style={{position: 'absolute', left: 28, top: 23}}><Tile n={ic} s={76} hi={k > 0.2} /></div>
              <div style={{position: 'absolute', left: 130, top: 20, fontSize: 38, fontWeight: 640, letterSpacing: '-0.03em'}}>{lb}</div>
              <div style={{position: 'absolute', left: 130, top: 86, width: 480, height: 5, borderRadius: 3, background: 'rgba(255,255,255,.08)'}}><div style={{width: `${k * 100}%`, height: '100%', borderRadius: 3, background: BLUE_HI}} /></div>
              <div style={{position: 'absolute', right: 32, top: 38}}><Tick p={k} s={46} hollow={k < 0.05} /></div>
            </Panel>
            {i < 3 && <Hair x={440} y={166 + i * 150} w={28} h={2} vertical t={t} at={at + 0.7} d={0.3} />}
          </React.Fragment>
        );
      })}
    </Stage>
  );
};

// 5. Every sale is paid out to you: separate sales merge into one payout.
export const PayoutFlow: React.FC<{t: number}> = ({t}) => {
  const p = ramp(t, 2.0, 1.2);
  const land = ramp(t, 3.3, 0.6);
  return (
    <Stage>
      <Eyebrow t={t} y={0}>Every sale</Eyebrow>
      {[0, 1, 2].map((i) => {
        const at = 0.25 + i * 0.5, k = ramp(t, at + 0.6, 0.5);
        return (
          <Panel key={i} x={30} y={44 + i * 98} w={820} h={84} t={t} at={at} r={24}>
            <div style={{position: 'absolute', left: 24, top: 17}}><Logo s={50} /></div>
            <div style={{position: 'absolute', left: 96, top: 14, fontFamily: MONO, fontSize: 15, letterSpacing: '0.2em', color: MUTE}}>PROMPTED</div>
            <div style={{position: 'absolute', left: 96, top: 38, fontSize: 29, fontWeight: 620, letterSpacing: '-0.02em'}}>New sale</div>
            <div style={{position: 'absolute', right: 26, top: 19}}><Tick p={k} s={46} hollow={k < 0.05} /></div>
          </Panel>
        );
      })}
      {[0, 1, 2].map((i) => <Hair key={i} x={440} y={338} w={30} h={2} vertical t={t} at={1.7 + i * 0.1} d={0.3} />)}
      <Panel x={30} y={380} w={820} h={240} t={t} at={1.8} hi>
        <div style={{position: 'absolute', left: 36, top: 30, fontFamily: MONO, fontSize: 18, letterSpacing: '0.2em', color: MUTE}}>PAYOUT</div>
        <div style={{position: 'absolute', left: 36, top: 80, display: 'flex', alignItems: 'center', gap: 22}}>
          <Tile n="card" s={92} hi={land > 0.2} />
          <div>
            <div style={{fontSize: 44, fontWeight: 650, letterSpacing: '-0.03em'}}>Paid out to you</div>
            <div style={{marginTop: 14, width: 420, height: 6, borderRadius: 3, background: 'rgba(255,255,255,.08)'}}><div style={{width: `${p * 100}%`, height: '100%', borderRadius: 3, background: BLUE_HI}} /></div>
          </div>
        </div>
        <div style={{position: 'absolute', right: 40, top: 94}}><Tick p={land} s={64} hollow={land < 0.05} /></div>
      </Panel>
    </Stage>
  );
};

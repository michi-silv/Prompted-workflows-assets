import React from 'react';
import {c01, ramp} from './Elements';
import {AgentFlowGraph, AgentToolsGraph, ChainGraph} from './Flow';
import {BLUE_HI, DIM, Ico, INK, DmCard, Logo, MONO, MUTE, Panel, Pill, Stage, Tick, Tile, rise} from './Lux';

// R7 scene 1: the workflow you already use becomes a product on Prompted.
export const SetupToProduct: React.FC<{t: number}> = ({t}) => {
  const frame = ramp(t, 3.4, 0.6);
  const live = ramp(t, 4.4, 0.6);
  return (
    <Stage>
      <AgentFlowGraph t={t} frame={frame} />
      <div style={{position: 'absolute', left: 30, top: 6, display: 'flex', alignItems: 'center', gap: 10, padding: '8px 16px', borderRadius: 999, background: 'rgba(61,90,254,.2)', border: '1px solid rgba(143,161,255,.5)', fontFamily: MONO, fontSize: 16, letterSpacing: '0.16em', color: BLUE_HI, opacity: frame, transform: 'translateY(-14px)'}}>YOUR WORKFLOW</div>
      <Panel x={0} y={516} w={880} h={120} t={t} at={4.0} hi>
        <div style={{position: 'absolute', left: 40, top: 18, display: 'flex', alignItems: 'center', gap: 22}}>
          <Tile n="cube" s={84} />
          <div>
            <div style={{fontSize: 38, fontWeight: 650, letterSpacing: '-0.03em'}}>Packaged as a product</div>
            <div style={{fontFamily: MONO, fontSize: 17, letterSpacing: '0.2em', color: MUTE, marginTop: 6}}>ON PROMPTED</div>
          </div>
        </div>
        <div style={{position: 'absolute', right: 40, top: 48, display: 'flex', alignItems: 'center', gap: 8, fontFamily: MONO, fontSize: 18, letterSpacing: '0.16em', color: BLUE_HI}}><span style={{width: 9, height: 9, borderRadius: 5, background: BLUE_HI, opacity: 0.4 + 0.6 * live}} />LIVE</div>
      </Panel>
    </Stage>
  );
};

// R8 scene 1: a creator's AI workflow (agent with model, memory, tools), then Contact Prompted.
export const CreatorReach: React.FC<{t: number}> = ({t}) => (
  <Stage>
    <AgentToolsGraph t={t} />
    <DmCard x={0} y={470} w={880} h={160} t={t} at={3.0} eyebrow="BUILT WITH AI?" />
  </Stage>
);

// R9 scene 4: show it working, start to finish (chain runs node by node).
export const ShowWorking: React.FC<{t: number}> = ({t}) => {
  const prog = ramp(t, 0.6, 2.8);
  const done = ramp(t, 3.5, 0.4);
  const idx = prog < 0.12 ? 0 : prog < 0.97 ? 1 : 2;
  return (
    <Stage>
      <ChainGraph t={t} />
      <Panel x={0} y={448} w={880} h={188} t={t} at={0.8} r={30}>
        <div style={{position: 'absolute', left: 64, top: 34, width: 752, height: 6, borderRadius: 3, background: 'rgba(255,255,255,.08)'}}>
          <div style={{width: `${prog * 100}%`, height: '100%', borderRadius: 3, background: BLUE_HI}} />
          <div style={{position: 'absolute', left: `calc(${prog * 100}% - 9px)`, top: -6, width: 18, height: 18, borderRadius: 9, background: '#fff', boxShadow: '0 0 0 5px rgba(143,161,255,.25)'}} />
        </div>
        <div style={{position: 'absolute', left: 64, top: 62, width: 752, display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontSize: 18, letterSpacing: '0.18em'}}>
          {['START', 'RUNNING', 'DONE'].map((s, i) => <span key={s} style={{color: i <= idx ? INK : DIM}}>{s}</span>)}
        </div>
        <div style={{position: 'absolute', left: 0, top: 108, width: 880, display: 'flex', justifyContent: 'center', opacity: done, transform: `translateY(${(1 - done) * 10}px)`}}><Pill s={26} icon="tick" style={{padding: '12px 32px'}}>Works, start to finish</Pill></div>
      </Panel>
    </Stage>
  );
};

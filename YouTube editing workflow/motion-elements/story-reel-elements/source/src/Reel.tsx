import React from 'react';
import {Audio, Easing, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import words from './words.json';
import {sceneVisual} from './Scenes';
import {back, c01, eo} from './Elements';

const FPS = 30;
const W = words as {w: string; s: number; e: number}[];
const A = (f: string) => staticFile('a/' + f);
const ei = Easing.bezier(0.5, 0, 0.75, 0);

// Story reel. 0 growth opening | 1 your week (15 h) | 2 meet the workflow + editor | 3 you film / workflow does the rest
// 4 agent list | 5 nine agents | 6 runs inside Claude, one command | 7 several people comment YOUTUBE | 8 Carpe promptum
const SC = [0, W[18].s - 0.1, W[30].s - 0.1, W[37].s - 0.1, W[45].s - 0.1, W[53].s - 0.1, W[62].s - 0.1, W[76].s - 0.1, W[91].s - 0.05];
// how much faster each story animation plays so it finishes inside its scene
const K = [1.0, 1.0, 1.9, 1.8, 1.5, 1.7, 1.2, 1.6];
const CARPE = W[91].s;
const END = W[W.length - 1].e + 0.35;
export const TOTAL_FRAMES = Math.round(END * FPS);
export const PLACEHOLDER = false;

const Bg: React.FC = () => {
  const f = useCurrentFrame();
  const k = f / TOTAL_FRAMES;
  return <Img src={staticFile('bg-smoke.png')} style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${1 + 0.05 * k})`, transformOrigin: '540px 1500px'}} />;
};

const Logo: React.FC = () => {
  const f = useCurrentFrame();
  const p = eo(c01(f / 18));
  if (f / FPS >= CARPE - 0.05) return null;
  return <Img src={A('prompted-symbol.svg')} style={{position: 'absolute', left: 512, top: 206, width: 56, borderRadius: 16, opacity: p, border: '1.5px solid rgba(190,200,255,.55)', boxShadow: '0 0 26px rgba(124,140,255,.55)'}} />;
};

const Prompty: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const op = 1 - c01((t - (CARPE - 0.15)) / 0.25);
  if (op <= 0.001) return null;
  return (
    <div style={{position: 'absolute', left: -320, top: 960, width: 1720, height: 961, opacity: op, filter: 'drop-shadow(0 0 40px rgba(61,90,254,.35))'}}>
      {PLACEHOLDER ? (
        <Img src={A('mic_02_alpha.png')} style={{width: 1720, display: 'block'}} />
      ) : (
        <OffthreadVideo src={staticFile('prompty/heygen_alpha.webm')} muted transparent style={{width: 1720, display: 'block'}} />
      )}
    </div>
  );
};

const Scene9 = (t: number) => {
  const p = back(t / 0.4);
  const cur = Math.floor(t * 4) % 2 === 0 || t > 1;
  return (
    <>
      <div style={{position: 'absolute', left: 390, top: 700, width: 300, height: 300, transform: `scale(${0.6 + 0.4 * p})`, opacity: c01(t / 0.12)}}>
        <Img src={A('prompted-symbol.svg')} style={{width: 300, height: 300, borderRadius: 80, boxShadow: '0 40px 100px -10px rgba(61,90,254,.6)', border: '1.5px solid rgba(190,200,255,.35)'}} />
        <div style={{position: 'absolute', right: 40, bottom: 48, width: 68, height: 18, borderRadius: 6, background: '#3D5AFE', opacity: cur ? 1 : 0.15}} />
      </div>
      <div style={{position: 'absolute', left: 0, width: 1080, top: 1030, textAlign: 'center', fontFamily: 'Bricolage Grotesque', fontWeight: 800, fontSize: 84, letterSpacing: -2, color: '#fff', opacity: c01((t - 0.25) / 0.3), transform: `translateY(${(1 - eo(c01((t - 0.25) / 0.5))) * 24}px)`}}>prompted.sh</div>
    </>
  );
};

const Scene: React.FC<{i: number}> = ({i}) => {
  const f = useCurrentFrame();
  const t0 = SC[i] * FPS;
  const t1 = i < SC.length - 1 ? SC[i + 1] * FPS : TOTAL_FRAMES + 30;
  if (f < t0 - 10 || f > t1 + 14) return null;
  const enter = i === 0 ? 1 : eo(c01((f - (t0 - 6)) / 20));
  const exit = i === SC.length - 1 ? 0 : ei(c01((f - (t1 - 6)) / 12));
  const op = enter * (1 - exit);
  const t = Math.max(0, f - t0) / FPS;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: op, transform: `translateY(${(1 - enter) * 50 - exit * 20}px) scale(${0.92 + 0.08 * enter + exit * 0.04})`, transformOrigin: '540px 560px', filter: enter < 1 || exit > 0 ? `blur(${(1 - enter) * 14 + exit * 10}px)` : 'none'}}>
      {i === SC.length - 1 ? Scene9(t) : sceneVisual(i, t * K[i])}
    </div>
  );
};

const norm = (w: string) => {
  const s = w.replace(/[.,?!:]+$/g, '');
  return /[a-z]/.test(s) ? s.toLowerCase() : s;
};
const Caption: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  if (t >= CARPE - 0.05) return null;
  let idx = -1;
  for (let k = 0; k < W.length; k++) if (t >= W[k].s) idx = k;
  if (idx < 0) return null;
  const w = W[idx];
  const nextS = idx + 1 < W.length ? W[idx + 1].s : 1e9;
  if (t > Math.min(nextS, w.e + 0.28)) return null;
  const age = (t - w.s) * FPS;
  const p = back(age / 6);
  return (
    <div style={{position: 'absolute', left: 0, width: 1080, top: 1385, textAlign: 'center', fontFamily: 'Bricolage Grotesque', fontWeight: 800, fontSize: 104, letterSpacing: '-0.025em', color: '#fff', textShadow: '0 4px 30px rgba(0,0,20,.7)', transform: `scale(${0.78 + 0.22 * p})`, opacity: c01(age / 2)}}>
      {norm(w.w)}
    </div>
  );
};

const sfx = (src: string, at: number, vol: number, dur = 2) => (
  <Sequence key={src + at} from={Math.max(0, Math.round(at * FPS))} durationInFrames={Math.round(dur * FPS)}>
    <Audio src={staticFile('sfx/' + src)} volume={vol} />
  </Sequence>
);

export const Reel: React.FC = () => (
  <div style={{position: 'absolute', inset: 0, background: '#050912', overflow: 'hidden'}}>
    <Bg />
    {SC.map((_s, i) => (
      <Scene key={i} i={i} />
    ))}
    <Prompty />
    <Logo />
    <Caption />
    <Audio src={staticFile('voice.wav')} startFrom={3} volume={1} />
    <Audio src={staticFile('sfx/bed.wav')} volume={0.5} />
    {sfx('riser_hook.wav', 0, 0.2, 3)}
    {SC.slice(1, 8).map((s) => sfx('swoosh.mp3', s - 0.12, 0.2))}
    {[SC[0] + 1.2, SC[0] + 2.6, SC[0] + 4.1, SC[1] + 2.2, SC[2] + 0.2, SC[3] + 0.9, SC[4] + 0.8, SC[5] + 1.0, SC[6] + 1.8, SC[7] + 0.2, SC[7] + 0.5, SC[7] + 0.8, SC[7] + 1.1, SC[7] + 1.45].map((s) => sfx('pop.mp3', s, 0.16))}
    {sfx('pop.mp3', CARPE + 0.02, 0.22)}
  </div>
);

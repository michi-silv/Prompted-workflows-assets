import React from 'react';
import {Img, staticFile} from 'remotion';
import {loadFont as loadBricolage} from '@remotion/google-fonts/BricolageGrotesque';
import {loadFont as loadInter} from '@remotion/google-fonts/Inter';
import {loadFont as loadMono} from '@remotion/google-fonts/JetBrainsMono';
import {loadFont as loadPoppins} from '@remotion/google-fonts/Poppins';
import {AgentList, CommentStack, EditorTimeline, Fit, GrowthOpening, Hub, MeetPill, NodeGrid, StepsCards, WeekCard} from './Elements';

loadBricolage('normal', {weights: ['800'], subsets: ['latin']});
loadInter('normal', {weights: ['400', '500', '600', '700', '800'], subsets: ['latin']});
loadMono('normal', {weights: ['500'], subsets: ['latin']});
loadPoppins('normal', {weights: ['400', '500', '600'], subsets: ['latin']});

// The visual of each scene, drawn from live components (no slide backgrounds). t = seconds since the scene started.
export const sceneVisual = (i: number, t: number): React.ReactNode => {
  switch (i) {
    case 0: return <GrowthOpening t={t} />;
    case 1: return <Fit w={860} h={510} scale={1.02} top={420}><WeekCard t={t} /></Fit>;
    case 2: return (
      <>
        <Fit w={860} h={170} scale={0.94} top={288}><MeetPill t={t} /></Fit>
        <Fit w={880} h={560} scale={0.9} top={478}><EditorTimeline t={Math.max(0, t - 0.5)} /></Fit>
      </>
    );
    case 3: return <Fit w={866} h={730} scale={0.92} top={296}><StepsCards t={t} /></Fit>;
    case 4: return <Fit w={782} h={812} scale={0.84} top={296}><AgentList t={t} /></Fit>;
    case 5: return <Fit w={810} h={760} scale={0.92} top={300}><NodeGrid t={t} /></Fit>;
    case 6: return <Fit w={800} h={940} scale={0.84} top={290}><Hub t={t} /></Fit>;
    case 7: return <CommentStack t={t} />;
    default: return null;
  }
};

const WORDS = ['weekends', 'hours', '3', 'film', 'script', 'description', 'command', 'link', ''];
// Still of one scene at time t (used for the visual board).
export const SceneStill: React.FC<{i: number; t: number}> = ({i, t}) => {
  const last = i === 8;
  return (
    <div style={{position: 'absolute', inset: 0, background: '#050912', overflow: 'hidden', fontFamily: 'Inter, sans-serif'}}>
      <Img src={staticFile('bg-smoke.png')} style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920}} />
      {!last && <Img src={staticFile('a/prompted-symbol.svg')} style={{position: 'absolute', left: 512, top: 206, width: 56, borderRadius: 16, border: '1.5px solid rgba(190,200,255,.55)', boxShadow: '0 0 26px rgba(124,140,255,.55)'}} />}
      {last ? (
        <>
          <Img src={staticFile('a/prompted-symbol.svg')} style={{position: 'absolute', left: 390, top: 700, width: 300, height: 300, borderRadius: 80, boxShadow: '0 40px 100px -10px rgba(61,90,254,.6)'}} />
          <div style={{position: 'absolute', left: 0, width: 1080, top: 1030, textAlign: 'center', fontFamily: 'Bricolage Grotesque', fontWeight: 800, fontSize: 84, letterSpacing: -2, color: '#fff'}}>prompted.sh</div>
        </>
      ) : (
        <>
          {sceneVisual(i, t)}
          <Img src={staticFile(`a/mic_0${(i % 3) + 1}_alpha.png`)} style={{position: 'absolute', left: -320, top: 960, width: 1720, filter: 'drop-shadow(0 0 40px rgba(61,90,254,.35))'}} />
          <div style={{position: 'absolute', left: 0, width: 1080, top: 1385, textAlign: 'center', fontFamily: 'Bricolage Grotesque', fontWeight: 800, fontSize: 104, letterSpacing: '-0.025em', color: '#fff', textShadow: '0 4px 30px rgba(0,0,20,.7)'}}>{WORDS[i]}</div>
        </>
      )}
    </div>
  );
};

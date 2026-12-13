import React from 'react';
import {Img, staticFile} from 'remotion';
import {loadFont as loadBricolage} from '@remotion/google-fonts/BricolageGrotesque';
import {loadFont as loadInter} from '@remotion/google-fonts/Inter';
import {loadFont as loadMono} from '@remotion/google-fonts/JetBrainsMono';
import {loadFont as loadPoppins} from '@remotion/google-fonts/Poppins';
import {Fit} from './Elements';
import {CommentsDM} from './Lux';
import {HandleRows, KeepDoing, ThreeSteps} from './ScenesA';
import {Earnings8, MoneyRain, PaidSales7} from './Money';
import {Marketplace, TeamBuilds, TellUs} from './ScenesB';
import {SavesHours, ThreeQuestions, ThreeYeses, WeekUse} from './ScenesC';
import {CreatorReach, SetupToProduct, ShowWorking} from './ScenesFlow';

loadBricolage('normal', {weights: ['800'], subsets: ['latin']});
loadInter('normal', {weights: ['400', '500', '600', '700', '800'], subsets: ['latin']});
loadMono('normal', {weights: ['500'], subsets: ['latin']});
loadPoppins('normal', {weights: ['400', '500', '600'], subsets: ['latin']});

type C = React.FC<{t: number}>;
// per reel: 5 content scenes, then the comments scene, then the logo
export const REELS: C[][] = [
  [SetupToProduct, ThreeSteps, HandleRows, PaidSales7, KeepDoing],
  [CreatorReach, Marketplace, TellUs, TeamBuilds, Earnings8],
  [ThreeQuestions, WeekUse, SavesHours, ShowWorking, ThreeYeses],
];
export const WORDS: string[][] = [
  ['workflow', 'sell', 'support', 'paid', 'rest', 'link', ''],
  ['creator', 'marketplace', 'results', 'team', 'paid', 'link', ''],
  ['questions', 'one', 'two', 'three', 'yeses', 'link', ''],
];

const RAINS = (r: number, i: number) => (r === 0 && i === 3) || (r === 1 && i === 4);
const RS = [1.9, 0.9, 3.4];
export const SceneStill: React.FC<{r: number; i: number; t: number}> = ({r, i, t}) => {
  const last = i === 6;
  const Comp = REELS[r][i];
  return (
    <div style={{position: 'absolute', inset: 0, background: '#050912', overflow: 'hidden', fontFamily: 'Inter, sans-serif'}}>
      <Img src={staticFile('bg-smoke.png')} style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920}} />
      {!last && <Img src={staticFile('a/prompted-symbol.svg')} style={{position: 'absolute', left: 512, top: 206, width: 56, borderRadius: 16, border: '1.5px solid rgba(190,200,255,.55)', boxShadow: '0 0 26px rgba(124,140,255,.55)'}} />}
      {last ? (
        <>
          <Img src={staticFile('a/prompted-symbol.svg')} style={{position: 'absolute', left: 390, top: 700, width: 300, height: 300, borderRadius: 80, boxShadow: '0 40px 100px -10px rgba(61,90,254,.6)', border: '1.5px solid rgba(190,200,255,.35)'}} />
          <div style={{position: 'absolute', left: 0, width: 1080, top: 1030, textAlign: 'center', fontFamily: 'Bricolage Grotesque', fontWeight: 800, fontSize: 84, letterSpacing: -2, color: '#fff'}}>prompted.sh</div>
        </>
      ) : (
        <>
          {RAINS(r, i) ? <MoneyRain t={t} start={RS[r]} /> : null}
          {i === 5 ? <CommentsDM t={t} kw="CREATOR" /> : <Fit w={880} h={650} scale={1} top={300}><Comp t={t} /></Fit>}
          {RAINS(r, i) ? <MoneyRain t={t} start={RS[r] + 0.2} count={8} edge /> : null}
          <Img src={staticFile(`a/mic_0${((i + r) % 3) + 1}_alpha.png`)} style={{position: 'absolute', left: -320, top: 960, width: 1720, filter: 'drop-shadow(0 0 40px rgba(61,90,254,.35))'}} />
          <div style={{position: 'absolute', left: 0, width: 1080, top: 1385, textAlign: 'center', fontFamily: 'Bricolage Grotesque', fontWeight: 800, fontSize: 104, letterSpacing: '-0.025em', color: '#fff', textShadow: '0 4px 30px rgba(0,0,20,.7)'}}>{WORDS[r][i]}</div>
        </>
      )}
    </div>
  );
};

import React from 'react';
import {Composition, useCurrentFrame} from 'remotion';
import './Stills'; // loads the fonts
import {ramp} from './Elements';
import {INK, UI} from './Lux';
import {AgentFlowGraph, AgentToolsGraph, ChainGraph} from './Flow';
import {CommentsDM, DmCard} from './Lux';
import {HandleRows, KeepDoing, ThreeSteps} from './ScenesA';
import {Marketplace, TeamBuilds, TellUs} from './ScenesB';
import {SavesHours, ThreeQuestions, ThreeYeses, WeekUse} from './ScenesC';
import {CreatorReach, SetupToProduct, ShowWorking} from './ScenesFlow';
import {Earnings8, MoneyRain, PaidSales7, SaleNote} from './Money';

// Every element on its own, transparent background, 60 px margin for the glow. Render as WebM with alpha or as PNG.
// Scenes are drawn on the 880 x 650 stage used in the reels; full-frame layers (comments, money rain) on 1080 x 1920.
const M = 60;
type C = React.FC<{t: number}>;
const Wrap = (inner: C, ox = 0, oy = 0, margin = M): React.FC => () => {
  const t = useCurrentFrame() / 30;
  const Inner = inner;
  return (
    <div style={{position: 'absolute', inset: 0, background: 'transparent'}}>
      <div style={{position: 'absolute', left: margin - ox, top: margin - oy, width: margin === 0 ? 1080 : 880, height: margin === 0 ? 1920 : undefined, fontFamily: UI, color: INK}}><Inner t={t} /></div>
    </div>
  );
};

const FlowFrame: C = ({t}) => <AgentFlowGraph t={t} frame={ramp(t, 3.4, 0.6)} />;
const Tools: C = ({t}) => <AgentToolsGraph t={t} />;
const Chain: C = ({t}) => <ChainGraph t={t} />;
const Dm: C = ({t}) => <DmCard x={0} y={0} w={880} h={160} t={t} at={0.1} eyebrow="BUILT WITH AI?" />;
const Note: C = ({t}) => <SaleNote amount="$24.00" ago="now" x={0} y={0} w={880} t={t} at={0.1} />;
const Comments: C = ({t}) => <CommentsDM t={t} kw="CREATOR" />;
const Rain: C = ({t}) => <MoneyRain t={t} start={0.3} />;
const RainEdges: C = ({t}) => <MoneyRain t={t} start={0.3} count={8} edge />;

export const ELEMENTS: {id: string; w: number; h: number; sec: number; C: React.FC}[] = [
  // Reel 1: "Sell what you already use"
  {id: 'ac-01-workflow-becomes-a-product', w: 880, h: 650, sec: 6.0, C: Wrap(SetupToProduct)},
  {id: 'ac-02-we-build-the-installer', w: 880, h: 650, sec: 6.0, C: Wrap(ThreeSteps)},
  {id: 'ac-03-checkout-refunds-support', w: 880, h: 650, sec: 6.0, C: Wrap(HandleRows)},
  {id: 'ac-04-payment-notifications-and-earnings', w: 880, h: 650, sec: 6.0, C: Wrap(PaidSales7)},
  {id: 'ac-05-you-keep-doing-what-youre-good-at', w: 880, h: 650, sec: 6.0, C: Wrap(KeepDoing)},
  // Reel 2: "Creator marketplace"
  {id: 'ac-06-creator-building-with-ai-dm-us', w: 880, h: 650, sec: 6.0, C: Wrap(CreatorReach)},
  {id: 'ac-07-marketplace-listings', w: 880, h: 650, sec: 6.0, C: Wrap(Marketplace)},
  {id: 'ac-08-tell-us-what-it-does', w: 880, h: 650, sec: 6.0, C: Wrap(TellUs)},
  {id: 'ac-09-team-tests-packages-builds', w: 880, h: 650, sec: 6.0, C: Wrap(TeamBuilds)},
  {id: 'ac-10-earnings-dashboard', w: 880, h: 650, sec: 6.0, C: Wrap(Earnings8)},
  // Reel 3: "Three questions"
  {id: 'ac-11-three-questions', w: 880, h: 650, sec: 6.0, C: Wrap(ThreeQuestions)},
  {id: 'ac-12-used-every-week', w: 880, h: 650, sec: 6.0, C: Wrap(WeekUse)},
  {id: 'ac-13-saves-hours-or-does-what-you-couldnt', w: 880, h: 650, sec: 6.0, C: Wrap(SavesHours)},
  {id: 'ac-14-show-it-working-start-to-finish', w: 880, h: 650, sec: 6.0, C: Wrap(ShowWorking)},
  {id: 'ac-15-three-yeses-dm-us-earnings', w: 880, h: 650, sec: 6.0, C: Wrap(ThreeYeses)},
  // Reusable parts
  {id: 'ac-16-workflow-canvas-agent-with-branches', w: 880, h: 500, sec: 5.0, C: Wrap(FlowFrame)},
  {id: 'ac-17-workflow-canvas-agent-with-tools', w: 880, h: 440, sec: 4.5, C: Wrap(Tools)},
  {id: 'ac-18-workflow-canvas-eight-node-chain', w: 880, h: 420, sec: 4.5, C: Wrap(Chain)},
  {id: 'ac-19-you-should-dm-us-card', w: 880, h: 160, sec: 3.5, C: Wrap(Dm)},
  {id: 'ac-20-payment-notification', w: 880, h: 100, sec: 2.5, C: Wrap(Note)},
  {id: 'ac-21-people-comment-creator', w: 900, h: 700, sec: 5.0, C: Wrap(Comments, 90, 296)},
  {id: 'ac-22-money-rain-falling', w: 1080, h: 1920, sec: 6.0, C: Wrap(Rain, 0, 0, 0)},
  {id: 'ac-23-money-rain-edges', w: 1080, h: 1920, sec: 6.0, C: Wrap(RainEdges, 0, 0, 0)},
];

export const ElementCompositions: React.FC = () => (
  <>
    {ELEMENTS.map((e) => {
      const m = e.w === 1080 && e.h === 1920 ? 0 : M;
      return <Composition key={e.id} id={e.id} component={e.C} width={e.w + 2 * m} height={e.h + 2 * m} fps={30} durationInFrames={Math.round(e.sec * 30)} />;
    })}
  </>
);

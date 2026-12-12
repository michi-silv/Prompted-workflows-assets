import React from 'react';
import {Composition} from 'remotion';
import {useCurrentFrame} from 'remotion';
import {AgentList, CommentStack, EditorTimeline, GrowthOpening, Hub, MeetPill, NodeGrid, StepsCards, WeekCard} from './Elements';
import './Scenes'; // loads the fonts

// Every story element on its own, transparent background, 60 px margin for the glow. Render as WebM with alpha or as PNG.
const M = 60;
const Wrap = (inner: React.FC<{t: number}>, ox = 0, oy = 0): React.FC => () => {
  const t = useCurrentFrame() / 30;
  const C = inner;
  return (
    <div style={{position: 'absolute', inset: 0, background: 'transparent'}}>
      <div style={{position: 'absolute', left: M - ox, top: M - oy}}><C t={t} /></div>
    </div>
  );
};

export const ELEMENTS: {id: string; w: number; h: number; sec: number; C: React.FC}[] = [
  {id: 'el-01-channel-growth', w: 880, h: 760, sec: 5.2, C: Wrap(GrowthOpening, 100, 290)},
  {id: 'el-02-your-week', w: 860, h: 510, sec: 3.8, C: Wrap(WeekCard)},
  {id: 'el-03-meet-the-workflow-pill', w: 860, h: 170, sec: 2.5, C: Wrap(MeetPill)},
  {id: 'el-04-video-editor-timeline', w: 880, h: 560, sec: 5.4, C: Wrap(({t}) => <EditorTimeline t={t} />)},
  {id: 'el-05-you-film-workflow-handles-the-rest', w: 866, h: 730, sec: 4.0, C: Wrap(StepsCards)},
  {id: 'el-06-agent-list', w: 782, h: 812, sec: 4.2, C: Wrap(AgentList)},
  {id: 'el-07-nine-agents-grid', w: 810, h: 760, sec: 5.2, C: Wrap(NodeGrid)},
  {id: 'el-08-setup-hub-ready-to-run', w: 800, h: 940, sec: 5.2, C: Wrap(Hub)},
  {id: 'el-09-several-people-comment', w: 900, h: 680, sec: 4.0, C: Wrap(CommentStack, 90, 296)},
];

export const ElementCompositions: React.FC = () => (
  <>
    {ELEMENTS.map((e) => (
      <Composition key={e.id} id={e.id} component={e.C} durationInFrames={Math.round(e.sec * 30)} fps={30} width={e.w + 2 * M} height={e.h + 2 * M} />
    ))}
  </>
);

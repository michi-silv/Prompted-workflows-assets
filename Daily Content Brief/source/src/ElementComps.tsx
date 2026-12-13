import React from 'react';
import {Composition, useCurrentFrame} from 'remotion';
import './Fonts'; // loads the fonts
import {ApproveGate, BriefCard, BriefComments as BriefCommentsA, InstallScene, MorningOpening, StreakScene} from './Elements6';
import {BrandScene, BriefComments as BriefCommentsB, ClaudeScene, DraftsScene, FlagScene, PickScene, PlannerScene} from './Elements7';

// Every element on its own, transparent background, 60 px margin for the glow. Render as WebM with alpha or as PNG.
// The scenes are drawn on an 880 x 650 stage (as placed in the reels); the comment stacks on their own 900 x 700 area.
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
  // Reel: "No time to write for LinkedIn and X?" (Daily Content Brief, personal brand)
  {id: 'nt-01-day-planner-empty-slots', w: 880, h: 650, sec: 4.0, C: Wrap(PlannerScene)},
  {id: 'nt-02-more-time-struck-starting-point', w: 880, h: 650, sec: 3.4, C: Wrap(FlagScene)},
  {id: 'nt-03-sunrise-three-drafts', w: 880, h: 650, sec: 3.6, C: Wrap(DraftsScene)},
  {id: 'nt-04-pick-one-thats-it', w: 880, h: 650, sec: 3.0, C: Wrap(PickScene)},
  {id: 'nt-05-set-up-once-runs-on-claude', w: 880, h: 650, sec: 3.8, C: Wrap(ClaudeScene)},
  {id: 'nt-06-live-personal-profile', w: 880, h: 650, sec: 4.0, C: Wrap(BrandScene)},
  {id: 'nt-07-people-comment-content', w: 900, h: 700, sec: 4.0, C: Wrap(BriefCommentsB, 90, 296)},
  // Reel: "This workflow writes your LinkedIn post for the day" (Daily Content Brief, consistency)
  {id: 'db-01-monday-morning-brief-ready', w: 880, h: 650, sec: 4.0, C: Wrap(MorningOpening)},
  {id: 'db-02-12000-followers-counter', w: 880, h: 650, sec: 4.0, C: Wrap(BriefCard)},
  {id: 'db-03-writing-vs-showing-up', w: 880, h: 650, sec: 4.0, C: Wrap(StreakScene)},
  {id: 'db-04-download-and-install', w: 880, h: 650, sec: 4.0, C: Wrap(InstallScene)},
  {id: 'db-05-approve-gate', w: 880, h: 650, sec: 4.0, C: Wrap(ApproveGate)},
  {id: 'db-06-people-comment-brief', w: 900, h: 700, sec: 4.0, C: Wrap(BriefCommentsA, 90, 296)},
];

export const ElementCompositions: React.FC = () => (
  <>
    {ELEMENTS.map((e) => (
      <Composition key={e.id} id={e.id} component={e.C} durationInFrames={Math.round(e.sec * 30)} fps={30} width={e.w + 2 * M} height={e.h + 2 * M} />
    ))}
  </>
);

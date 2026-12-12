import React from 'react';
import {Composition, Still} from 'remotion';
import {Reel, TOTAL_FRAMES} from './Reel';
import {SceneStill} from './Scenes';
import {ElementCompositions} from './ElementComps';

export const Root: React.FC = () => (
  <>
    <Composition id="Reel05" component={Reel} durationInFrames={TOTAL_FRAMES} fps={30} width={1080} height={1920} />
    <Still id="SceneStill" component={SceneStill as React.FC<any>} width={1080} height={1920} defaultProps={{i: 0, t: 3}} />
    <ElementCompositions />
  </>
);

import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {AgentNetwork} from './AgentNetwork';
import {WorkflowBlueprint} from './WorkflowBlueprint';
import {DURATION, FPS, H, W} from './shared';

const Root: React.FC = () => (
	<>
		<Composition id="AgentNetwork" component={AgentNetwork} durationInFrames={DURATION} fps={FPS} width={W} height={H} />
		<Composition id="WorkflowBlueprint" component={WorkflowBlueprint} durationInFrames={DURATION} fps={FPS} width={W} height={H} />
	</>
);

registerRoot(Root);

import React from 'react';
import {interpolate, useCurrentFrame, Easing} from 'remotion';
import A from './2-workflow-blueprint.anchors.json';
import {css, html} from './markup/2-workflow-blueprint';
import {
	BLUE_PAL,
	PAL,
	setPalette,
	Box,
	Burst,
	CheckSeq,
	ClipRender,
	Comet,
	Cta,
	FLOW_END,
	Fx,
	INTER,
	INTRO,
	LiveText,
	Outline,
	Page,
	REWIND,
	ScanSeq,
	ScriptAct,
	Spark,
	StatusPulse,
	SweepPanel,
	TimelineAct,
	Aura,
	env,
	fmtClock,
	fmtMin,
	lin,
	prog,
	stageT,
} from './shared';

const CARDS = A.cards as unknown as Record<string, Box[] | Box>[];
const LINES = A.lines as [number, number, number, number][];
const ARROWS = A.arrows as string[];
const FILES = A.files as Box[];
const SP = A.sp as Box;
const PHASES = A.phases as Box[];
const DYN = A.dyn as Record<string, {r: Box}>;
const LABEL_LEN = [134, 54, 46, 58];
const ROW_OF_STAGE = [0, 0, 1, 1, 2, 2, 3, 3];
const MINUTES = [0, 6, 9, 38, 52, 0, 49, 24];
const CHIP = A.chip as Box;

// outer grid area minus every card, for the dot spotlight
const GAPS =
	'M24 212 H1056 V1202 H24 Z ' +
	CARDS.map((c) => {
		const [x, y, w, h] = c.box as Box;
		return `M${x} ${y} H${x + w} V${y + h} H${x} Z`;
	}).join(' ');

const center = (b: Box) => [b[0] + b[2] / 2, b[1] + b[3] / 2] as const;

const timing = (k: number) => {
	const T = stageT(k);
	const arrive = k === 0 ? T + 4 : T + 20;
	return {T, arrive, act: arrive + 8};
};

/** Spotlight keyframes: it rests on each stage in turn, visits the CTA, and returns to stage 01. */
const SPOT_KEYS: [number, number, number][] = [
	[0, ...center(CARDS[0].box as Box)],
	...CARDS.map((c, k) => [timing(k).arrive, ...center(c.box as Box)] as [number, number, number]),
	[FLOW_END + 20, ...center(CHIP)],
	[REWIND[1], ...center(CARDS[0].box as Box)],
];
const spotAt = (f: number) => {
	const fs = SPOT_KEYS.map((k) => k[0]);
	const o = {easing: Easing.bezier(0.6, 0, 0.3, 1), extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
	let i = fs.findIndex((t, j) => f >= t && (j === fs.length - 1 || f < fs[j + 1]));
	if (i < 0) i = 0;
	if (i === fs.length - 1) return [SPOT_KEYS[i][1], SPOT_KEYS[i][2]];
	const [t0, x0, y0] = SPOT_KEYS[i];
	const [t1, x1, y1] = SPOT_KEYS[i + 1];
	const p = interpolate(f, [t0, Math.min(t1, t0 + 26)], [0, 1], o);
	return [x0 + (x1 - x0) * p, y0 + (y1 - y0) * p];
};

const StageFx: React.FC<{k: number; f: number}> = ({k, f}) => {
	const {T, arrive, act} = timing(k);
	const c = CARDS[k] as Record<string, Box[]>;
	const j = k - 1;
	return (
		<g>
			{j >= 0 && (
				<g>
					<Spark x={LINES[j][0]} y={LINES[j][1]} o={env(f, T - 4, T + 2, T + 6, T + 18)} r={2.6} />
					<Burst x={LINES[j][0]} y={LINES[j][1]} t={prog(f, T - 4, T + 18)} max={16} />
					<Comet d={`M${LINES[j][0]} ${LINES[j][1]} L${LINES[j][2]} ${LINES[j][3]}`} f={f} a={T} b={T + 20} fadeTo={T + 56} tail={46} />
					<Outline b={FILES[j]} rx={6} o={env(f, T + 2, T + 10, T + 44, T + 64)} fill={0.25} />
					<path d={ARROWS[j]} fill="none" stroke={PAL.l} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" opacity={env(f, T + 18, T + 22, T + 36, T + 56)} filter="url(#glow)" />
				</g>
			)}
			<Outline b={c['.n'][0]} rx={6} o={env(f, arrive, arrive + 8, T + 84, T + 104)} fill={0.3} />
			<StatusPulse st={c['.st'][0]} f={f} t0={arrive + 4} />

			{k === 0 && <ScanSeq items={c['.chips span']} f={f} t0={act} gap={9} rx={12} band={false} />}
			{k === 1 && <ScanSeq items={c['.th']} f={f} t0={act} gap={10} rx={6} keep={2} />}
			{k === 2 && <ScanSeq items={c['.th']} f={f} t0={act} gap={10} rx={6} keep={0} />}
			{k === 3 && <ScriptAct quote={c['.quote'][0]} gap={c['.gap'][0]} f={f} t0={act} />}
			{k === 4 && <TimelineAct tl={c['.tl'][0]} cuts={c['.lane span.x']} f={f} t0={act} dur={40} />}
			{k === 5 && <ScanSeq items={c['.sw']} f={f} t0={act} gap={7} rx={7} pad={1.5} band={false} />}
			{k === 6 && <ClipRender items={c['.th']} f={f} t0={act} gap={11} />}
			{k === 7 && <CheckSeq items={c['.check b']} f={f} t0={act} gap={10} />}
		</g>
	);
};

/** A stage's meta value counts up while the stage is active, otherwise shows its final value. */
const Meta: React.FC<{id: string; f: number; k: number; line1: (p: number) => string; line2: (p: number) => string}> = ({id, f, k, line1, line2}) => {
	const r = DYN[id].r;
	const {act} = timing(k);
	const live = f >= act && f < act + 34;
	const p = live ? prog(f, act, act + 32) : 1;
	return (
		<LiveText x={r[0] + r[2]} y={r[1]} align="right" font={INTER} size={13} color="#8E8E8E" lh="1.35">
			<span style={{display: 'block', fontSize: 14, color: '#CFCFCF'}}>{line1(p)}</span>
			{line2(p)}
		</LiveText>
	);
};

export const WorkflowBlueprint: React.FC = () => {
	setPalette(BLUE_PAL);
	const f = useCurrentFrame();
	const rewind = 1 - prog(f, REWIND[0], REWIND[1]);
	const minutes =
		MINUTES.reduce((s, m, k) => {
			const {act, T} = timing(k);
			return s + m * prog(f, act, T + 86);
		}, 0) * rewind;

	// progress along the stats divider follows the minutes
	const px = SP[0] + SP[2] * (minutes / 178);
	const pOn = env(f, INTRO - 20, INTRO + 6, REWIND[1] - 4, REWIND[1] + 4);

	const [sx, sy] = spotAt(f);
	const ds = DYN['dyn-stat'].r;

	return (
		<Page css={css} html={html}>
			{/* spotlight: brighter dot grid (between the cards only) + soft light that travels from stage to stage */}
			<Fx blend>
				<defs>
					<pattern id="dots" x={36} y={224} width={24} height={24} patternUnits="userSpaceOnUse">
						<circle cx={0} cy={0} r={1.1} fill="rgb(130,150,255)" />
					</pattern>
					<radialGradient id="spotg" gradientUnits="userSpaceOnUse" cx={sx} cy={sy} r={320}>
						<stop offset="0" stopColor="#fff" stopOpacity="1" />
						<stop offset="0.5" stopColor="#fff" stopOpacity="0.4" />
						<stop offset="1" stopColor="#fff" stopOpacity="0" />
					</radialGradient>
					<mask id="spot" maskUnits="userSpaceOnUse" x={0} y={0} width={1080} height={1350}>
						<rect x={0} y={0} width={1080} height={1350} fill="url(#spotg)" />
					</mask>
					<clipPath id="gaps">
						<path clipRule="evenodd" d={GAPS} />
					</clipPath>
				</defs>
				<g clipPath="url(#gaps)" mask="url(#spot)">
					<rect x={24} y={212} width={1032} height={990} fill="url(#dots)" />
				</g>
			</Fx>
			<Aura x={sx} y={sy} r={380} o={0.42} />

			{/* active card: gradient border sweep + wash */}
			{CARDS.map((c, k) => {
				const {T, arrive} = timing(k);
				const o = env(f, arrive - 2, arrive + 10, T + 84, T + 104);
				return <SweepPanel key={k} b={c.box as Box} rx={16} o={o} angle={(f - arrive) * 5 + 140} />;
			})}

			<Fx>
				{pOn > 0.001 && (
					<g opacity={pOn}>
						<line x1={SP[0]} y1={SP[1] + 0.5} x2={px} y2={SP[1] + 0.5} stroke={PAL.a} strokeWidth={1.5} filter="url(#glow)" />
						<Spark x={px} y={SP[1] + 0.5} o={1} r={2.4} />
					</g>
				)}

				{PHASES.map((ph, r) => {
					const ks = ROW_OF_STAGE.map((row, k) => (row === r ? k : -1)).filter((k) => k >= 0);
					const a = timing(ks[0]).arrive;
					const o = env(f, a - 6, a + 10, stageT(ks[1]) + 82, stageT(ks[1]) + 104);
					if (o <= 0.001) return null;
					const x = ph[0] + 13.5;
					const top = ph[1] + 6;
					const bot = ph[1] + ph[3] - 6;
					const mid = ph[1] + ph[3] / 2;
					const half = LABEL_LEN[r] / 2 + 4;
					const run = lin(f, a, a + 30);
					return (
						<g key={r} opacity={o}>
							<line x1={x} y1={top} x2={x} y2={mid - half} stroke={PAL.l} strokeWidth={1.4} filter="url(#glow)" />
							<line x1={x} y1={mid + half} x2={x} y2={bot} stroke={PAL.l} strokeWidth={1.4} filter="url(#glow)" />
							<Spark x={x} y={top + (mid - half - top) * run} o={1 - run} r={2.2} />
						</g>
					);
				})}

				{Array.from({length: 8}, (_, k) => (
					<StageFx key={k} k={k} f={f} />
				))}
			</Fx>

			<LiveText x={ds[0] + ds[2]} y={ds[1]} align="right" font={INTER} size={14} color="#fff">
				{fmtMin(minutes)}
			</LiveText>
			<Meta id="dyn-m2" f={f} k={1} line1={(p) => `${Math.max(1, Math.round(5 * p))} outliers`} line2={() => 'never repeats'} />
			<Meta id="dyn-m3" f={f} k={2} line1={(p) => `${Math.round(92 * p)}`} line2={() => 'score'} />
			<Meta id="dyn-m5" f={f} k={4} line1={(p) => `41:12 → ${fmtClock(2472 - (2472 - 724) * p)}`} line2={(p) => `${Math.round(38 * p)} cuts`} />

			<Cta cta={A.cta as Box} chip={CHIP} f={f} />
		</Page>
	);
};

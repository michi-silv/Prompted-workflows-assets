import React, {useLayoutEffect, useRef} from 'react';
import {useCurrentFrame} from 'remotion';
import A from './1-agent-network.anchors.json';
import {css, html} from './markup/1-agent-network';
import {
	PAL,
	RED_PAL,
	setPalette,
	Box,
	Burst,
	CheckSeq,
	ClipRender,
	Comet,
	Cta,
	DURATION,
	FLOW_END,
	Fx,
	INTER,
	LiveText,
	MONO,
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
	arcPts,
	cyc,
	env,
	fmtClock,
	fmtMin,
	polar,
	prog,
	INTRO,
	toPath,
} from './shared';

const CX = 540;
const CY = 734;
const R = 196;
const CORE_R = 46;
const ANG = [210, 180, 150, -30, 0, 30];
// six stages, 4 s each, inside the same 30 s loop
const SP = 120;
const sT = (k: number) => INTRO + k * SP;
const NODES = ANG.map((a) => polar(CX, CY, R, a));
const CORE = A.core as Box;
const CO = A.co as unknown as Record<string, Box[] | Box>[];
const LEADERS = A.paths.map((p) => p[0] as string);
const ENDS = A.ends as [number, number][];
const DYN = A.dyn as Record<string, {r: Box; kids: {r: Box}[]}>;

const ROUTES = ANG.map((_, k) => {
	if (k === 0) return toPath([polar(CX, CY, CORE_R, ANG[0]), NODES[0]]);
	if (k === 3) return toPath([NODES[2], ...arcPts(CX, CY, CORE_R, ANG[2], ANG[3]), NODES[3]]); // routed through the core
	return toPath(arcPts(CX, CY, R, ANG[k - 1], ANG[k]));
});
const RETURN = toPath([NODES[5], polar(CX, CY, CORE_R, ANG[5])]);

// minutes each stage adds to "Idea to upload" (setup and brand kit run once, so they add none)
const MINUTES = [6, 9, 38, 52, 49, 24];
const TOTAL = MINUTES.reduce((a, b) => a + b, 0); // 178 = 2h 58m
const STEP_FOR_STAGE: Record<number, number> = {0: 0, 1: 1, 2: 2, 3: 3};

const timing = (k: number) => {
	const T = sT(k);
	const travel = k === 3 ? 34 : 26;
	const lStart = T + travel;
	const lEnd = lStart + 26;
	return {T, travel, lStart, lEnd, act: lEnd + 4};
};

/* Molecular brain: drifting nodes, links that stretch and snap, pulses firing along links,
   the region facing the active stage lights up, and waves ripple out from the core. */
// eslint-disable-next-line @typescript-eslint/no-var-requires
require('./brain.js');
type BNode = {x: number; y: number; kind: string; k1: number; k2: number; p1: number; p2: number; a: number; big: boolean};
const BR = (globalThis as unknown as {Brain: {build: (s: number) => BNode[]; SULCI: [number, number][][]}}).Brain;
const BS = 188; // px per brain unit
const BY = 0.18; // brain units: the logo sits in the middle of the cerebrum
const NODES_B = BR.build(3);
const bx = (x: number) => CX + x * BS;
const by = (y: number) => CY + (y + BY) * BS;
const nearSulcus = (x: number, y: number) =>
	BR.SULCI.some((pl) => pl.some((pt, i) => i < pl.length - 1 && Math.hypot(x - pt[0], y - pt[1]) < 0.028));
const PAIRS: [number, number][] = [];
NODES_B.forEach((a, i) =>
	NODES_B.forEach((b, j) => {
		if (j <= i) return;
		const d = Math.hypot(a.x - b.x, a.y - b.y);
		if (d > 0.135) return;
		if ([0.25, 0.5, 0.75].some((t) => nearSulcus(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t))) return;
		PAIRS.push([i, j]);
	}),
);
const PULSES = (() => {
	let s = 11;
	const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
	return Array.from({length: 60}, () => ({pair: Math.floor(rnd() * PAIRS.length), k: 8 + Math.floor(rnd() * 14), ph: rnd(), rev: rnd() < 0.5}));
})();

const BrainField: React.FC<{f: number; focus: {x: number; y: number; o: number}[]; waves: number[]}> = ({f, focus, waves}) => {
	const ref = useRef<HTMLCanvasElement>(null);
	useLayoutEffect(() => {
		const c = ref.current?.getContext('2d');
		if (!c) return;
		c.clearRect(0, 0, 1080, 1350);
		const t = f / DURATION;
		const TAU = Math.PI * 2;
		const breathe = 1 + 0.018 * Math.sin(TAU * 3 * t);
		const P = NODES_B.map((n) => {
			const x = n.x + n.a * Math.sin(TAU * n.k1 * t + n.p1);
			const y = n.y + n.a * Math.cos(TAU * n.k2 * t + n.p2);
			return [CX + x * BS * breathe, CY + (y + BY) * BS * breathe] as [number, number];
		});
		// light at each node: active-stage focus + ripples from the core
		const L = P.map(([x, y]) => {
			let v = 0;
			for (const q of focus) if (q.o > 0) v += q.o * Math.exp(-((x - q.x) ** 2 + (y - q.y) ** 2) / (2 * 70 * 70));
			const d = Math.hypot(x - CX, y - CY);
			for (const w of waves) if (w > 0 && w < 1) v += (1 - w) * Math.exp(-(((d - w * 230) / 16) ** 2));
			return Math.min(1, v);
		});
		// folds
		c.lineWidth = 1;
		for (const pl of BR.SULCI) {
			c.strokeStyle = `rgba(${PAL.rgbL},0.18)`;
			c.beginPath();
			pl.forEach(([x, y], i) => (i ? c.lineTo(CX + x * BS * breathe, CY + (y + BY) * BS * breathe) : c.moveTo(CX + x * BS * breathe, CY + (y + BY) * BS * breathe)));
			c.stroke();
		}
		// links
		const lim = 0.15 * BS;
		for (const [i, j] of PAIRS) {
			const d = Math.hypot(P[i][0] - P[j][0], P[i][1] - P[j][1]);
			if (d > lim) continue;
			const lit = (L[i] + L[j]) / 2;
			const a = (1 - d / lim) * (0.32 + 0.55 * lit);
			c.strokeStyle = lit > 0.15 ? `rgba(255,120,140,${a})` : `rgba(${PAL.rgb},${a * 0.95})`;
			c.lineWidth = 0.7 + lit * 0.6;
			c.beginPath();
			c.moveTo(P[i][0], P[i][1]);
			c.lineTo(P[j][0], P[j][1]);
			c.stroke();
		}
		// pulses firing along links
		for (const p of PULSES) {
			const u = (t * p.k + p.ph) % 1;
			if (u > 0.3) continue;
			const [i, j] = PAIRS[p.pair];
			const q = p.rev ? 1 - u / 0.3 : u / 0.3;
			const x = P[i][0] + (P[j][0] - P[i][0]) * q;
			const y = P[i][1] + (P[j][1] - P[i][1]) * q;
			const o = Math.sin((u / 0.3) * Math.PI);
			const g = c.createRadialGradient(x, y, 0, x, y, 9);
			g.addColorStop(0, `rgba(255,232,236,${o})`);
			g.addColorStop(0.35, `rgba(${PAL.rgbL},${o * 0.5})`);
			g.addColorStop(1, `rgba(${PAL.rgb},0)`);
			c.fillStyle = g;
			c.beginPath();
			c.arc(x, y, 9, 0, 7);
			c.fill();
		}
		// nodes
		NODES_B.forEach((n, i) => {
			const [x, y] = P[i];
			const tw = 0.75 + 0.25 * Math.sin(TAU * (n.k1 + n.k2 + 4) * t + n.p1);
			const lit = L[i];
			const r = (n.big ? 2.4 : n.kind === 'edge' ? 1.6 : 1.25) * (1 + lit * 0.8);
			if (n.big || lit > 0.2) {
				const g = c.createRadialGradient(x, y, 0, x, y, r * 5);
				g.addColorStop(0, `rgba(${PAL.rgbL},${0.45 * (n.big ? tw : 0) + 0.5 * lit})`);
				g.addColorStop(1, `rgba(${PAL.rgb},0)`);
				c.fillStyle = g;
				c.beginPath();
				c.arc(x, y, r * 5, 0, 7);
				c.fill();
			}
			const a = Math.min(1, (n.kind === 'edge' ? 0.9 : 0.75) * tw + lit * 0.5);
			c.fillStyle = n.kind === 'edge' || lit > 0.4 ? `rgba(255,236,239,${a})` : `rgba(255,70,100,${a})`;
			c.beginPath();
			c.arc(x, y, r, 0, 7);
			c.fill();
		});
	}, [f, focus, waves]);
	return <canvas ref={ref} width={1080} height={1350} style={{position: 'absolute', left: 0, top: 0, mixBlendMode: 'screen'}} />;
};

const StageFx: React.FC<{k: number; f: number}> = ({k, f}) => {
	const {T, travel, lStart, lEnd, act} = timing(k);
	const co = CO[k] as Record<string, Box[]>;
	const [nx, ny] = NODES[k];
	const [ex, ey] = ENDS[k];
	return (
		<g>
			<Comet d={ROUTES[k]} f={f} a={T} b={T + travel} fadeTo={T + travel + 34} tail={k === 3 ? 110 : 80} />
			<Spark x={nx} y={ny} o={env(f, lStart - 3, lStart + 2, lStart + 22, lStart + 44)} r={3.4} />
			<Burst x={nx} y={ny} t={prog(f, lStart - 2, lStart + 26)} max={26} />
			<Comet d={LEADERS[k]} f={f} a={lStart} b={lEnd} fadeTo={lEnd + 36} />
			<Spark x={ex} y={ey} o={env(f, lEnd - 2, lEnd + 3, lEnd + 18, lEnd + 36)} r={2.6} />
			<Burst x={ex} y={ey} t={prog(f, lEnd - 1, lEnd + 22)} max={16} />

			{k === 0 && <ScanSeq items={co['.th']} f={f} t0={act} gap={12} rx={7} keep={2} />}
			{k === 1 && <ScanSeq items={co['.th']} f={f} t0={act} gap={12} rx={7} keep={0} />}
			{k === 2 && <ScriptAct quote={co['.quote'][0]} gap={co['.gap'][1]} f={f} t0={act} />}
			{k === 3 && <TimelineAct tl={co['.tl'][0]} cuts={co['.lane span.x']} f={f} t0={act - 4} dur={46} />}
			{k === 4 && <ClipRender items={co['.th']} f={f} t0={act} gap={12} />}
			{k === 5 && <CheckSeq items={co['.check b']} f={f} t0={act} gap={12} />}

			<Outline b={co['.file'][0]} rx={6} o={env(f, T + 100, T + 108, T + 124, T + 142)} fill={0.22} />
			{co['.st'] && <StatusPulse st={co['.st'][0]} f={f} t0={T + 102} />}
		</g>
	);
};

export const AgentNetwork: React.FC = () => {
	setPalette(RED_PAL);
	const f = useCurrentFrame();

	// minutes accumulate as stages finish, then rewind for the loop
	const rewind = 1 - prog(f, REWIND[0], REWIND[1]);
	const minutes =
		MINUTES.reduce((sum, m, k) => {
			const {lEnd, T} = timing(k);
			return sum + m * prog(f, lEnd, T + 114);
		}, 0) * rewind;

	// bar = slider
	const bar = A.bar as Box[];
	const bx0 = bar[0][0];
	const bx1 = bar[5][0] + bar[5][2];
	const knob = bx0 + (bx1 - bx0) * (minutes / TOTAL);
	const by = bar[0][1] + bar[0][3] / 2;

	// raw cut live values
	const k5 = timing(3);
	const cutP = prog(f, k5.act - 4, k5.act + 42);
	const cutting = env(f, k5.act - 6, k5.act - 4, k5.act + 42, k5.act + 44) > 0;
	const runtime = cutting ? 2472 - (2472 - 724) * cutP : 724;
	const cuts = cutting ? Math.round(38 * cutP) : 38;

	// orchestrator
	const intro = env(f, 0, 14, 30, 60);
	const via = env(f, sT(3) + 10, sT(3) + 17, sT(3) + 24, sT(3) + 42);
	const back = env(f, FLOW_END + 4, FLOW_END + 12, FLOW_END + 22, FLOW_END + 50);
	const coreHot = Math.max(intro, via, back);
	const breathe = 0.5 + 0.5 * Math.sin(cyc(f, 10) * Math.PI * 2);

	// brain: the region facing the active stage lights up; waves ripple out at intro, via-core handoff and return
	const focus = ANG.map((a, k) => {
		const {T} = timing(k);
		const [x, y] = polar(CX, CY, 140, a);
		return {x, y, o: env(f, T + 6, T + 28, T + 108, T + 134)};
	});
	const waves = [prog(f, 2, 50), prog(f, sT(3) + 12, sT(3) + 56), prog(f, FLOW_END + 6, FLOW_END + 50)].map((w, i) =>
		w > 0 && w < 1 ? w : i === 0 && f < 2 ? 0 : w,
	);

	// a large, slow gradient drifting behind the system
	const [gx, gy] = polar(CX, CY, 110, -90 + cyc(f, 1) * 360);

	const dv = DYN['dyn-val'].r;
	const dc = DYN['dyn-cutchip'].r;
	const ds = DYN['dyn-cutst'].r;

	return (
		<Page css={css} html={html}>
			<Aura x={gx} y={gy} r={420} o={0.22} />
			<BrainField f={f} focus={focus} waves={waves} />

			{/* orchestrator: breathing aura + rotating gradient ring */}
			<Aura x={CX} y={CORE[1] + CORE[3] / 2} r={90 + breathe * 14} o={0.3 + 0.2 * breathe + 0.45 * coreHot} />
			<SweepPanel b={[CORE[0] - 7, CORE[1] - 7, CORE[2] + 14, CORE[3] + 14]} rx={20} o={0.55 + 0.45 * coreHot} angle={cyc(f, 5) * 360} wash={false} width={1.5} />

			{/* active stage panel: a gradient border sweeps round the callout */}
			{CO.map((c, k) => {
				const {T, lEnd} = timing(k);
				const o = env(f, lEnd - 4, lEnd + 8, T + 112, T + 134);
				const b = c.box as Box;
				return <SweepPanel key={k} b={[b[0] - 12, b[1] - 10, b[2] + 24, b[3] + 20]} rx={14} o={o} angle={(f - lEnd) * 5 + 140} />;
			})}

			<Fx>
				{Array.from({length: 6}, (_, k) => (
					<StageFx key={k} k={k} f={f} />
				))}

				{/* approval checkpoints fill as their stage completes */}
				{Object.entries(STEP_FOR_STAGE).map(([k, i]) => {
					const b = (A.steps as Box[])[i];
					const a = sT(+k) + 110;
					const o = env(f, a, a + 6, FLOW_END + 70, FLOW_END + 100);
					const cx = b[0] + b[2] / 2;
					const cy = b[1] + b[3] / 2;
					return (
						<g key={i}>
							{o > 0.001 && <circle cx={cx} cy={cy} r={13.5} fill={PAL.a} opacity={o} filter="url(#glow)" />}
							{o > 0.001 && (
								<path d={`M${cx - 4} ${cy + 0.3} L${cx - 1.2} ${cy + 3} L${cx + 4.4} ${cy - 3}`} fill="none" stroke="#fff" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" opacity={o} />
							)}
							<Burst x={cx} y={cy} t={prog(f, a, a + 28)} max={20} />
						</g>
					);
				})}

				{/* slider: segments, blue fill up to the knob, glowing knob */}
				{bar.map((s, i) => (
					<rect key={i} x={s[0]} y={s[1]} width={s[2]} height={s[3]} rx={3} fill="#2C2C2C" />
				))}
				{bar.map((s, i) => {
					const w = Math.max(0, Math.min(s[2], knob - s[0]));
					return w > 0 ? <rect key={`f${i}`} x={s[0]} y={s[1]} width={w} height={s[3]} rx={3} fill={PAL.a} filter="url(#glow)" /> : null;
				})}
				<circle cx={knob} cy={by} r={16} fill={PAL.a} opacity={0.5} filter="url(#bloom)" />
				<circle cx={knob} cy={by} r={8} fill={PAL.s} stroke={PAL.a} strokeWidth={2} />

				{/* 08 reports back to the orchestrator */}
				<Comet d={RETURN} f={f} a={FLOW_END - 8} b={FLOW_END + 8} fadeTo={FLOW_END + 36} />
			</Fx>

			{/* live values */}
			<LiveText x={dv[0] + dv[2]} y={dv[1]} align="right" font={INTER} size={30} weight={300} color="#fff" lh={`${dv[3]}px`}>
				{fmtMin(minutes)}
			</LiveText>
			<LiveText x={dc[0] + 8} y={dc[1] + 1.5} font={MONO} size={12.5} color="#fff" lh="17.5px">
				41:12 → {fmtClock(runtime)}
			</LiveText>
			<LiveText x={ds[0] + 12} y={ds[1]} font={INTER} size={12.5} color="#fff" lh={`${ds[3]}px`}>
				Cutting · {cuts} cuts
			</LiveText>

			<Cta cta={A.cta as Box} chip={A.chip as Box} f={f} />
		</Page>
	);
};

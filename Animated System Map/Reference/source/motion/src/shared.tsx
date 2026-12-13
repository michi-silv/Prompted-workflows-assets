import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Easing, continueRender, delayRender, interpolate, staticFile} from 'remotion';
import {getLength, getPointAtLength} from '@remotion/paths';
import {loadFont as loadInter} from '@remotion/google-fonts/Inter';
import {loadFont as loadMono} from '@remotion/google-fonts/JetBrainsMono';

loadInter('normal', {weights: ['300', '400', '500'], subsets: ['latin']});
loadMono('normal', {weights: ['400', '500'], subsets: ['latin']});

export const FPS = 30;
export const DURATION = 900; // 30 s
export const W = 1080;
export const H = 1350;

export const BLUE = '#3D5AFE';
export const BLUE_LIGHT = '#8FA0FF';
export const SPARK = '#E6EAFF';
/** Active accent palette. Each composition sets it at the top of its render. */
export const BLUE_PAL = {a: '#3D5AFE', l: '#8FA0FF', s: '#E6EAFF', rgb: '61,90,254', rgbL: '110,135,255'};
export const RED_PAL = {a: '#FF0033', l: '#FF5C77', s: '#FFE3E8', rgb: '255,0,51', rgbL: '255,92,119'};
export const PAL = {...BLUE_PAL};
export const setPalette = (p: typeof BLUE_PAL) => void Object.assign(PAL, p);

export const INTER = 'Inter, system-ui, sans-serif';
export const MONO = "'JetBrains Mono', ui-monospace, monospace";

/** Choreography: intro, 8 stages × 3 s, CTA, settle. */
export const INTRO = 45;
export const SPAN = 90;
export const stageT = (k: number) => INTRO + k * SPAN;
export const FLOW_END = stageT(8); // 765 · 25.5 s
export const CTA_IN = FLOW_END;
export const REWIND: [number, number] = [858, 895];

export type Box = [number, number, number, number];

const ease = Easing.bezier(0.45, 0, 0.25, 1);

export const env = (f: number, a: number, b: number, c: number, d: number) => {
	if (f <= a || f >= d) return 0;
	if (f < b) return interpolate(f, [a, b], [0, 1], {easing: ease});
	if (f <= c) return 1;
	return interpolate(f, [c, d], [1, 0], {easing: ease});
};
export const prog = (f: number, a: number, b: number) =>
	interpolate(f, [a, b], [0, 1], {easing: ease, extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
export const lin = (f: number, a: number, b: number) =>
	interpolate(f, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
/** Loop phase 0..1 with `n` whole cycles per loop (seamless). */
export const cyc = (f: number, n: number) => ((f / DURATION) * n) % 1;

export const polar = (cx: number, cy: number, r: number, deg: number) => {
	const a = (deg * Math.PI) / 180;
	return [cx + Math.cos(a) * r, cy + Math.sin(a) * r] as const;
};
export const arcPts = (cx: number, cy: number, r: number, a0: number, a1: number) => {
	const n = Math.max(2, Math.ceil(Math.abs(a1 - a0) / 3));
	return Array.from({length: n + 1}, (_, i) => polar(cx, cy, r, a0 + ((a1 - a0) * i) / n));
};
export const toPath = (pts: ReadonlyArray<readonly [number, number]>) =>
	pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(2)} ${y.toFixed(2)}`).join(' ');

/* ------------------------------------------------------------------ */
/* Live page: the mockup's own HTML/CSS, so the design stays identical */
/* ------------------------------------------------------------------ */

const HIDE = `#dyn-val,#dyn-bar,#dyn-stat,#dyn-m2,#dyn-m3,#dyn-m5{visibility:hidden}#dyn-cutchip,#dyn-cutst{color:transparent!important}`;

export const Page: React.FC<{css: string; html: string; children?: React.ReactNode}> = ({css, html, children}) => {
	const [handle] = useState(() => delayRender('page images'));
	const base = staticFile('media/x').slice(0, -1);
	const markup = html.replace(/src="media\//g, `src="${base}`).replace(/url\(media\//g, `url(${base}`);
	const style = css.replace(/url\(media\//g, `url(${base}`);
	useEffect(() => {
		const urls = [...(markup + style).matchAll(/(?:src="|url\()([^")]+\.(?:jpg|png))/g)].map((m) => m[1]);
		Promise.all(
			[...new Set(urls)].map(
				(u) =>
					new Promise<void>((res) => {
						const i = new Image();
						i.onload = () => (i.decode ? i.decode().then(() => res(), () => res()) : res());
						i.onerror = () => res();
						i.src = u;
					}),
			),
		).then(() => document.fonts.ready.then(() => continueRender(handle)));
	}, [handle, markup, style]);
	return (
		<AbsoluteFill style={{backgroundColor: '#0A0A0A'}}>
			<style>{style + HIDE}</style>
			<div className="pg" style={{position: 'absolute', left: 0, top: 0}} dangerouslySetInnerHTML={{__html: markup}} />
			{children}
		</AbsoluteFill>
	);
};

/** Full-canvas SVG overlay with the shared filters. */
export const Fx: React.FC<{children?: React.ReactNode; blend?: boolean}> = ({children, blend}) => (
	<svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', left: 0, top: 0, mixBlendMode: blend ? 'screen' : undefined}}>
		<defs>
			<filter id="glow" filterUnits="userSpaceOnUse" x="0" y="0" width={W} height={H}>
				<feGaussianBlur stdDeviation="3" result="b" />
				<feMerge>
					<feMergeNode in="b" />
					<feMergeNode in="SourceGraphic" />
				</feMerge>
			</filter>
			<filter id="bloom" filterUnits="userSpaceOnUse" x="0" y="0" width={W} height={H}>
				<feGaussianBlur stdDeviation="9" />
			</filter>
			<linearGradient id="band" x1="0" x2="1" y1="0" y2="0">
				<stop offset="0" stopColor={PAL.a} stopOpacity="0" />
				<stop offset="0.5" stopColor={PAL.l} stopOpacity="0.55" />
				<stop offset="1" stopColor={PAL.a} stopOpacity="0" />
			</linearGradient>
		</defs>
		{children}
	</svg>
);

/* ---------------- HTML effects (gradients) ---------------- */

/** A panel highlight: rotating conic-gradient border, faint steady edge, and an inner gradient wash. */
export const SweepPanel: React.FC<{b: Box; rx: number; o: number; angle: number; wash?: boolean; width?: number}> = ({
	b,
	rx,
	o,
	angle,
	wash = true,
	width = 1.5,
}) => {
	if (o <= 0.001) return null;
	const pos: React.CSSProperties = {position: 'absolute', left: b[0], top: b[1], width: b[2], height: b[3], borderRadius: rx};
	return (
		<div style={{position: 'absolute', inset: 0, opacity: o, pointerEvents: 'none'}}>
			{wash && (
				<div
					style={{
						...pos,
						mixBlendMode: 'screen',
						background: `radial-gradient(120% 100% at ${20 + 60 * ((angle % 360) / 360)}% 0%, rgba(${PAL.rgb},.20), rgba(${PAL.rgb},.06) 45%, rgba(${PAL.rgb},0) 75%)`,
					}}
				/>
			)}
			<div style={{...pos, boxShadow: `inset 0 0 0 1px rgba(${PAL.rgb},.55), 0 0 40px -6px rgba(${PAL.rgb},.45)`}} />
			<div style={{...pos, filter: `drop-shadow(0 0 5px rgba(${PAL.rgbL},.9))`}}>
				<div
					style={{
						position: 'absolute',
						inset: 0,
						borderRadius: rx,
						padding: width,
						background: `conic-gradient(from ${angle}deg, rgba(${PAL.rgb},0) 0deg, rgba(${PAL.rgb},0) 150deg, rgba(${PAL.rgb},.9) 250deg, ${PAL.s} 300deg, rgba(${PAL.rgb},.9) 320deg, rgba(${PAL.rgb},0) 360deg)`,
						WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
						WebkitMaskComposite: 'xor',
						maskComposite: 'exclude',
					}}
				/>
			</div>
		</div>
	);
};

/** Soft radial light (screen blend). */
export const Aura: React.FC<{x: number; y: number; r: number; o: number; color?: string}> = ({x, y, r, o, color}) =>
	o <= 0.001 ? null : (
		<div
			style={{
				position: 'absolute',
				left: x - r,
				top: y - r,
				width: r * 2,
				height: r * 2,
				borderRadius: '50%',
				opacity: o,
				mixBlendMode: 'screen',
				background: `radial-gradient(circle, rgba(${color ?? PAL.rgb},.55) 0%, rgba(${color ?? PAL.rgb},.18) 35%, rgba(${color ?? PAL.rgb},0) 70%)`,
			}}
		/>
	);

/** Text placed exactly over a hidden element of the page. */
export const LiveText: React.FC<{
	x: number;
	y: number;
	w?: number;
	align?: 'left' | 'right';
	font: string;
	size: number;
	weight?: number;
	color: string;
	lh?: string;
	children: React.ReactNode;
}> = ({x, y, w = 300, align = 'left', font, size, weight = 400, color, lh = 'normal', children}) => (
	<div
		style={{
			position: 'absolute',
			left: align === 'right' ? x - w : x,
			top: y,
			width: w,
			textAlign: align,
			fontFamily: font,
			fontSize: size,
			fontWeight: weight,
			color,
			lineHeight: lh,
			whiteSpace: 'nowrap',
			fontFeatureSettings: '"tnum" 1, "cv11" 1',
			WebkitFontSmoothing: 'antialiased',
		}}
	>
		{children}
	</div>
);

export const fmtMin = (m: number) => {
	const v = Math.round(m);
	return v >= 60 ? `${Math.floor(v / 60)}h ${String(v % 60).padStart(2, '0')}m` : `${v}m`;
};
export const fmtClock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

/* ---------------- SVG primitives ---------------- */

export const Spark: React.FC<{x: number; y: number; o: number; r?: number}> = ({x, y, o, r = 3}) =>
	o <= 0.001 ? null : (
		<g opacity={o}>
			<circle cx={x} cy={y} r={r * 5} fill={PAL.a} opacity={0.55} filter="url(#bloom)" />
			<circle cx={x} cy={y} r={r * 1.8} fill={PAL.l} opacity={0.5} filter="url(#glow)" />
			<circle cx={x} cy={y} r={r} fill={PAL.s} />
		</g>
	);

export const Burst: React.FC<{x: number; y: number; t: number; max?: number}> = ({x, y, t, max = 24}) =>
	t <= 0.001 || t >= 0.999 ? null : (
		<g>
			<circle cx={x} cy={y} r={4 + t * max} fill="none" stroke={PAL.l} strokeWidth={1.4} opacity={(1 - t) * 0.9} filter="url(#glow)" />
			<circle cx={x} cy={y} r={4 + t * max * 0.55} fill="none" stroke={PAL.a} strokeWidth={1} opacity={(1 - t) * 0.6} />
		</g>
	);

export const Outline: React.FC<{b: Box; rx: number; o: number; pad?: number; fill?: number; width?: number}> = ({b, rx, o, pad = 0, fill = 0, width = 1.3}) =>
	o <= 0.001 ? null : (
		<rect
			x={b[0] - pad}
			y={b[1] - pad}
			width={b[2] + pad * 2}
			height={b[3] + pad * 2}
			rx={rx + pad}
			fill={PAL.a}
			fillOpacity={fill}
			stroke={PAL.l}
			strokeWidth={width}
			opacity={o}
			filter="url(#glow)"
		/>
	);

export const Ripple: React.FC<{b: Box; rx: number; t: number; pad?: number; spread?: number}> = ({b, rx, t, pad = 0, spread = 14}) => {
	if (t <= 0.001 || t >= 0.999) return null;
	const g = pad + 2 + t * spread;
	return <rect x={b[0] - g} y={b[1] - g} width={b[2] + g * 2} height={b[3] + g * 2} rx={rx + g} fill="none" stroke={PAL.l} strokeWidth={1.2} opacity={(1 - t) * 0.75} />;
};

/** Comet: lit trace, graded tail and bright head travelling along a path. */
export const Comet: React.FC<{d: string; f: number; a: number; b: number; fadeTo: number; tail?: number}> = ({d, f, a, b, fadeTo, tail = 80}) => {
	if (f <= a || f >= fadeTo) return null;
	const len = getLength(d);
	const tt = interpolate(lin(f, a, b), [0, 1], [0, 1], {easing: Easing.inOut(Easing.sin)});
	const at = tt * len;
	const head = env(f, a, a + 3, b - 1, b + 8);
	const trace = env(f, a, a + 4, b + 4, fadeTo);
	const p = getPointAtLength(d, Math.min(len, Math.max(0, at)));
	const N = 8;
	const seg = tail / N;
	return (
		<g>
			<path d={d} fill="none" stroke={PAL.a} strokeWidth={1.6} strokeDasharray={`${at} ${len + 1}`} opacity={trace * 0.85} filter="url(#glow)" />
			{Array.from({length: N}, (_, j) => {
				const s0 = at - tail + j * seg;
				const s1 = s0 + seg;
				const lo = Math.max(0, s0);
				if (s1 <= 0) return null;
				return (
					<path
						key={j}
						d={d}
						fill="none"
						stroke={j > N - 3 ? PAL.s : PAL.l}
						strokeWidth={1.2 + (j / N) * 1.6}
						strokeLinecap="round"
						strokeDasharray={`${s1 - lo} ${len + tail}`}
						strokeDashoffset={-lo}
						opacity={head * ((j + 1) / N)}
					/>
				);
			})}
			<Spark x={p.x} y={p.y} o={head} r={3} />
		</g>
	);
};

/* ---------------- stage actions ---------------- */

/** Items light one after another, each with a light band passing across it. */
export const ScanSeq: React.FC<{items: Box[]; f: number; t0: number; gap: number; rx: number; keep?: number; band?: boolean; pad?: number}> = ({
	items,
	f,
	t0,
	gap,
	rx,
	keep = -1,
	band = true,
	pad = 1,
}) => (
	<g>
		{items.map((b, i) => {
			const a = t0 + i * gap;
			const hold = i === keep ? 40 : 12;
			const o = env(f, a, a + 5, a + 5 + hold, a + 22 + hold);
			if (o <= 0.001) return null;
			const id = `cl${Math.round(b[0])}_${Math.round(b[1])}`;
			const bx = b[0] - 20 + lin(f, a, a + 16) * (b[2] + 40);
			return (
				<g key={i}>
					{band && (
						<>
							<clipPath id={id}>
								<rect x={b[0]} y={b[1]} width={b[2]} height={b[3]} rx={rx} />
							</clipPath>
							<g clipPath={`url(#${id})`} opacity={o}>
								<rect x={bx - 14} y={b[1]} width={28} height={b[3]} fill="url(#band)" />
							</g>
						</>
					)}
					<Outline b={b} rx={rx} o={o} pad={pad} fill={0.14} width={i === keep ? 1.8 : 1.3} />
				</g>
			);
		})}
	</g>
);

export const ClipRender: React.FC<{items: Box[]; f: number; t0: number; gap: number}> = ({items, f, t0, gap}) => (
	<g>
		{items.map((b, i) => {
			const a = t0 + i * gap;
			const p = prog(f, a, a + gap + 6);
			const o = env(f, a, a + 4, a + gap + 14, a + gap + 30);
			if (o <= 0.001) return null;
			return (
				<g key={i} opacity={o}>
					<Outline b={b} rx={6} o={1} pad={1} fill={0.12} />
					<rect x={b[0] + 3} y={b[1] + b[3] - 4.5} width={(b[2] - 6) * p} height={2} rx={1} fill={PAL.s} filter="url(#glow)" />
				</g>
			);
		})}
	</g>
);

export const CheckSeq: React.FC<{items: Box[]; f: number; t0: number; gap: number}> = ({items, f, t0, gap}) => (
	<g>
		{items.map((b, i) => {
			const a = t0 + i * gap;
			const o = env(f, a, a + 5, a + 30, a + 48);
			if (o <= 0.001) return null;
			const cx = b[0] + b[2] / 2;
			const cy = b[1] + b[3] / 2;
			const r = b[2] / 2 + 1;
			return (
				<g key={i}>
					<circle cx={cx} cy={cy} r={r} fill={PAL.a} opacity={o} filter="url(#glow)" />
					<path d={`M${cx - 3.2} ${cy + 0.2} L${cx - 0.9} ${cy + 2.4} L${cx + 3.4} ${cy - 2.3}`} fill="none" stroke="#fff" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" opacity={o} />
					<Burst x={cx} y={cy} t={prog(f, a, a + 24)} max={14} />
				</g>
			);
		})}
	</g>
);

export const ScriptAct: React.FC<{quote: Box; gap: Box; f: number; t0: number}> = ({quote, gap, f, t0}) => {
	const p = prog(f, t0, t0 + 24);
	const o = env(f, t0, t0 + 4, t0 + 40, t0 + 56);
	const g = env(f, t0 + 20, t0 + 28, t0 + 52, t0 + 68);
	const x = quote[0] + 0.5;
	const y = quote[1] + quote[3] * p;
	return (
		<g>
			{o > 0.001 && (
				<>
					<line x1={x} y1={quote[1]} x2={x} y2={y} stroke={PAL.l} strokeWidth={1.6} opacity={o} filter="url(#glow)" />
					<Spark x={x} y={y} o={o * (1 - g)} r={2.2} />
				</>
			)}
			<Outline b={gap} rx={4} o={g} fill={0.2} />
		</g>
	);
};

export const TimelineAct: React.FC<{tl: Box; cuts: Box[]; f: number; t0: number; dur?: number}> = ({tl, cuts, f, t0, dur = 42}) => {
	const on = env(f, t0, t0 + 5, t0 + dur - 2, t0 + dur + 10);
	const fade = env(f, t0, t0 + 2, t0 + dur + 6, t0 + dur + 28);
	const sx = tl[0] + 6 + lin(f, t0 + 2, t0 + dur) * (tl[2] - 12);
	const id = `tl${Math.round(tl[0])}`;
	return (
		<g>
			{on > 0.001 && (
				<g>
					<clipPath id={id}>
						<rect x={tl[0]} y={tl[1]} width={tl[2]} height={tl[3]} rx={8} />
					</clipPath>
					<g clipPath={`url(#${id})`} opacity={on}>
						<rect x={sx - 30} y={tl[1]} width={60} height={tl[3]} fill="url(#band)" />
						<line x1={sx} y1={tl[1] + 2} x2={sx} y2={tl[1] + tl[3] - 2} stroke={PAL.s} strokeWidth={1.2} filter="url(#glow)" />
					</g>
					<rect x={tl[0]} y={tl[1]} width={tl[2]} height={tl[3]} rx={8} fill="none" stroke={PAL.l} strokeWidth={1.2} opacity={on} filter="url(#glow)" />
				</g>
			)}
			{cuts.map((c, i) => {
				const mid = c[0] + c[2] / 2;
				const near = Math.max(0, 1 - Math.abs(sx - mid) / 22);
				const o = Math.min(1, near + (sx > mid ? 0.6 : 0)) * fade;
				if (o <= 0.001) return null;
				return <rect key={i} x={c[0]} y={c[1]} width={c[2]} height={c[3]} rx={2} fill={PAL.a} fillOpacity={0.85} stroke={PAL.s} strokeWidth={1} opacity={o} filter="url(#glow)" />;
			})}
		</g>
	);
};

export const StatusPulse: React.FC<{st: Box; f: number; t0: number}> = ({st, f, t0}) => {
	const x = st[0] + 3;
	const y = st[1] + st[3] / 2;
	const on = env(f, t0, t0 + 5, t0 + 26, t0 + 40);
	return (
		<g>
			{on > 0.001 && <circle cx={x} cy={y} r={3.2} fill={PAL.l} opacity={on} filter="url(#glow)" />}
			<Burst x={x} y={y} t={on > 0 ? prog(f, t0, t0 + 26) : 0} max={12} />
		</g>
	);
};

/* ---------------- CTA ---------------- */

/** CTA: an always-on gradient sweep around the panel; at the end of the flow it flares and the keyword glows. */
export const Cta: React.FC<{cta: Box; chip: Box; f: number}> = ({cta, chip, f}) => {
	const flare = env(f, CTA_IN, CTA_IN + 20, CTA_IN + 70, CTA_IN + 105);
	const ambient = 0.55 + 0.45 * flare;
	return (
		<>
			<SweepPanel b={cta} rx={22} o={ambient} angle={cyc(f, 6) * 360} wash={false} width={1.5} />
			<SweepPanel b={chip} rx={12} o={0.7 + 0.3 * flare} angle={-cyc(f, 12) * 360} wash width={1.5} />
			<Aura x={chip[0] + chip[2] / 2} y={chip[1] + chip[3] / 2} r={160} o={0.32 + 0.12 * Math.sin(cyc(f, 10) * Math.PI * 2) + 0.4 * flare} />
			<Fx>
				<Ripple b={chip} rx={12} t={flare > 0 ? 0 : cyc(f, 10)} spread={12} />
				<Ripple b={chip} rx={12} t={flare > 0 ? prog(f, CTA_IN + 6, CTA_IN + 46) : 0} spread={18} />
				<Ripple b={chip} rx={12} t={flare > 0 ? prog(f, CTA_IN + 42, CTA_IN + 82) : 0} spread={18} />
			</Fx>
		</>
	);
};

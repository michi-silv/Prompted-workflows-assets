# Sound design recipe (client-approved)

Goal: "the perfect combination of intense suspense and a lot of energy", like a watch-brand commercial. Not cheerful. The client said of the result: the music is really good, keep the pop-up sounds.

Everything is synthesised with numpy/scipy (no stock music, no licensing). The working implementation is `examples/workflow-film/audio2.py`; start from it and change the events, keeping the voices and the mix.

## Structure
- **Key and bed.** D minor. A low drone (D1, D2, A2, Eb3 cluster) from 0 s, a faint ticking pulse in the opening for suspense, heartbeat kicks softly before the beat starts.
- **Drive.** 120 bpm grid: four-on-the-floor kick, 16th-note bass ostinato on D/F/G (saw + sine, low-pass, short envelope), deep toms on the off-beats. Start soft when the product promise appears, full power when the product screen lands.
- **Pads.** Detuned saw chords changing every bar (Dm, Bb, Gm, A) for tension; low-pass around 1.3 kHz.
- **Climax at the logo.** A tonal riser into a huge boom plus brand chimes, then the whole mix fades with a cosine curve to silence (about 1 s). The fade starts when the logo pops in.

## A sound on every pop-in
Map every on-screen event to a voice. Sync times come from the same table that drives the animation (apply the time remap `M(t)` to event times).

| On-screen event | Sound |
|---|---|
| Typing | very soft click per character, alternating pan |
| Card or panel pops in | thud (boom) + pluck on the D-minor ladder, rising per card |
| Several items appear in sequence | rising pluck run, one note per item |
| Clock ticks | tick per step, pitch rising, with a tiny click |
| Success (check, publish) | bell chimes + low boom + stab |
| Big reveal (screen lands, VS badge) | long boom + saw stab + tom |
| Counter or list hop | short tick + pluck |
| Camera swing or build-up | tonal riser (detuned saws rising in pitch, filter opening) |
| Element leaving or collapsing | falling pitch glide |
| Logo | riser, boom, three stabs, chimes, sparkle |

D-minor ladder used for pops: MIDI 62, 65, 69, 72, 74, 77, 81, 84, 86.

## Do not
- Do not use noise whooshes or white-noise sweeps (the client found them annoying). Risers are tonal. Avoid sustained hi-hats and anything that sounds like hiss.
- Do not make it bright or bouncy. If a pluck sounds cute, lower it or add a boom under it.
- Do not let the mix be dominated by one impact: after mixing, soft-clip with tanh and normalise to about -1 dBFS peak; the per-second RMS should climb from about -30 dB (opening) to about -11 dB (peaks) and end at silence.

## Mixing details that worked
Reverb: convolution with an exponentially decaying noise impulse (2.4 s), wet about 22%, applied to the whole mix. Pan clicks and plucks slightly left/right. Master: 0.25 s fade-in, tanh limiter, cosine fade-out.

## Checklist
- Every pop has a sound; no pop is silent.
- Sound events land within about 1 frame (33 ms) of the visual.
- Opening is quiet enough for the hook to be heard; there is a silence beat before the answer.
- The audio duration equals the video duration, and the last second fades to silence.

import type {CSSProperties} from 'react';
import {AbsoluteFill, Easing, interpolate, random, useCurrentFrame, useVideoConfig} from 'remotion';

export type CardShowerProps = {
  heading: string;
  eyebrow?: string;
  supportingLine?: string;
  display: 'prompt' | 'headline';
};

const easeOut = Easing.bezier(.17, .68, .18, 1);
const easeIn = Easing.bezier(.62, 0, .92, .45);
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const cardStyles: CSSProperties = {
  position: 'absolute',
  borderRadius: '2%',
  overflow: 'hidden',
  backfaceVisibility: 'visible',
  transformStyle: 'preserve-3d',
};

const layers = [
  {count: 27, start: 0, blur: 3.9, size: 51, opacity: .74},
  {count: 18, start: 31, blur: 1.45, size: 91, opacity: .92},
  {count: 7, start: 52, blur: 3.0, size: 138, opacity: .95},
];

function FallingPapers({seconds, unit, foreground}: {seconds: number; unit: number; foreground: boolean}) {
  const active = foreground ? layers.slice(2) : layers.slice(0, 2);
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      {active.flatMap(layer => Array.from({length: layer.count}, (_, n) => {
        const id = layer.start + n;
        const seeded = (key: string) => random(`paper-${id}-${key}`);
        const y = ((seeded('y') * 1600 + seconds * (42 + seeded('speed') * 120)) % 1600) - 140;
        const size = layer.size * (.68 + seeded('size') * .85);
        const baseX = foreground
          ? id % 2 ? 650 + seeded('x') * 104 : 22 - size + seeded('x') * 88
          : seeded('x') * 850 - 68;
        const x = baseX + Math.sin(seconds * 1.7 + id) * (8 + seeded('sway') * 38);
        const angle = seeded('angle') * 220 - 110 + seconds * (-54 + seeded('spin') * 112);
        const tilt = Math.sin(seconds * (1.1 + seeded('tilt')) + id) * 63;
        const reverse = seeded('face') > .67;
        const marked = seeded('ink') > .67;
        return (
          <div key={id} style={{
            ...cardStyles,
            left: x * unit,
            top: y * unit,
            width: size * unit,
            height: size * 1.35 * unit,
            transform: `perspective(${600 * unit}px) rotateZ(${angle}deg) rotateY(${tilt}deg)`,
            filter: `blur(${layer.blur * unit}px)`,
            opacity: layer.opacity,
            background: reverse
              ? 'repeating-linear-gradient(42deg,#b98986 0 2px,#eee1d9 2px 5px,#d1aaa2 5px 7px,#f0e6dc 7px 10px)'
              : 'linear-gradient(145deg,#fffaf1,#dfd8d2)',
            boxShadow: `0 ${2 * unit}px ${8 * unit}px #37030f45`,
          }}>
            {marked && !reverse && <div style={{
              position: 'absolute', left: '16%', top: '35%', width: '68%', height: '22%',
              background: 'repeating-linear-gradient(#78303b80 0 1px,transparent 1px 4px)',
              opacity: .48,
            }}/>}
          </div>
        );
      }))}
    </AbsoluteFill>
  );
}

export function CardShower({heading, eyebrow, supportingLine, display}: CardShowerProps) {
  const frame = useCurrentFrame();
  const {fps, width} = useVideoConfig();
  const seconds = frame / fps;
  const u = width / 720;
  const arrival = interpolate(seconds, [0, .49], [0, 1], {...clamp, easing: easeOut});
  const departure = interpolate(seconds, [2.13, 2.60], [0, 1], {...clamp, easing: easeIn});
  const drift = interpolate(seconds, [.45, 2.13], [0, 1], clamp);
  const y = 580 + (1 - arrival) * 485 - 62 * drift - departure * 460;
  const x = 360 + (1 - arrival) * 64 + 25 * drift + departure * 85;
  const rx = 29 * (1 - arrival) - 13 * drift - 31 * departure;
  const ry = 18 * (1 - arrival) + 13 * drift + 22 * departure;
  const rz = 17 * (1 - arrival) - 12 * drift - 13 * departure;
  const scale = 1.11 + (.64 * (1 - arrival)) + (.18 * departure);
  const blur = 5.1 * (1 - arrival) + 6 * departure;
  const headline = display === 'headline';
  return (
    <AbsoluteFill style={{
      overflow: 'hidden',
      background: 'radial-gradient(ellipse at 51% 68%, #e58182 0%, #bd4c59 31%, #660c20 62%, #2b000a 100%)',
      isolation: 'isolate',
    }}>
      <FallingPapers seconds={seconds} unit={u} foreground={false}/>
      <div style={{
        ...cardStyles,
        zIndex: 3,
        left: x * u,
        top: y * u,
        width: 465 * u,
        height: 391 * u,
        transform: `translate(-50%, -50%) perspective(${1000 * u}px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg) scale(${scale})`,
        filter: `blur(${blur * u}px)`,
        background: 'linear-gradient(115deg,#f4f0e8 0%,#e7e1d9 64%,#cdc2ba 100%)',
        boxShadow: `${8 * u}px ${14 * u}px ${43 * u}px #36031138, inset 0 0 0 ${.7 * u}px #fff6`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        color: '#620d23',
        fontFamily: 'Arial, "Microsoft YaHei", system-ui, sans-serif',
      }}>
        <div style={{position: 'absolute', inset: 14 * u, border: `${u}px solid #62353c18`, borderRadius: 6 * u}}/>
        <div style={{position: 'absolute', left: 25 * u, bottom: 23 * u, fontSize: 14 * u, opacity: .38, letterSpacing: u}}>I</div>
        <div style={{position: 'absolute', right: 25 * u, top: 23 * u, fontSize: 14 * u, opacity: .38, letterSpacing: u}}>I</div>
        <div style={{padding: 20 * u}}>
          {eyebrow && <div style={{fontSize: 23 * u, opacity: .72, marginBottom: 16 * u, letterSpacing: 2 * u}}>{eyebrow}</div>}
          <div style={{fontSize: (headline ? 66 : 29) * u, fontWeight: 820, whiteSpace: 'pre-line', lineHeight: headline ? .99 : 1.03, letterSpacing: headline ? -1.9 * u : -.42 * u}}>{heading}</div>
          {supportingLine && <div style={{fontSize: 22 * u, fontWeight: 700, marginTop: 22 * u, letterSpacing: .6 * u}}>{supportingLine}</div>}
        </div>
      </div>
      <div style={{position: 'absolute', inset: 0, zIndex: 4, pointerEvents: 'none'}}>
        <FallingPapers seconds={seconds} unit={u} foreground/>
      </div>
    </AbsoluteFill>
  );
}

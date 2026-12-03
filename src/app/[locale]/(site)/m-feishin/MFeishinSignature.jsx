'use client';

import { motion } from 'framer-motion';
import SignaturePanel, { loopT } from '@/components/SignaturePanel';

// Hero signature: the active server (Navidrome / Jellyfin / Subsonic) is resolved by the
// ApiController, normalized to domain types, and streamed into the Media3 player on the phone,
// where the progress bar fills and the synced lyric line advances.
const LOOP = 6.4;
const P = {
  bg: '#0E0F0C',
  card: '#181A15',
  active: '#22251E',
  ink: '#F4F7EE',
  lime: '#9BC53D',
  blue: '#6FB2F0',
  subtle: '#8F9686',
};
const T = {
  pick: 0.12,
  wire1: 0.24,
  normalize: 0.4,
  wire2: 0.5,
  play: 0.54,
  hold: 0.93,
};
const SERVERS = ['NAVIDROME', 'JELLYFIN', 'SUBSONIC'];
const BARS = [0.55, 0.9, 0.4, 0.75, 1, 0.6, 0.85];

export default function MFeishinSignature() {
  return (
    <SignaturePanel label="Server · Controller · Media3" status="Android" background={P.bg}>
      {({ play, still }) => (
        <svg viewBox="0 0 400 175" className="block w-full">
          {/* 1. Self-hosted servers */}
          <rect x="14" y="22" width="108" height="130" rx="10" fill={P.card} stroke={P.ink} strokeOpacity="0.14" />
          <text x="68" y="40" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="ui-monospace, monospace" fill={P.subtle} letterSpacing="0.8">
            SELF-HOSTED
          </text>
          {SERVERS.map((name, index) => {
            const isActive = index === 0;
            return (
              <g key={name}>
                <rect x="22" y={50 + index * 32} width="92" height="24" rx="6" fill={P.active} />
                <circle cx="33" cy={62 + index * 32} r="3" fill={isActive ? P.lime : P.subtle} opacity={isActive ? 1 : 0.5} />
                <text x="42" y={65 + index * 32} fontSize="8" fontWeight="700" fontFamily="ui-monospace, monospace" fill={P.ink} opacity={isActive ? 0.95 : 0.55}>
                  {name}
                </text>
                {isActive && (
                  <motion.rect
                    x="22" y="50" width="92" height="24" rx="6" fill="none" stroke={P.lime} strokeWidth="1.5"
                    initial={{ opacity: still ? 1 : 0 }}
                    animate={play ? { opacity: [0, 1, 1, 0] } : { opacity: 1 }}
                    transition={play ? loopT(LOOP, [0, T.pick, T.hold, 1]) : { duration: 0 }}
                  />
                )}
              </g>
            );
          })}

          {/* Wire 1 */}
          <line x1="122" y1="87" x2="150" y2="87" stroke={P.subtle} strokeWidth="2.5" strokeDasharray="3 3" strokeOpacity="0.45" />
          <motion.circle
            cy="87" r="4.5" fill={P.lime}
            initial={{ cx: 122, opacity: 0 }}
            animate={play ? { cx: [122, 122, 150, 150], opacity: [0, 1, 1, 0] } : { opacity: 0 }}
            transition={play ? loopT(LOOP, [0, T.pick, T.wire1, T.wire1 + 0.02], { ease: 'linear' }) : { duration: 0 }}
          />

          {/* 2. ApiController → domain types */}
          <rect x="150" y="30" width="96" height="114" rx="10" fill={P.card} stroke={P.ink} strokeOpacity="0.14" />
          <text x="198" y="48" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="ui-monospace, monospace" fill={P.subtle} letterSpacing="0.8">
            API CONTROLLER
          </text>
          <rect x="160" y="56" width="76" height="18" rx="5" fill={P.active} />
          <text x="198" y="68" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="ui-monospace, monospace" fill={P.ink} opacity="0.85">
            MusicRepository
          </text>

          <rect x="160" y="84" width="76" height="7" rx="3.5" fill={P.ink} fillOpacity="0.15" />
          <motion.rect
            x="160" y="84" width="76" height="7" rx="3.5" fill={P.blue}
            style={{ transformBox: 'fill-box', transformOrigin: 'left' }}
            initial={{ scaleX: still ? 1 : 0 }}
            animate={play ? { scaleX: [0, 0, 1, 1, 0] } : { scaleX: 1 }}
            transition={play ? loopT(LOOP, [0, T.wire1, T.normalize, T.hold, 1], { ease: 'linear' }) : { duration: 0 }}
          />

          <motion.g
            initial={{ opacity: still ? 1 : 0.3 }}
            animate={play ? { opacity: [0.3, 0.3, 1, 1, 0.3] } : { opacity: 1 }}
            transition={play ? loopT(LOOP, [0, T.normalize - 0.02, T.normalize, T.hold, 1]) : { duration: 0 }}
          >
            <rect x="160" y="102" width="76" height="28" rx="6" fill={P.active} stroke={P.blue} strokeOpacity="0.55" />
            <text x="198" y="114.5" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="ui-monospace, monospace" fill={P.blue}>
              Song · Album
            </text>
            <text x="198" y="125" textAnchor="middle" fontSize="7.5" fontFamily="ui-monospace, monospace" fill={P.subtle}>
              domain types
            </text>
          </motion.g>

          {/* Wire 2 */}
          <line x1="246" y1="87" x2="282" y2="87" stroke={P.subtle} strokeWidth="2.5" strokeDasharray="3 3" strokeOpacity="0.45" />
          <motion.circle
            cy="87" r="4.5" fill={P.blue}
            initial={{ cx: 246, opacity: 0 }}
            animate={play ? { cx: [246, 246, 282, 282], opacity: [0, 1, 1, 0] } : { opacity: 0 }}
            transition={play ? loopT(LOOP, [0, T.normalize, T.wire2, T.wire2 + 0.02], { ease: 'linear' }) : { duration: 0 }}
          />

          {/* 3. Phone running the Media3 player */}
          <rect x="282" y="12" width="88" height="152" rx="14" fill={P.card} stroke={P.ink} strokeOpacity="0.22" strokeWidth="1.5" />
          <rect x="314" y="18" width="24" height="4" rx="2" fill={P.ink} opacity="0.18" />

          {/* Album art with ambient tint */}
          <rect x="294" y="30" width="64" height="52" rx="6" fill={P.active} />
          <rect x="294" y="30" width="64" height="52" rx="6" fill={P.lime} opacity="0.16" />
          {BARS.map((height, index) => (
            <motion.rect
              key={index}
              x={302 + index * 7.4} y="44" width="4.5" height="30" rx="2" fill={P.lime}
              style={{ transformBox: 'fill-box', transformOrigin: 'bottom' }}
              initial={{ scaleY: height, opacity: 0.85 }}
              animate={play ? { scaleY: [0.15, 0.15, height, 0.3 + (height / 2), height, 0.15] } : { scaleY: height }}
              transition={play ? loopT(LOOP, [0, T.play, T.play + 0.1, 0.72, 0.86, 1]) : { duration: 0 }}
            />
          ))}

          {/* Track + progress */}
          <rect x="294" y="90" width="48" height="6" rx="3" fill={P.ink} opacity="0.8" />
          <rect x="294" y="100" width="34" height="5" rx="2.5" fill={P.subtle} opacity="0.7" />
          <rect x="294" y="112" width="64" height="4" rx="2" fill={P.ink} fillOpacity="0.15" />
          <motion.rect
            x="294" y="112" width="64" height="4" rx="2" fill={P.lime}
            style={{ transformBox: 'fill-box', transformOrigin: 'left' }}
            initial={{ scaleX: still ? 0.6 : 0 }}
            animate={play ? { scaleX: [0, 0, 1, 0] } : { scaleX: 0.6 }}
            transition={play ? loopT(LOOP, [0, T.play, T.hold, 1], { ease: 'linear' }) : { duration: 0 }}
          />

          {/* Synced lyric lines */}
          <rect x="294" y="124" width="58" height="5" rx="2.5" fill={P.ink} opacity="0.2" />
          <motion.rect
            x="294" y="134" width="64" height="6" rx="3" fill={P.ink}
            initial={{ opacity: still ? 0.95 : 0.2 }}
            animate={play ? { opacity: [0.2, 0.2, 0.95, 0.95, 0.2] } : { opacity: 0.95 }}
            transition={play ? loopT(LOOP, [0, 0.6, 0.64, T.hold, 1]) : { duration: 0 }}
          />
          <rect x="294" y="146" width="44" height="5" rx="2.5" fill={P.ink} opacity="0.2" />
        </svg>
      )}
    </SignaturePanel>
  );
}

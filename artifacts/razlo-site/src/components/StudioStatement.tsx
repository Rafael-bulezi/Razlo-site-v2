import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

const WIPE_WINDOWS = [
  [0.06, 0.36],
  [0.36, 0.66],
  [0.66, 0.96],
] as const;

const WIPE_DIRECTIONS = [1, -1, 1] as const;

const easeInOutCubic = (value: number) =>
  value < 0.5 ? 4 * value * value * value : 1 - Math.pow(-2 * value + 2, 3) / 2;

function useWipeMotion(progress: ReturnType<typeof useScroll>['scrollYProgress'], index: number) {
  const [start, end] = WIPE_WINDOWS[index];
  const direction = WIPE_DIRECTIONS[index];

  const sliceX = useTransform(progress, (value) => {
    const local = easeInOutCubic(Math.max(0, Math.min(1, (value - start) / (end - start))));
    return `${direction === 1 ? -115 + local * 230 : 115 - local * 230}%`;
  });

  const sliceScaleY = useTransform(progress, (value) => {
    const local = Math.max(0, Math.min(1, (value - start) / (end - start)));
    return 1 - 0.06 * Math.sin(local * Math.PI);
  });

  const blockClipPath = useTransform(progress, (value) => {
    const local = easeInOutCubic(Math.max(0, Math.min(1, (value - start) / (end - start))));
    const edge = Math.max(0, Math.min(100, direction === 1 ? -15 + local * 230 : 115 - local * 230 + 100));

    return direction === 1
      ? `inset(-5% ${100 - edge}% -5% -2%)`
      : `inset(-5% -2% -5% ${edge}%)`;
  });

  return { sliceX, sliceScaleY, blockClipPath };
}

export default function StudioStatement() {
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end start'],
  });

  const wipeMotion = WIPE_WINDOWS.map((_, index) => useWipeMotion(scrollYProgress, index));
  const valuesOpacity = useTransform(scrollYProgress, [0.9, 0.98], [0, 1]);
  const valuesY = useTransform(scrollYProgress, [0.9, 0.98], ['4vh', '0vh']);

  return (
    <section className="razlo-statement-section">
      <div ref={trackRef} className="razlo-wipe-track">
        <div className="razlo-wipe-stage">
          <div className="razlo-poster razlo-transition-poster" aria-label="The Razlo standard">
            <div className="razlo-poster-glow" />

            <div className="razlo-poster-glass razlo-poster-header">
              <svg className="razlo-poster-gem" viewBox="0 0 64 44" aria-hidden="true">
                <defs>
                  <linearGradient id="razloGem" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#fff4e9" />
                    <stop offset=".5" stopColor="#ffb692" />
                    <stop offset="1" stopColor="#9b4f2b" />
                  </linearGradient>
                </defs>
                <path d="M14 3 H50 L62 16 L32 41 L2 16 Z" fill="url(#razloGem)" fillOpacity=".92" stroke="#9b4f2b" strokeLinejoin="round" />
                <path d="M2 16 H62 M14 3 L22 16 L32 41 M50 3 L42 16 L32 41 M22 16 H42" fill="none" stroke="#7d3d24" strokeWidth=".8" />
              </svg>
              <span className="razlo-poster-label">The Razlo standard</span>
            </div>

            <motion.div className="razlo-poster-block" style={{ clipPath: wipeMotion[0].blockClipPath }}>
              <div className="razlo-poster-word razlo-poster-word-presence">Presence</div>
              <div className="razlo-poster-glass razlo-poster-vertical">
                <span className="razlo-poster-label">The first impression<br />that stays</span>
              </div>
              <span className="razlo-poster-shard razlo-poster-shard-one" aria-hidden="true" />
              <span className="razlo-poster-spark razlo-poster-spark-one" aria-hidden="true" />
            </motion.div>

            <motion.div className="razlo-poster-block" style={{ clipPath: wipeMotion[1].blockClipPath }}>
              <div className="razlo-poster-glass razlo-poster-craft" />
              <div className="razlo-poster-word razlo-poster-word-craft">Craft</div>
              <span className="razlo-poster-label razlo-poster-label-craft">The detail people feel</span>
              <span className="razlo-poster-shard razlo-poster-shard-two" aria-hidden="true" />
              <span className="razlo-poster-spark razlo-poster-spark-two" aria-hidden="true" />
            </motion.div>

            <motion.div className="razlo-poster-block" style={{ clipPath: wipeMotion[2].blockClipPath }}>
              <div className="razlo-poster-glass razlo-poster-motion" />
              <div className="razlo-poster-word razlo-poster-word-motion">Motion</div>
              <span className="razlo-poster-label razlo-poster-label-motion">The idea in movement</span>
            </motion.div>

            <motion.div
              className="razlo-poster-glass razlo-poster-values-bar"
              style={{ opacity: valuesOpacity, y: valuesY }}
            >
              <span className="razlo-poster-label">Made to be remembered</span>
            </motion.div>
            <div className="razlo-poster-grain" />

            {wipeMotion.map(({ sliceX, sliceScaleY }, index) => (
              <motion.div
                key={index}
                className={`razlo-wipe-slice razlo-wipe-slice-${index}`}
                style={{ x: sliceX, scaleY: sliceScaleY }}
              />
            ))}
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        className="razlo-statement-copy"
      >
        <div className="razlo-statement-rule" />
        <p className="razlo-statement-kicker">◆ Form follows feeling</p>
        <p className="razlo-statement-lede">
          We make digital worlds with a point of view — <em>built to be felt.</em>
        </p>
      </motion.div>
    </section>
  );
}
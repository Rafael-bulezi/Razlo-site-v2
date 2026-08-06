import { motion } from 'motion/react';

export default function StudioStatement() {
  return (
    <section className="razlo-statement-section">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="razlo-poster"
        aria-label="The Razlo standard"
      >
        <div className="razlo-poster-glow" />
        <div className="razlo-poster-grain" />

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

        <div className="razlo-poster-word razlo-poster-word-presence">Presence</div>
        <div className="razlo-poster-glass razlo-poster-vertical">
          <span className="razlo-poster-label">The first impression<br />that stays</span>
        </div>

        <div className="razlo-poster-glass razlo-poster-craft" />
        <div className="razlo-poster-word razlo-poster-word-craft">Craft</div>
        <span className="razlo-poster-label razlo-poster-label-craft">The detail people feel</span>

        <div className="razlo-poster-glass razlo-poster-motion" />
        <div className="razlo-poster-word razlo-poster-word-motion">Motion</div>
        <span className="razlo-poster-label razlo-poster-label-motion">The idea in movement</span>

        <span className="razlo-poster-shard razlo-poster-shard-one" aria-hidden="true" />
        <span className="razlo-poster-shard razlo-poster-shard-two" aria-hidden="true" />
        <span className="razlo-poster-shard razlo-poster-shard-three" aria-hidden="true" />
        <span className="razlo-poster-spark razlo-poster-spark-one" aria-hidden="true" />
        <span className="razlo-poster-spark razlo-poster-spark-two" aria-hidden="true" />

        <div className="razlo-poster-glass razlo-poster-values-bar">
          <span className="razlo-poster-label">Made to be remembered</span>
        </div>
      </motion.div>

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
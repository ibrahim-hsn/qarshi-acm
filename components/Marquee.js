"use client";
import { motion, useScroll, useVelocity, useSpring, useTransform, useMotionValue, useAnimationFrame } from "motion/react";
export default function Marquee({ items }) {
  const xp = useMotionValue(0), { scrollY } = useScroll(), f = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const x = useTransform(xp, v => v + "%");
  useAnimationFrame((_, dt) => { const s = f.get() / 400; let n = xp.get() + (-0.2 - Math.abs(s) * (s < 0 ? -1 : 1) * 0.35) * (dt / 60); if (n <= -25) n += 25; if (n > 0) n -= 25; xp.set(n); });
  return <div className="marq" aria-hidden="true"><motion.div style={{ x }}>{[0, 1, 2, 3].flatMap(i => items.map(t => <span key={i + t}>{t}</span>))}</motion.div></div>;
}

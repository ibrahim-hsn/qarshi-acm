"use client";
import * as m from "motion/react-m";
import { useScroll, useVelocity, useSpring, useTransform, useMotionValue, useAnimationFrame } from "motion/react";
export default function Marquee({ items }) {
  const xp = useMotionValue(0), { scrollY } = useScroll(), f = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const x = useTransform(xp, v => v + "%");
  useAnimationFrame((_, dt) => {
    const s = Math.max(-2, Math.min(2, f.get() / 400));
    let n = xp.get() + (-.015 - Math.abs(s) * (s < 0 ? -1 : 1) * .02625) * (dt / 60);
    if (n <= -25) n += 25;
    if (n > 0) n -= 25;
    xp.set(n);
  });
  return <div className="marq" aria-hidden="true"><m.div style={{ x }}>{[0, 1, 2, 3].flatMap(i => items.map(t => <span key={i + t}>{t}</span>))}</m.div></div>;
}

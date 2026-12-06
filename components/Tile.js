"use client";
import Link from "next/link";
import * as m from "motion/react-m";
import { useMotionValue, useSpring, useTransform } from "motion/react";
const MLink = m.create(Link);
export default function Tile({ href, className = "", i = 0, children }) {
  const mx = useMotionValue(.5), my = useMotionValue(.5), sp = { stiffness: 220, damping: 18 };
  const rx = useSpring(useTransform(my, [0, 1], [6, -6]), sp), ry = useSpring(useTransform(mx, [0, 1], [-6, 6]), sp);
  const glare = useTransform([mx, my], ([x, y]) => `radial-gradient(280px circle at ${x * 100}% ${y * 100}%,rgba(255,255,255,.2),transparent 60%)`);
  const C = href ? MLink : m.div;
  return (<C href={href} className={"tile " + className} style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
    onPointerMove={e => { const r = e.currentTarget.getBoundingClientRect(); mx.set((e.clientX - r.left) / r.width); my.set((e.clientY - r.top) / r.height); }}
    onPointerLeave={() => { mx.set(.5); my.set(.5); }} whileTap={{ scale: .98 }}
    initial={{ opacity: 0, y: 48, scale: .95 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ type: "spring", stiffness: 110, damping: 17, delay: .25 + i * .08 }}>
    {children}<m.span className="glare" style={{ background: glare }} /></C>);
}

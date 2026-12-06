"use client";
import Link from "next/link";
import * as m from "motion/react-m";
import { useMotionValue, useSpring } from "motion/react";
const MLink = m.create(Link);
export default function Btn({ href, className = "btn", children }) {
  const x = useMotionValue(0), y = useMotionValue(0), sp = { stiffness: 300, damping: 16 }, sx = useSpring(x, sp), sy = useSpring(y, sp);
  return <MLink href={href} className={className} style={{ x: sx, y: sy }} whileTap={{ scale: .94 }}
    onPointerMove={e => { const r = e.currentTarget.getBoundingClientRect(); x.set((e.clientX - r.left - r.width / 2) * .3); y.set((e.clientY - r.top - r.height / 2) * .4); }}
    onPointerLeave={() => { x.set(0); y.set(0); }}>{children}</MLink>;
}

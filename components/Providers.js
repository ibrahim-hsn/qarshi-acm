"use client";
import { LazyMotion, MotionConfig } from "motion/react";
const loadFeatures = () => import("motion/react").then(({ domAnimation }) => domAnimation);
export default function Providers({ children }) {
  return <MotionConfig reducedMotion="user"><LazyMotion features={loadFeatures}>{children}</LazyMotion></MotionConfig>;
}

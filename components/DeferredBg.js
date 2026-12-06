"use client";
import dynamic from "next/dynamic";

const Background = dynamic(() => import("./Bg"), { ssr: false });

export default function DeferredBg() {
  return <Background />;
}

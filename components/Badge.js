"use client";
import { useNow } from "@/lib/now";
export default function Badge({ date }) { const up = new Date(date) >= useNow(); return <span className={"badge " + (up ? "up" : "done")}>{up ? "Upcoming" : "Completed"}</span>; }

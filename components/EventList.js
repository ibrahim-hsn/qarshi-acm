"use client";
import { useState } from "react";
import Link from "next/link";
import { SITE } from "@/data/site";
import { fmt } from "@/lib/format";
import { useNow } from "@/lib/now";
export default function EventList() {
  const now = useNow(), [k, setK] = useState("all");
  const evs = SITE.events.map(e => ({ ...e, up: new Date(e.date) >= now })).sort((a, b) => a.up === b.up ? (a.up ? new Date(a.date) - new Date(b.date) : new Date(b.date) - new Date(a.date)) : a.up ? -1 : 1).filter(e => k === "all" || (k === "up") === e.up);
  return (<>
    <div className="chips" role="group" aria-label="Filter events">{[["all", "All"], ["up", "Upcoming"], ["done", "Completed"]].map(([v, t]) => <button key={v} aria-pressed={k === v} onClick={() => setK(v)}>{t}</button>)}</div>
    <div className="list">{evs.map(e => <Link key={e.id} className="ev rise" href={`/events/${e.id}`}><span className="d">{fmt(e.date, { day: "numeric" })}<small>{fmt(e.date, { month: "short", year: "numeric" })}</small></span><span><h3>{e.title}</h3><p>{e.place}</p></span><span className={"badge " + (e.up ? "up" : "done")}>{e.up ? "Upcoming" : "Completed"}</span></Link>)}
      {!evs.length && <div className="card empty"><h3>No events here yet</h3><p>Follow our updates to hear about the next one.</p><Link className="btn" href="/join">Get updates</Link></div>}</div>
  </>);
}

"use client";
import { useState } from "react";
import { SITE } from "@/data/site";
import { fmt } from "@/lib/format";
export default function Verify() {
  const [id, setId] = useState(""), [out, setOut] = useState(null);
  const go = e => { e.preventDefault(); const k = id.trim().toUpperCase(), c = SITE.certs[k]; setOut(c ? <><code>{k}</code> is valid. Issued to {c.name} for {c.event}, {fmt(c.date)}.</> : "No certificate found for that ID. Check the ID and try again."); };
  return (<><form onSubmit={go}><input value={id} onChange={e => setId(e.target.value)} placeholder="ACM-QU-0001" aria-label="Certificate ID" autoComplete="off" /><button className="btn">Verify</button></form><p className="out" aria-live="polite">{out}</p></>);
}

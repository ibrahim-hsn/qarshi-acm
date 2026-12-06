"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
const L = [["/", "Home"], ["/events", "Events"], ["/about", "About"], ["/projects", "Projects"], ["/changelog", "Changelog"], ["/join", "Join"]];
export default function Nav() {
  const p = usePathname().replace(/\/$/, "") || "/";
  const links = L.map(([h, t]) => <Link key={h} href={h} aria-current={(h === "/" ? p === "/" : p === h || p.startsWith(h + "/")) ? "page" : undefined}>{t}</Link>);
  const toggle = () => { const r = document.documentElement, d = (r.dataset.theme || (matchMedia("(prefers-color-scheme:dark)").matches ? "dark" : "light")) === "dark"; r.dataset.theme = d ? "light" : "dark"; try { localStorage.setItem("theme", r.dataset.theme); } catch (e) {} };
  return (<>
    <i className="bar" />
    <header className="nav"><Link className="brand" href="/"><Image src="/assets/logo.webp" alt="" width={48} height={48} priority />ACM Qarshi</Link><nav aria-label="Main">{links}</nav>
      <button className="ic" onClick={toggle} aria-label="Switch light or dark theme">&#9680;</button>
      <button className="ic menu" popoverTarget="menu" aria-label="Open menu">&#9776;</button></header>
    <div id="menu" popover="auto" onClick={e => e.target.closest("a") && e.currentTarget.hidePopover()}>{links}</div>
  </>);
}

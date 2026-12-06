import Link from "next/link";
import { notFound } from "next/navigation";
import Badge from "@/components/Badge";
import LD from "@/components/LD";
import { SITE } from "@/data/site";
import { fmt, evLD } from "@/lib/format";
export const dynamicParams = false;
export const generateStaticParams = () => SITE.events.map(e => ({ id: e.id }));
const find = async p => { const { id } = await p; return SITE.events.find(e => e.id === id); };
export async function generateMetadata({ params }) { const e = await find(params); return e ? { title: e.title, description: e.desc, alternates: { canonical: `/events/${e.id}/` } } : {}; }
export default async function Page({ params }) {
  const e = await find(params); if (!e) notFound();
  return (<><div className="ph"><Badge date={e.date} /><h1>{e.title}</h1><p className="sub">{fmt(e.date, { weekday: "long", day: "numeric", month: "long", year: "numeric" })}, {e.time}. {e.place}.</p></div>
    <div className="detail"><div className="tile"><p>{e.desc}</p></div><div className="tile c-cobalt"><h3>Takeaway kit</h3>{e.kit.length ? <ul>{e.kit.map(k => <li key={k}>{k}</li>)}</ul> : <p>Slides, code and the recording appear here after the event.</p>}</div></div>
    <Link className="back" href="/events">All events</Link><LD data={evLD(e)} /></>);
}

"use client";
import { motion } from "motion/react";
import Tile from "./Tile";
import Btn from "./Btn";
import { SITE } from "@/data/site";
import { fmt } from "@/lib/format";
import { useNow } from "@/lib/now";
const words = "Computing, built in the open.".split(" ");
export default function Home() {
  const now = useNow(), n = SITE.events.filter(e => new Date(e.date) >= now).sort((a, b) => new Date(a.date) - new Date(b.date))[0], l = SITE.changelog[0];
  return (<section className="bento">
    <Tile className="hero-t" i={0}><p className="status">{n ? `Next: ${n.title}, ${fmt(n.date)}` : "Our first event will be announced soon"}</p>
      <h1>{words.map((w, i) => <span className="w" key={i}><motion.span initial={{ y: "115%", rotate: 8 }} animate={{ y: 0, rotate: 0 }} transition={{ type: "spring", stiffness: 80, damping: 15, delay: .2 + i * .1 }}>{w}&nbsp;</motion.span></span>)}</h1>
      <p className="lead">We are the ACM student chapter at Qarshi University. We run workshops, learning tracks and member projects, and document every one of them here.</p>
      <div className="cta"><Btn href="/events">See events</Btn><Btn href="/join" className="btn ghost">Get updates</Btn></div></Tile>
    <Tile className="s2 c-cobalt" i={1} href={n ? `/events/${n.id}` : "/events"}><small>Next event</small><h3>{n ? n.title : "First event coming soon"}</h3><p>{n ? `${fmt(n.date)}, ${n.place}` : "Follow updates to hear first."}</p></Tile>
    <Tile className="s2 c-saffron" i={2} href="/changelog"><small>Latest release</small><h3>{l.title}</h3><p>{l.text}</p><code>{l.v}</code></Tile>
    <Tile className="s3" i={3}><h3>Learning tracks</h3><ul>{SITE.tracks.map(t => <li key={t.name}><b>{t.name}.</b> {t.text}</li>)}</ul></Tile>
    <Tile className="s3 c-teal" i={4}><h3>{SITE.recruiting ? "Applications are open" : "Applications are closed"}</h3><p>{SITE.recruiting ? "Join the chapter and pick a track." : "Events are open to everyone. You will hear first when recruitment reopens."}</p><Btn href="/join">{SITE.recruiting ? "Apply to join" : "Get updates"}</Btn></Tile>
    <Tile className="s2" i={5} href="/events"><h3>Takeaway kits</h3><p>Every event ends with slides, code and a recording you can keep.</p></Tile>
    <Tile className="s2" i={6} href="/join"><h3>Verified certificates</h3><p>Each certificate has an ID anyone can check, for your CV or LinkedIn.</p></Tile>
    <Tile className="s2" i={7} href="/projects"><h3>Member projects</h3><p>See what members build, and submit your own.</p></Tile>
  </section>);
}

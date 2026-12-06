import Head from "@/components/Head";
import { SITE } from "@/data/site";
export const metadata = { title: "About and Team", description: "Meet the team and faculty sponsor of Qarshi University's first ACM student chapter in Lahore, and learn what we do.", alternates: { canonical: "/about/" } };
const cols = ["var(--cobalt)", "var(--teal)", "var(--saffron)"];
export default function Page() { return (<><Head t="About the chapter" s={SITE.about[0]} /><p className="sub" style={{ marginBottom: 40 }}>{SITE.about[1]}</p><h2 style={{ marginBottom: 20 }}>Team</h2><div className="grid team">{SITE.team.map((m, i) => <div className="rise" key={i}><div className="av" style={{ background: cols[i % 3] }}>{m.name.split(" ").map(w => w[0]).join("").slice(0, 2)}</div><b>{m.name}</b><p>{m.role}</p></div>)}</div></>); }

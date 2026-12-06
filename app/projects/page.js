import Link from "next/link";
import Head from "@/components/Head";
import { SITE } from "@/data/site";
export const metadata = { title: "Member Projects", description: "Projects built by members of the ACM student chapter at Qarshi University, Lahore.", alternates: { canonical: "/projects/" } };
export default function Page() { return (<><Head t="Member projects" s="What members have built." /><div className="grid">{SITE.projects.map(p => <div className="card rise" key={p.title}><h3>{p.title}</h3><p>{p.text}</p><a href={p.link}>View project</a></div>)}<div className="card empty"><h3>Built something?</h3><p>Members can submit a project for this page.</p><Link href="/join">Contact the team</Link></div></div></>); }

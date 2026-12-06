import Head from "@/components/Head";
import { SITE } from "@/data/site";
export const metadata = { title: "Changelog", description: "The ACM Qarshi University chapter's first year, released one version at a time.", alternates: { canonical: "/changelog/" } };
export default function Page() { return (<><Head t="Changelog" s="The chapter's first year, released one version at a time." /><ol className="timeline">{SITE.changelog.map(c => <li className="rise" key={c.v}><code>{c.v}</code><h3>{c.title}</h3><p>{c.text}</p></li>)}</ol></>); }

import Head from "@/components/Head";
import Verify from "@/components/Verify";
import { SITE } from "@/data/site";
export const metadata = { title: "Join and Verify Certificates", description: "Join the ACM student chapter at Qarshi University, Lahore, or verify a chapter certificate by its ID.", alternates: { canonical: "/join/" } };
export default function Page() { return (<><Head t="Join the chapter" /><div className="bento" style={{ paddingTop: 0 }}>
  <div className="tile s3 c-teal"><h3>{SITE.recruiting ? "Applications are open" : "Applications are closed"}</h3><p>{SITE.recruiting ? "Fill the form and pick a track." : "Events are open to everyone, and you will hear first when recruitment reopens."}</p><a className="btn" href={SITE.recruiting ? SITE.formUrl : SITE.updatesUrl}>{SITE.recruiting ? "Apply to join" : "Get updates"}</a></div>
  <div className="tile s3"><h3>Verify a certificate</h3><p>Enter the ID printed on a chapter certificate.</p><Verify /></div></div></>); }

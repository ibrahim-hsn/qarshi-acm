import Head from "@/components/Head";
import EventList from "@/components/EventList";
import LD from "@/components/LD";
import { SITE } from "@/data/site";
import { evLD } from "@/lib/format";
export const metadata = { title: "Events", description: "Workshops, talks and contests run by the ACM student chapter at Qarshi University, Lahore. See upcoming events and takeaway kits.", alternates: { canonical: "/events/" } };
export default function Page() { return (<><Head t="Events" s="Select an event for details and the takeaway kit." /><EventList />{SITE.events.map(e => <LD key={e.id} data={evLD(e)} />)}</>); }

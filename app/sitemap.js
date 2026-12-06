import { SITE, URL } from "@/data/site";
export const dynamic = "force-static";
export default () => ["", "/events", "/about", "/projects", "/changelog", "/join", ...SITE.events.map(e => "/events/" + e.id)].map(p => ({ url: URL + p + "/" }));

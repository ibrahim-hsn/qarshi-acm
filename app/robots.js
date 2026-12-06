import { URL } from "@/data/site";
export const dynamic = "force-static";
export default () => ({ rules: { userAgent: "*", allow: "/" }, sitemap: URL + "/sitemap.xml" });

import "./globals.css";
import Providers from "@/components/Providers";
import DeferredBg from "@/components/DeferredBg";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import LD from "@/components/LD";
import { URL as SITE_URL } from "@/data/site";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage", display: "swap" });
const instrument = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument", display: "swap" });
const d = "Official ACM student chapter at Qarshi University, Lahore. Workshops, AI and web learning tracks, programming contests and member projects, documented in public.";
export const metadata = {
  metadataBase: new URL(SITE_URL), title: { default: "ACM Student Chapter, Qarshi University | Lahore", template: "%s | ACM Qarshi University" }, description: d, alternates: { canonical: "/" },
  robots: { index: true, follow: true, "max-image-preview": "large" },
  openGraph: { type: "website", siteName: "ACM Qarshi University", title: "ACM Student Chapter, Qarshi University", description: d, images: ["/assets/og.png"] },
  twitter: { card: "summary_large_image", images: ["/assets/og.png"] }, icons: { icon: "/assets/favicon.png" }
};
export const viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: [{ media: "(prefers-color-scheme: light)", color: "#f3f6f3" }, { media: "(prefers-color-scheme: dark)", color: "#0b1626" }] };
export default function Root({ children }) {
  return (<html lang="en" suppressHydrationWarning><head>
    <script dangerouslySetInnerHTML={{ __html: 'try{var t=localStorage.getItem("theme");if(t)document.documentElement.dataset.theme=t}catch(e){}' }} />
    <LD data={{ "@type": "EducationalOrganization", name: "ACM Student Chapter, Qarshi University", url: SITE_URL + "/", address: { "@type": "PostalAddress", addressLocality: "Lahore", addressCountry: "PK" }, parentOrganization: { "@type": "Organization", name: "Association for Computing Machinery", url: "https://www.acm.org" } }} />
  </head><body className={`${bricolage.variable} ${instrument.variable}`}><Providers><DeferredBg /><Nav /><main className="wrap">{children}</main><Footer /></Providers></body></html>);
}

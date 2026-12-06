import "./globals.css";
import Providers from "@/components/Providers";
import Bg from "@/components/Bg";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import LD from "@/components/LD";
import { URL as SITE_URL } from "@/data/site";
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
    <link rel="preconnect" href="https://fonts.googleapis.com" /><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,200..800&family=Instrument+Sans:wght@400;600&display=swap" />
    <script dangerouslySetInnerHTML={{ __html: 'try{var t=localStorage.getItem("theme");if(t)document.documentElement.dataset.theme=t}catch(e){}' }} />
    <LD data={{ "@type": "EducationalOrganization", name: "ACM Student Chapter, Qarshi University", url: SITE_URL + "/", address: { "@type": "PostalAddress", addressLocality: "Lahore", addressCountry: "PK" }, parentOrganization: { "@type": "Organization", name: "Association for Computing Machinery", url: "https://www.acm.org" } }} />
  </head><body><Providers><Bg /><Nav /><main className="wrap">{children}</main><Footer /></Providers></body></html>);
}

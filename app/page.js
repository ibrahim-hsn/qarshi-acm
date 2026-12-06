import Home from "@/components/Home";
import Marquee from "@/components/Marquee";
const mq = ["AI and machine learning", "Web development", "Competitive programming", "Workshops", "Hackathons", "Talks and contests"];
export default function Page() { return (<><Home /><Marquee items={mq} /></>); }

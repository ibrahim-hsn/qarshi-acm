import Link from "next/link";
export default function Btn({ href, className = "btn", children }) {
  return <Link href={href} className={className}>{children}</Link>;
}

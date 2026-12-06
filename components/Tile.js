import Link from "next/link";
export default function Tile({ href, className = "", i = 0, children }) {
  const props = { className: `tile ${className}`, style: { animationDelay: `${.25 + i * .08}s` } };
  return href ? <Link href={href} {...props}>{children}</Link> : <div {...props}>{children}</div>;
}

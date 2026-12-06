export default function Marquee({ items }) {
  return <div className="marq" aria-hidden="true"><div>{[0, 1, 2, 3].flatMap(i => items.map(t => <span key={i + t}>{t}</span>))}</div></div>;
}

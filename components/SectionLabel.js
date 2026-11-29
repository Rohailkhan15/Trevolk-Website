/* Small caps section tag: Amber on navy, sitting tight above the section heading. */
export default function SectionLabel({ label, className = "" }) {
  return <span className={`section-tag ${className}`}>{label}</span>;
}

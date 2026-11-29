/* Eyebrow with an Amber node dot on the left. */
export default function SectionLabel({ label, className = "" }) {
  return (
    <div className={`section-label ${className}`}>
      <span className="dot" aria-hidden="true" />
      <span className="eyebrow">{label}</span>
    </div>
  );
}

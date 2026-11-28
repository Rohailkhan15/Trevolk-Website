/* Eyebrow with an Amber node dot on the left and the section number on the right. */
export default function SectionLabel({ label, index, className = "" }) {
  return (
    <div className={`section-label ${className}`}>
      <span className="dot" aria-hidden="true" />
      <span className="eyebrow">{label}</span>
      {index && (
        <span className="index" aria-hidden="true">
          {index}
        </span>
      )}
    </div>
  );
}

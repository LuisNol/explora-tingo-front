function SectionHeader({ title, subtitle, backLabel, onBack }) {
  return (
    <div className="section-head">
      <div>
        <p className="eyebrow">{subtitle}</p>
        <h2>{title}</h2>
      </div>
      {onBack ? (
        <button type="button" className="ghost-button" onClick={onBack}>
          {backLabel}
        </button>
      ) : null}
    </div>
  );
}

export default SectionHeader;

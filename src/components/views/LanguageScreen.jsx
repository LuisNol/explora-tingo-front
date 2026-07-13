import SectionHeader from '../shared/SectionHeader';

function LanguageScreen({ copy, title, subtitle, backLabel, onBack, languages, currentLanguage, onSelectLanguage }) {
  return (
    <section className="screen">
      <SectionHeader title={title} subtitle={subtitle} backLabel={backLabel} onBack={onBack} />
      <div className="language-card">
        <h3>{copy.selectLanguage}</h3>
        <p className="language-card__hint">{copy.language}</p>
        <label className="language-select" htmlFor="language-select">
          <span className="sr-only">{copy.selectLanguage}</span>
          <select id="language-select" value={currentLanguage} onChange={(event) => onSelectLanguage(event.target.value)}>
            {languages.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
        </label>
      </div>
    </section>
  );
}

export default LanguageScreen;

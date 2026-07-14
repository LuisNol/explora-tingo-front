function AppTopbar({ copy, weather, language, onSelectLanguage, languages, currentScreen, onNavigate }) {
  const currentLabel = copy[currentScreen] ?? copy.home;

  return (
    <header className="app-topbar">
      <div className="topbar-copy">
        <p className="eyebrow">{currentLabel}</p>
        <h1>{copy.appName}</h1>
      </div>

      <div className="topbar-actions">
        <button type="button" className="chip-button" onClick={() => onNavigate('weather')}>
          🌦️ {weather.temperature}
        </button>
        <label className="language-select language-select--topbar" htmlFor="language-select-topbar">
          <span className="sr-only">{copy.selectLanguage}</span>
          <span aria-hidden="true">🌍</span>
          <select id="language-select-topbar" value={language} onChange={(e) => onSelectLanguage(e.target.value)}>
            {languages.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
        </label>
      </div>
    </header>
  );
}

export default AppTopbar;

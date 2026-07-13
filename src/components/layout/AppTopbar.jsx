function AppTopbar({ copy, weather, language, currentScreen, onNavigate }) {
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
        <button
          type="button"
          className="chip-button chip-button--icon"
          onClick={() => onNavigate('language')}
          aria-label={language === 'es' ? 'Cambiar idioma' : 'Change language'}
          title={language === 'es' ? 'Cambiar idioma' : 'Change language'}
        >
          <span aria-hidden="true">🌍</span>
          <span className="sr-only">{language === 'es' ? 'Idioma' : 'Language'}</span>
        </button>
      </div>
    </header>
  );
}

export default AppTopbar;

function HomeDashboard({ copy, weather, navigationSections, homeHighlights, onNavigate, placeCount, favoriteCount }) {
  return (
    <section className="screen screen--home">
      <div className="dashboard-hero">
        <div className="hero-panel hero-panel--dashboard">
          <div>
            <p className="eyebrow">{copy.welcome}</p>
            <h1>{copy.appName}</h1>
            <p className="hero-panel__subtitle">{copy.tagline}</p>
          </div>
          <div className="hero-panel__weather">
            <span>📍 {weather.city}</span>
            <strong>{weather.temperature}</strong>
            <small>{copy.weatherState}</small>
          </div>
        </div>

        <div className="dashboard-stats">
          <div className="stat-card">
            <span>🏞️</span>
            <strong>{placeCount}</strong>
            <small>Lugares</small>
          </div>
          <div className="stat-card">
            <span>❤️</span>
            <strong>{favoriteCount}</strong>
            <small>Favoritos</small>
          </div>
          <div className="stat-card">
            <span>🌦️</span>
            <strong>{weather.temperature}</strong>
            <small>Clima</small>
          </div>
        </div>
      </div>

      <div className="dashboard-section">
        <div className="section-head section-head--compact">
          <div>
            <p className="eyebrow">Accesos</p>
            <h2>Qué quieres hacer</h2>
          </div>
        </div>
        <div className="home-grid home-grid--primary">
          {navigationSections
            .filter((section) => section.key !== 'home')
            .slice(0, 4)
            .map((section) => (
              <button key={section.key} type="button" className="menu-card menu-card--large" onClick={() => onNavigate(section.screen)}>
                <span className="menu-card__icon">{section.icon}</span>
                <strong>{copy[section.key] ?? section.key}</strong>
                <p>
                  {section.key === 'places' && 'Explora los destinos principales.'}
                  {section.key === 'hotels' && 'Busca hospedaje disponible.'}
                  {section.key === 'restaurants' && 'Revisa dónde comer.'}
                  {section.key === 'planner' && 'Arma un itinerario simple.'}
                </p>
              </button>
            ))}
        </div>
      </div>

      <div className="dashboard-section">
        <div className="section-head section-head--compact">
          <div>
            <p className="eyebrow">Resumen</p>
            <h2>Información local</h2>
          </div>
        </div>
        <div className="home-highlights">
          {homeHighlights.map((item) => (
            <article key={item.title} className="highlight-card">
              <span>{item.icon}</span>
              <div>
                <strong>{item.title}</strong>
                <p>{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HomeDashboard;

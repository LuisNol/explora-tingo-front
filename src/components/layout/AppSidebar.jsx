function AppSidebar({ heroImage, copy, weather, groupedSections, navigationSections, currentScreen, onNavigate, offlineLabel }) {
  const sectionsByKey = new Map(navigationSections.map((section) => [section.key, section]));

  return (
    <aside className="app-sidebar">
      <button type="button" className="brand-lockup brand-lockup--sidebar" onClick={() => onNavigate('home')}>
        <img src={heroImage} alt="Explora Tingo" />
        <div>
          <strong>{copy.appName}</strong>
          <span>{copy.tagline}</span>
        </div>
      </button>

      <div className="sidebar-card sidebar-card--weather">
        <span className="sidebar-label">{copy.climate}</span>
        <strong>{weather.temperature}</strong>
        <p>{weather.city}</p>
        <small>{copy.offlineNote}</small>
      </div>

      <nav className="sidebar-nav" aria-label="Navegación principal">
        {Object.entries(groupedSections).map(([groupName, sections]) => (
          <div key={groupName} className="sidebar-group">
            <span className="sidebar-label">{groupName}</span>
            <div className="sidebar-group__items">
              {sections.map((sectionKey) => {
                const section = sectionsByKey.get(sectionKey);

                if (!section) {
                  return null;
                }

                return (
                  <button
                    key={`${groupName}-${section.key}`}
                    type="button"
                    className={`sidebar-nav__item ${currentScreen === section.screen ? 'is-active' : ''}`}
                    onClick={() => onNavigate(section.screen)}
                  >
                    <span>{section.icon}</span>
                    <strong>{copy[section.key] ?? section.key}</strong>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="sidebar-card sidebar-card--note">
        <span className="sidebar-label">Offline</span>
        <p>{offlineLabel}</p>
      </div>
    </aside>
  );
}

export default AppSidebar;

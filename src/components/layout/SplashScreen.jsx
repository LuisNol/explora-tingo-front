function SplashScreen({ copy, heroImage }) {
  return (
    <div className="app-shell app-shell--splash">
      <div className="splash-card">
        <div className="splash-logo-wrap">
          <img className="splash-logo" src={heroImage} alt="Explora Tingo" />
        </div>
        <p className="eyebrow">{copy.appName}</p>
        <h1>{copy.tagline}</h1>
        <div className="splash-loading-panel">
          <p>{copy.loading}</p>
          <div className="loader-track" aria-hidden="true">
            <span className="loader-bar" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default SplashScreen;

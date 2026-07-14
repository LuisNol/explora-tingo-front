function SplashScreen({ copy, heroImage }) {
  return (
    <div className="app-shell app-shell--splash">
      <div className="splash-card">
        <div className="splash-logo-wrap">
          <img className="splash-logo" src={heroImage} alt="Explora Tingo" />
        </div>
        <p className="eyebrow">{copy.appName}</p>
        <h1>{copy.tagline}</h1>
        <div className="splash-loading-panel" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <div className="loader-circular" aria-label={copy.loading}></div>
          <p>{copy.loading}</p>
        </div>
      </div>
    </div>
  );
}

export default SplashScreen;

import SectionHeader from '../shared/SectionHeader';

function WeatherScreen({ copy, title, subtitle, backLabel, onBack, weather }) {
  return (
    <section className="screen">
      <SectionHeader title={title} subtitle={subtitle} backLabel={backLabel} onBack={onBack} />
      <div className="weather-card">
        <div className="weather-card__main">
          <span className="weather-icon">🌦️</span>
          <div>
            <h3>{weather.city}</h3>
            <strong>{weather.temperature}</strong>
          </div>
        </div>
        <div className="metric-grid">
          <div>
            <span>{copy.weatherState}</span>
            <strong>{weather.state}</strong>
          </div>
          <div>
            <span>{copy.humidity}</span>
            <strong>{weather.humidity}</strong>
          </div>
          <div>
            <span>{copy.rain}</span>
            <strong>{weather.rain}</strong>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WeatherScreen;

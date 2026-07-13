import SectionHeader from '../shared/SectionHeader';

function MapScreen({ copy, title, subtitle, backLabel, onBack }) {
  return (
    <section className="screen">
      <SectionHeader title={title} subtitle={subtitle} backLabel={backLabel} onBack={onBack} />
      <div className="map-card">
        <div className="map-card__canvas">
          <span className="map-marker map-marker--one">🏞️</span>
          <span className="map-marker map-marker--two">🏨</span>
          <span className="map-marker map-marker--three">🍽️</span>
          <span className="map-marker map-marker--four">🗺️</span>
        </div>
        <p>Ruta visual de referencia para moverte entre los puntos principales de la ciudad.</p>
      </div>
    </section>
  );
}

export default MapScreen;

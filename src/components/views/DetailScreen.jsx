import SectionHeader from '../shared/SectionHeader';

function DetailScreen({
  copy,
  selectedPlace,
  backLabel,
  onBack,
  renderStars,
  isFavorite,
  onListenGuide,
  onOpenMap,
  onToggleFavorite,
  onShare,
}) {
  return (
    <section className="screen">
      <SectionHeader title={copy.detail} subtitle={selectedPlace.category} backLabel={backLabel} onBack={onBack} />
      <article className="detail-card">
        <div
          className="detail-hero"
          style={{ background: `${selectedPlace.image}, linear-gradient(180deg, rgba(255,255,255,0.12), rgba(0,0,0,0.18))` }}
        >
          <span className="detail-chip">{selectedPlace.category}</span>
          <span className="detail-name">{selectedPlace.name}</span>
        </div>

        <div className="detail-body">
          <div className="rating-line">{renderStars(selectedPlace.rating)}</div>
          <div className="detail-grid">
            <div>
              <span>{copy.description}</span>
              <p>{selectedPlace.description}</p>
            </div>
            <div>
              <span>{copy.schedule}</span>
              <p>{selectedPlace.schedule}</p>
            </div>
            <div>
              <span>{copy.price}</span>
              <p>{selectedPlace.price}</p>
            </div>
            <div>
              <span>{copy.howToGetThere}</span>
              <p>{selectedPlace.route}</p>
            </div>
          </div>

          <div className="action-row">
            <button type="button" className="primary-button" onClick={onListenGuide}>
              🎧 {copy.listenGuide}
            </button>
            <button type="button" className="secondary-button" onClick={onOpenMap}>
              🗺️ {copy.viewMap}
            </button>
            <button type="button" className="secondary-button" onClick={onToggleFavorite}>
              {isFavorite ? '❤️' : '🤍'} {copy.favorite}
            </button>
            <button type="button" className="secondary-button" onClick={onShare}>
              📤 {copy.share}
            </button>
          </div>
        </div>
      </article>
    </section>
  );
}

export default DetailScreen;

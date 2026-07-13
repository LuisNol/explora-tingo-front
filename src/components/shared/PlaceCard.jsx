function PlaceCard({ place, isFavorite, openLabel, onOpen, onToggleFavorite, renderStars }) {
  return (
    <button type="button" className="place-card" onClick={onOpen}>
      <div
        className="place-card__photo"
        style={{
          background: `${place.image}, radial-gradient(circle at top, rgba(255,255,255,0.15), transparent 55%)`,
        }}
      >
        <span className="place-card__badge">{place.category}</span>
        <span className="place-card__favorite">{isFavorite ? '❤️' : '🤍'}</span>
      </div>

      <div className="place-card__body">
        <div>
          <h3>{place.name}</h3>
          <p>{place.description}</p>
        </div>
        <div className="place-card__meta">
          <span>{renderStars(place.rating)}</span>
          <span>{openLabel}</span>
        </div>
      </div>

      <span className="sr-only">{onToggleFavorite ? 'fav' : 'open'}</span>
    </button>
  );
}

export default PlaceCard;

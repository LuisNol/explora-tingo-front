import PlaceCard from '../shared/PlaceCard';
import SectionHeader from '../shared/SectionHeader';

function FavoritesScreen({
  copy,
  title,
  subtitle,
  backLabel,
  onBack,
  favorites,
  favoritePlaces,
  openLabel,
  onOpenPlace,
  onToggleFavorite,
  renderStars,
}) {
  return (
    <section className="screen">
      <SectionHeader title={title} subtitle={subtitle} backLabel={backLabel} onBack={onBack} />
      <div className="stack-list">
        {favoritePlaces.length > 0 ? (
          favoritePlaces.map((place) => (
            <PlaceCard
              key={place.id}
              place={place}
              isFavorite={favorites.includes(place.id)}
              openLabel={openLabel}
              onOpen={() => onOpenPlace(place.id)}
              onToggleFavorite={() => onToggleFavorite(place.id)}
              renderStars={renderStars}
            />
          ))
        ) : (
          <div className="empty-state">
            <strong>No hay favoritos aún.</strong>
            <p>Marca lugares desde el detalle para verlos aquí.</p>
          </div>
        )}
      </div>
    </section>
  );
}

export default FavoritesScreen;

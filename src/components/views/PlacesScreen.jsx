import PlaceCard from '../shared/PlaceCard';
import SectionHeader from '../shared/SectionHeader';

function PlacesScreen({
  copy,
  title,
  subtitle,
  backLabel,
  onBack,
  search,
  onSearch,
  places,
  favorites,
  openLabel,
  onOpenPlace,
  onToggleFavorite,
  renderStars,
}) {
  return (
    <section className="screen">
      <SectionHeader title={title} subtitle={subtitle} backLabel={backLabel} onBack={onBack} />
      <label className="search-field search-field--compact">
        <span>🔍</span>
        <input type="search" placeholder={copy.search} value={search} onChange={(event) => onSearch(event.target.value)} />
      </label>
      <div className="stack-list">
        {places.map((place) => (
          <PlaceCard
            key={place.id}
            place={place}
            isFavorite={favorites.includes(place.id)}
            openLabel={openLabel}
            onOpen={() => onOpenPlace(place.id)}
            onToggleFavorite={() => onToggleFavorite(place.id)}
            renderStars={renderStars}
          />
        ))}
      </div>
    </section>
  );
}

export default PlacesScreen;

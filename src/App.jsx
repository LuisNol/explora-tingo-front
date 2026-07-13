import { useEffect, useMemo, useState } from 'react';
import heroImage from './assets/hero.png';
import AppSidebar from './components/layout/AppSidebar';
import AppTopbar from './components/layout/AppTopbar';
import SplashScreen from './components/layout/SplashScreen';
import HomeDashboard from './components/home/HomeDashboard';
import DetailScreen from './components/views/DetailScreen';
import FavoritesScreen from './components/views/FavoritesScreen';
import GuideScreen from './components/views/GuideScreen';
import LanguageScreen from './components/views/LanguageScreen';
import ListScreen from './components/views/ListScreen';
import MapScreen from './components/views/MapScreen';
import PlannerScreen from './components/views/PlannerScreen';
import PlacesScreen from './components/views/PlacesScreen';
import WeatherScreen from './components/views/WeatherScreen';
import {
  homeHighlights,
  languages,
  navigationSections,
  planningOptions,
  places,
  restaurants,
  sectionGroups,
  hotels,
  strings,
  storageKeys,
  weather,
} from './data/tingoContent';
import { buildItinerary, matchesQuery } from './utils/tingoHelpers';

const defaultFavorites = ['bella-durmiente', 'laguna-milagros'];

function App() {
  const [screen, setScreen] = useState('splash');
  const [selectedPlaceId, setSelectedPlaceId] = useState('bella-durmiente');
  const [placeSearch, setPlaceSearch] = useState('');
  const [hotelSearch, setHotelSearch] = useState('');
  const [restaurantSearch, setRestaurantSearch] = useState('');
  const [plannerDays, setPlannerDays] = useState(2);
  const [generatedPlan, setGeneratedPlan] = useState([]);
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(storageKeys.favorites)) ?? defaultFavorites;
    } catch {
      return defaultFavorites;
    }
  });
  const [language, setLanguage] = useState(() => localStorage.getItem(storageKeys.language) ?? 'es');
  const [guideTarget, setGuideTarget] = useState('bella-durmiente');

  const copy = strings[language];

  useEffect(() => {
    if (screen !== 'splash') {
      return undefined;
    }

    const timer = window.setTimeout(() => {
      setScreen('home');
    }, 3000);

    return () => window.clearTimeout(timer);
  }, [screen]);

  useEffect(() => {
    localStorage.setItem(storageKeys.favorites, JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem(storageKeys.language, language);
  }, [language]);

  const selectedPlace = useMemo(
    () => places.find((place) => place.id === selectedPlaceId) ?? places[0],
    [selectedPlaceId],
  );

  const guidePlace = useMemo(
    () => places.find((place) => place.id === guideTarget) ?? selectedPlace,
    [guideTarget, selectedPlace],
  );

  const favoritePlaces = useMemo(
    () => places.filter((place) => favorites.includes(place.id)),
    [favorites],
  );

  const filteredPlaces = useMemo(
    () => places.filter((place) => matchesQuery(place.name, placeSearch, place.labelEn, language)),
    [language, placeSearch],
  );

  const filteredHotels = useMemo(
    () => hotels.filter((hotel) => hotel.toLowerCase().includes(hotelSearch.toLowerCase())),
    [hotelSearch],
  );

  const filteredRestaurants = useMemo(
    () => restaurants.filter((restaurant) => restaurant.toLowerCase().includes(restaurantSearch.toLowerCase())),
    [restaurantSearch],
  );

  const itinerary = useMemo(() => buildItinerary(plannerDays), [plannerDays]);

  function toggleFavorite(placeId) {
    setFavorites((current) =>
      current.includes(placeId) ? current.filter((id) => id !== placeId) : [...current, placeId],
    );
  }

  function openPlace(placeId) {
    setSelectedPlaceId(placeId);
    setScreen('detail');
  }

  function handleShare(place) {
    const text = `${place.name} - ${place.description}`;
    if (navigator.share) {
      navigator.share({ title: place.name, text });
      return;
    }

    navigator.clipboard?.writeText(text);
    window.alert('Contenido copiado al portapapeles.');
  }

  function createPlan() {
    setGeneratedPlan(buildItinerary(plannerDays));
  }

  function renderStars(rating) {
    return '★★★★★'.slice(0, rating);
  }

  if (screen === 'splash') {
    return <SplashScreen copy={copy} heroImage={heroImage} />;
  }

  return (
    <div className="web-app-shell">
      <AppSidebar
        heroImage={heroImage}
        copy={copy}
        weather={weather}
        groupedSections={sectionGroups}
        navigationSections={navigationSections}
        currentScreen={screen}
        onNavigate={setScreen}
        offlineLabel={copy.offlineNote}
      />

      <div className="app-frame">
        <AppTopbar copy={copy} weather={weather} language={language} currentScreen={screen} onNavigate={setScreen} />

        <main className="screen-area">
          {screen === 'home' && (
            <HomeDashboard
              copy={copy}
              weather={weather}
              navigationSections={navigationSections}
              homeHighlights={homeHighlights}
              onNavigate={setScreen}
              placeCount={places.length}
              favoriteCount={favorites.length}
            />
          )}

          {screen === 'places' && (
            <PlacesScreen
              copy={copy}
              title={copy.places}
              subtitle={copy.appName}
              backLabel={copy.back}
              onBack={() => setScreen('home')}
              search={placeSearch}
              onSearch={setPlaceSearch}
              places={filteredPlaces}
              favorites={favorites}
              openLabel={copy.open}
              onOpenPlace={openPlace}
              onToggleFavorite={toggleFavorite}
              renderStars={renderStars}
            />
          )}

          {screen === 'detail' && (
            <DetailScreen
              copy={copy}
              selectedPlace={selectedPlace}
              backLabel={copy.back}
              onBack={() => setScreen('places')}
              renderStars={renderStars}
              isFavorite={favorites.includes(selectedPlace.id)}
              onListenGuide={() => {
                setGuideTarget(selectedPlace.id);
                setScreen('guide');
              }}
              onOpenMap={() => setScreen('map')}
              onToggleFavorite={() => toggleFavorite(selectedPlace.id)}
              onShare={() => handleShare(selectedPlace)}
            />
          )}

          {screen === 'hotels' && (
            <ListScreen
              title={copy.hotels}
              subtitle={copy.appName}
              backLabel={copy.back}
              onBack={() => setScreen('home')}
              copy={copy}
              search={hotelSearch}
              onSearch={setHotelSearch}
              items={filteredHotels}
              itemIcon="🏨"
              onSelect={() => setScreen('detail')}
            />
          )}

          {screen === 'restaurants' && (
            <ListScreen
              title={copy.restaurants}
              subtitle={copy.appName}
              backLabel={copy.back}
              onBack={() => setScreen('home')}
              copy={copy}
              search={restaurantSearch}
              onSearch={setRestaurantSearch}
              items={filteredRestaurants}
              itemIcon="🍽️"
              onSelect={() => setScreen('detail')}
            />
          )}

          {screen === 'planner' && (
            <PlannerScreen
              copy={copy}
              title={copy.planner}
              subtitle={copy.appName}
              backLabel={copy.back}
              onBack={() => setScreen('home')}
              planningOptions={planningOptions}
              plannerDays={plannerDays}
              onPlannerDaysChange={setPlannerDays}
              createPlanLabel={copy.createPlan}
              onCreatePlan={createPlan}
              itineraryLabel={copy.itinerary}
              itinerary={generatedPlan.length > 0 ? generatedPlan : itinerary}
            />
          )}

          {screen === 'weather' && (
            <WeatherScreen
              copy={copy}
              title={copy.climate}
              subtitle={weather.city}
              backLabel={copy.back}
              onBack={() => setScreen('home')}
              weather={weather}
            />
          )}

          {screen === 'language' && (
            <LanguageScreen
              copy={copy}
              title={copy.language}
              subtitle={copy.appName}
              backLabel={copy.back}
              onBack={() => setScreen('home')}
              languages={languages}
              currentLanguage={language}
              onSelectLanguage={setLanguage}
            />
          )}

          {screen === 'favorites' && (
            <FavoritesScreen
              copy={copy}
              title={copy.favoritesTitle}
              subtitle={copy.appName}
              backLabel={copy.back}
              onBack={() => setScreen('home')}
              favorites={favorites}
              favoritePlaces={favoritePlaces}
              openLabel={copy.open}
              onOpenPlace={openPlace}
              onToggleFavorite={toggleFavorite}
              renderStars={renderStars}
            />
          )}

          {screen === 'map' && (
            <MapScreen
              copy={copy}
              title={copy.map}
              subtitle={copy.appName}
              backLabel={copy.back}
              onBack={() => setScreen('home')}
            />
          )}

          {screen === 'guide' && (
            <GuideScreen
              copy={copy}
              title={copy.virtualGuide}
              subtitle={guidePlace.name}
              backLabel={copy.back}
              onBack={() => setScreen('detail')}
              guidePlace={guidePlace}
              onOpenDetail={() => setScreen('detail')}
              onOpenMap={() => setScreen('map')}
            />
          )}
        </main>
      </div>
    </div>
  );
}

export default App;

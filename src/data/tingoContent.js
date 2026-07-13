export const strings = {
  es: {
    appName: 'Explora Tingo',
    tagline: 'Descubre Tingo María',
    home: 'Inicio',
    loading: 'Cargando...',
    welcome: 'Bienvenido',
    search: 'Buscar...',
    places: 'Lugares turísticos',
    hotels: 'Hoteles',
    lodging: 'Hospedajes',
    restaurants: 'Restaurantes',
    map: 'Mapa',
    guide: 'Guía Virtual',
    planner: 'Planificador',
    language: 'Idioma',
    favorites: 'Favoritos',
    climate: 'Clima',
    weatherState: 'Soleado',
    planTitle: 'Crea tu itinerario',
    chooseDays: '¿Cuántos días estarás?',
    createPlan: 'Crear itinerario',
    itinerary: 'Plan sugerido',
    favoritesTitle: 'Mis favoritos',
    selectLanguage: 'Selecciona un idioma',
    detail: 'Detalle del lugar',
    description: 'Descripción',
    schedule: 'Horario',
    price: 'Precio',
    howToGetThere: 'Cómo llegar',
    listenGuide: 'Escuchar guía',
    viewMap: 'Ver mapa',
    favorite: 'Favorito',
    share: 'Compartir',
    back: 'Volver',
    open: 'Abrir',
    day: 'Día',
    humidity: 'Humedad',
    rain: 'Lluvia',
    virtualGuide: 'Guía virtual',
    virtualGuideLabel: 'Narración rápida',
    offlineNote: 'Información local disponible sin conexión.',
  },
  en: {
    appName: 'Explore Tingo',
    tagline: 'Discover Tingo María',
    home: 'Home',
    loading: 'Loading...',
    welcome: 'Welcome',
    search: 'Search...',
    places: 'Tourist places',
    hotels: 'Hotels',
    lodging: 'Lodging',
    restaurants: 'Restaurants',
    map: 'Map',
    guide: 'Virtual Guide',
    planner: 'Planner',
    language: 'Language',
    favorites: 'Favorites',
    climate: 'Weather',
    weatherState: 'Sunny',
    planTitle: 'Create your itinerary',
    chooseDays: 'How many days will you stay?',
    createPlan: 'Create itinerary',
    itinerary: 'Suggested plan',
    favoritesTitle: 'My favorites',
    selectLanguage: 'Select a language',
    detail: 'Place detail',
    description: 'Description',
    schedule: 'Schedule',
    price: 'Price',
    howToGetThere: 'How to get there',
    listenGuide: 'Listen to guide',
    viewMap: 'View map',
    favorite: 'Favorite',
    share: 'Share',
    back: 'Back',
    open: 'Open',
    day: 'Day',
    humidity: 'Humidity',
    rain: 'Rain',
    virtualGuide: 'Virtual guide',
    virtualGuideLabel: 'Quick narration',
    offlineNote: 'Local information available offline.',
  },
};

export const places = [
  {
    id: 'lechuzas',
    name: 'Cueva de las Lechuzas',
    labelEn: 'Owls Cave',
    category: 'Naturaleza',
    rating: 5,
    schedule: '08:00 - 17:30',
    price: 'S/ 10',
    route: 'A 20 minutos del centro, ruta señalizada.',
    description:
      'Un clásico de Tingo María con senderos, formaciones rocosas y una experiencia ideal para familias y viajeros curiosos.',
    guide:
      'La Cueva de las Lechuzas destaca por su entorno natural, su acceso sencillo y el contraste entre selva, piedra y río.',
    image:
      'linear-gradient(135deg, rgba(14, 105, 72, 0.92), rgba(40, 178, 197, 0.85))',
  },
  {
    id: 'bella-durmiente',
    name: 'Bella Durmiente',
    labelEn: 'Sleeping Beauty Hill',
    category: 'Mirador',
    rating: 5,
    schedule: 'Todo el día',
    price: 'Gratis',
    route: 'Se observa desde varios puntos de la ciudad.',
    description:
      'La silueta más emblemática de la ciudad. Perfecta para fotos, atardeceres y un paseo panorámico.',
    guide:
      'Bella Durmiente es el símbolo visual de Tingo María y un punto de referencia para entender la ciudad y su paisaje.',
    image:
      'linear-gradient(135deg, rgba(34, 103, 84, 0.95), rgba(252, 204, 68, 0.85))',
  },
  {
    id: 'laguna-milagros',
    name: 'Laguna Los Milagros',
    labelEn: 'Los Milagros Lagoon',
    category: 'Laguna',
    rating: 4,
    schedule: '07:00 - 18:00',
    price: 'S/ 8',
    route: 'Acceso por carretera y tramo final señalizado.',
    description:
      'Agua tranquila, observación de aves y paseos en bote para quienes buscan una visita relajada.',
    guide:
      'La laguna ofrece una pausa serena y miradores naturales ideales para recorrer sin prisa.',
    image:
      'linear-gradient(135deg, rgba(38, 121, 191, 0.95), rgba(79, 195, 247, 0.9))',
  },
  {
    id: 'santa-carmen',
    name: 'Catarata Santa Carmen',
    labelEn: 'Santa Carmen Waterfall',
    category: 'Cascada',
    rating: 4,
    schedule: '08:00 - 16:30',
    price: 'S/ 12',
    route: 'Sendero corto con tramos húmedos.',
    description:
      'Una parada refrescante con caída de agua y entorno selvático para rutas de medio día.',
    guide:
      'La catarata combina caminata ligera, paisaje verde y una experiencia muy popular para refrescarse.',
    image:
      'linear-gradient(135deg, rgba(0, 120, 94, 0.95), rgba(137, 202, 73, 0.88))',
  },
  {
    id: 'parque-nacional',
    name: 'Parque Nacional',
    labelEn: 'National Park',
    category: 'Reserva',
    rating: 5,
    schedule: '06:00 - 18:00',
    price: 'S/ 15',
    route: 'Ingreso controlado con guías locales.',
    description:
      'Ruta para senderismo, biodiversidad y vistas que conectan con la esencia de la selva alta.',
    guide:
      'El parque es la puerta más directa para sentir la magnitud del ecosistema de Tingo María.',
    image:
      'linear-gradient(135deg, rgba(19, 81, 68, 0.97), rgba(27, 146, 114, 0.82))',
  },
];

export const hotels = ['Hotel Bella Durmiente', 'Hotel Río Verde', 'Hotel Plaza'];
export const restaurants = ['El Bijao', 'La Patarashca', 'El Mirador'];
export const languages = [
  { id: 'es', name: 'Español', icon: '🇪🇸' },
  { id: 'en', name: 'English', icon: '🇺🇸' },
];
export const weather = {
  city: 'Tingo María',
  temperature: '28°C',
  state: 'Soleado',
  humidity: '82%',
  rain: '10%',
};

export const planningOptions = [1, 2, 3, 4];

export const storageKeys = {
  favorites: 'explora-tingo-favorites',
  language: 'explora-tingo-language',
};

export const navigationSections = [
  { key: 'home', icon: '🏠', screen: 'home', group: 'Inicio' },
  { key: 'places', icon: '🏞️', screen: 'places', group: 'Descubrir' },
  { key: 'hotels', icon: '🏨', screen: 'hotels', group: 'Viajar' },
  { key: 'restaurants', icon: '🍽️', screen: 'restaurants', group: 'Viajar' },
  { key: 'map', icon: '🗺️', screen: 'map', group: 'Descubrir' },
  { key: 'guide', icon: '🎧', screen: 'guide', group: 'Descubrir' },
  { key: 'planner', icon: '🗓️', screen: 'planner', group: 'Planificar' },
  { key: 'language', icon: '🌍', screen: 'language', group: 'Configurar' },
  { key: 'favorites', icon: '❤️', screen: 'favorites', group: 'Guardar' },
  { key: 'climate', icon: '🌦️', screen: 'weather', group: 'Descubrir' },
];

export const homeHighlights = [
  {
    icon: '🔍',
    title: 'Explorar',
    text: 'Busca lugares, hoteles y restaurantes desde el panel lateral o el buscador de cada sección.',
  },
  {
    icon: '🗓️',
    title: 'Planificador',
    text: 'Genera una ruta sugerida para 1 a 4 días con referencias de visita reales.',
  },
  {
    icon: '❤️',
    title: 'Favoritos',
    text: 'Guarda lugares clave y retómalo después sin perder tus selecciones.',
  },
];

export const sectionGroups = {
  Inicio: ['home'],
  Descubrir: ['places', 'map', 'guide', 'climate'],
  Viajar: ['hotels', 'restaurants'],
  Planificar: ['planner'],
  Configurar: ['language'],
  Guardar: ['favorites'],
};

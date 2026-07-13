export function matchesQuery(name, query, alternateLabel, language) {
  const normalizedQuery = query.trim().toLowerCase();
  if (!normalizedQuery) {
    return true;
  }

  const haystack = `${name} ${alternateLabel ?? ''} ${language}`.toLowerCase();
  return haystack.includes(normalizedQuery);
}

export function buildItinerary(days) {
  const plans = [
    { day: 1, items: ['Cueva de las Lechuzas', 'Bella Durmiente', 'Almuerzo típico'] },
    { day: 2, items: ['Laguna Los Milagros', 'Catarata Santa Carmen'] },
    { day: 3, items: ['Parque Nacional', 'Paseo por la ciudad'] },
    { day: 4, items: ['Mercado local', 'Tiempo libre', 'Atardecer panorámico'] },
  ];

  return plans.slice(0, days);
}

// `color` fills the top of the swipe card; `ink` is the text colour that reads well on it.
export const CATEGORIES = {
  sports: { label: 'Sports', emoji: '🏃', color: '#FF5A3C', ink: '#FFFFFF' },
  outdoors: { label: 'Outdoors', emoji: '🌲', color: '#178F5F', ink: '#FFFFFF' },
  food: { label: 'Food & drinks', emoji: '🍜', color: '#FFB224', ink: '#1A1206' },
  culture: { label: 'Culture', emoji: '🎨', color: '#7457FF', ink: '#FFFFFF' },
  games: { label: 'Games', emoji: '🎲', color: '#2E7BFF', ink: '#FFFFFF' },
  music: { label: 'Music', emoji: '🎸', color: '#E5409B', ink: '#FFFFFF' },
  learning: { label: 'Learning', emoji: '📚', color: '#7ED9E6', ink: '#06272C' },
  other: { label: 'Other', emoji: '✨', color: '#C9CCD3', ink: '#15161A' },
};

export const categoryOf = (key) => CATEGORIES[key] || CATEGORIES.other;

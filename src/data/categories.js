export const CATEGORIES = {
  sports: { label: 'Sports', emoji: '🏃', from: '#ff7a59', to: '#ff3d6e' },
  outdoors: { label: 'Outdoors', emoji: '🌲', from: '#34c38f', to: '#118a7e' },
  food: { label: 'Food & drinks', emoji: '🍜', from: '#ffb547', to: '#ff7b2e' },
  culture: { label: 'Culture', emoji: '🎨', from: '#a479ff', to: '#6c4cf5' },
  games: { label: 'Games', emoji: '🎲', from: '#4fa3ff', to: '#3466f5' },
  music: { label: 'Music', emoji: '🎸', from: '#ff6fb5', to: '#c63fd6' },
  learning: { label: 'Learning', emoji: '📚', from: '#2ec5d3', to: '#2f7fd6' },
  other: { label: 'Other', emoji: '✨', from: '#8f9bb3', to: '#59647d' },
};

export const categoryOf = (key) => CATEGORIES[key] || CATEGORIES.other;

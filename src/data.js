import rawAssets from './assets.json';

export const themes = [
  {
    id: 'army',
    title: 'Tactical Army',
    subtitle: 'DEFENSE & STRATEGY',
    description: 'Explore the rugged and disciplined world of tactical military operations. Built for endurance, designed for dominance.',
    features: ['Camouflage', 'Durability', 'Precision'],
    accent: '#4a7c59',
    accentGlow: 'rgba(74, 124, 89, 0.3)',
    images: rawAssets.filter(asset => asset.includes('army/'))
  },
  {
    id: 'motorsport',
    title: 'Motorsport Racing',
    subtitle: 'SPEED & PERFORMANCE',
    description: 'High-speed adrenaline, aerodynamic precision, and pure performance on the track.',
    features: ['Aerodynamics', 'Speed', 'Agility'],
    accent: '#e63946',
    accentGlow: 'rgba(230, 57, 70, 0.3)',
    images: rawAssets.filter(asset => asset.includes('motorsport/'))
  },
  {
    id: 'space_theme',
    title: 'Deep Space',
    subtitle: 'EXPLORATION & INFINITY',
    description: 'Journey beyond the stars. Discover the unknown depths of the cosmos and uncharted galaxies.',
    features: ['Exploration', 'Infinity', 'Mystery'],
    accent: '#7b2ff7',
    accentGlow: 'rgba(123, 47, 247, 0.3)',
    images: rawAssets.filter(asset => asset.includes('space_theme/'))
  }
];

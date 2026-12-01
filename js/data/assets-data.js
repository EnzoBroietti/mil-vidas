/* =========================================================================
   Mil Vidas — data/assets-data.js
   Modelos de imóveis e veículos (nomes genéricos, sem marcas reais).
   base = preço em valor base; trend = variação anual média (%);
   upkeep = manutenção anual (% do valor).
   ========================================================================= */
window.MV = window.MV || {};
MV.data = MV.data || {};

MV.data.houses = [
  { id: 'kitnet', name: 'Kitnet', icon: '🏢', base: 55000, trend: 3, upkeep: 1.5 },
  { id: 'ap1', name: 'Apartamento de 1 quarto', icon: '🏢', base: 110000, trend: 3, upkeep: 1.5 },
  { id: 'ap2', name: 'Apartamento de 2 quartos', icon: '🏬', base: 180000, trend: 3.5, upkeep: 1.5 },
  { id: 'casa', name: 'Casa térrea', icon: '🏠', base: 230000, trend: 3.5, upkeep: 1.8 },
  { id: 'sobrado', name: 'Sobrado com quintal', icon: '🏡', base: 350000, trend: 4, upkeep: 1.8 },
  { id: 'chacara', name: 'Chácara no interior', icon: '🌳', base: 420000, trend: 3, upkeep: 2 },
  { id: 'praia', name: 'Casa de praia', icon: '🏖️', base: 600000, trend: 4.5, upkeep: 2.5 },
  { id: 'cobertura', name: 'Cobertura com vista', icon: '🌇', base: 950000, trend: 4, upkeep: 2 },
  { id: 'mansao', name: 'Mansão com piscina', icon: '🏰', base: 2500000, trend: 4, upkeep: 2.5 },
  { id: 'castelo', name: 'Castelo reformado', icon: '🏯', base: 6000000, trend: 5, upkeep: 3 }
];

MV.data.cars = [
  { id: 'moto', name: 'Moto 150 cilindradas', icon: '🏍️', base: 5000, trend: -12, upkeep: 6 },
  { id: 'popular', name: 'Carro popular usado', icon: '🚗', base: 9000, trend: -10, upkeep: 7 },
  { id: 'hatch', name: 'Hatch compacto 0 km', icon: '🚗', base: 18000, trend: -12, upkeep: 5 },
  { id: 'seda', name: 'Sedã médio', icon: '🚘', base: 28000, trend: -12, upkeep: 5 },
  { id: 'suv', name: 'SUV familiar', icon: '🚙', base: 42000, trend: -11, upkeep: 5 },
  { id: 'picape', name: 'Picape cabine dupla', icon: '🛻', base: 50000, trend: -9, upkeep: 5 },
  { id: 'eletrico', name: 'Carro elétrico silencioso', icon: '🔋', base: 55000, trend: -10, upkeep: 3 },
  { id: 'esportivo', name: 'Esportivo conversível', icon: '🏎️', base: 130000, trend: -8, upkeep: 6 },
  { id: 'luxo', name: 'Sedã de luxo blindado', icon: '🚐', base: 210000, trend: -10, upkeep: 6 },
  { id: 'classico', name: 'Clássico de colecionador', icon: '🚕', base: 75000, trend: 4, upkeep: 4 }
];

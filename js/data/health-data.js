/* =========================================================================
   Mil Vidas — data/health-data.js
   Doenças. Campos:
   dmg   = perda de saúde por ano       happy = perda de felicidade por ano
   int   = perda de inteligência/ano    cure  = chance de cura por tratamento
   auto  = chance de cura espontânea/ano deadly = risco extra de morte por ano
   min/max = faixa de idade             w = peso no sorteio
   cost  = custo base do tratamento particular
   ========================================================================= */
window.MV = window.MV || {};
MV.data = MV.data || {};

MV.data.diseases = [
  { id: 'gripe', name: 'Gripe forte', dmg: 4, happy: 2, cure: 0.95, auto: 0.7, deadly: 0, min: 0, max: 120, w: 6, cost: 100 },
  { id: 'catapora', name: 'Catapora', dmg: 3, happy: 4, cure: 0.95, auto: 0.9, deadly: 0, min: 1, max: 12, w: 4, cost: 80 },
  { id: 'piolho', name: 'Piolhos (uma colônia inteira)', dmg: 0, happy: 5, cure: 0.98, auto: 0.5, deadly: 0, min: 3, max: 12, w: 4, cost: 30 },
  { id: 'otite', name: 'Otite', dmg: 3, happy: 3, cure: 0.95, auto: 0.6, deadly: 0, min: 0, max: 10, w: 3, cost: 80 },
  { id: 'asma', name: 'Asma', dmg: 2, happy: 2, cure: 0.35, auto: 0.15, deadly: 0.002, min: 0, max: 40, w: 2, cost: 200 },
  { id: 'rinite', name: 'Rinite alérgica', dmg: 1, happy: 2, cure: 0.5, auto: 0.1, deadly: 0, min: 2, max: 90, w: 3, cost: 120 },
  { id: 'acne', name: 'Acne severa', dmg: 0, happy: 6, cure: 0.7, auto: 0.35, deadly: 0, min: 12, max: 22, w: 4, cost: 150, looks: 5 },
  { id: 'enxaqueca', name: 'Enxaqueca crônica', dmg: 1, happy: 5, cure: 0.5, auto: 0.15, deadly: 0, min: 12, max: 80, w: 3, cost: 200 },
  { id: 'gastrite', name: 'Gastrite', dmg: 2, happy: 3, cure: 0.75, auto: 0.2, deadly: 0, min: 15, max: 90, w: 3, cost: 150 },
  { id: 'dengue', name: 'Dengue', dmg: 8, happy: 4, cure: 0.9, auto: 0.85, deadly: 0.01, min: 0, max: 120, w: 2, cost: 150 },
  { id: 'pneumonia', name: 'Pneumonia', dmg: 8, happy: 4, cure: 0.85, auto: 0.3, deadly: 0.04, min: 0, max: 120, w: 2, cost: 400 },
  { id: 'apendicite', name: 'Apendicite', dmg: 10, happy: 4, cure: 0.97, auto: 0.6, deadly: 0.05, min: 5, max: 70, w: 1, cost: 1500 },
  { id: 'depressao', name: 'Depressão', dmg: 1, happy: 12, cure: 0.4, auto: 0.15, deadly: 0, min: 13, max: 120, w: 3, cost: 400 },
  { id: 'ansiedade', name: 'Transtorno de ansiedade', dmg: 1, happy: 8, cure: 0.45, auto: 0.15, deadly: 0, min: 12, max: 120, w: 3, cost: 350 },
  { id: 'insonia', name: 'Insônia', dmg: 2, happy: 6, cure: 0.6, auto: 0.25, deadly: 0, min: 15, max: 120, w: 3, cost: 150 },
  { id: 'hipertensao', name: 'Hipertensão', dmg: 2, happy: 1, cure: 0.3, auto: 0.08, deadly: 0.008, min: 30, max: 120, w: 4, cost: 250 },
  { id: 'diabetes', name: 'Diabetes tipo 2', dmg: 3, happy: 2, cure: 0.15, auto: 0.05, deadly: 0.01, min: 30, max: 120, w: 3, cost: 400 },
  { id: 'pedra_rim', name: 'Pedra no rim', dmg: 4, happy: 6, cure: 0.9, auto: 0.4, deadly: 0, min: 25, max: 90, w: 2, cost: 900 },
  { id: 'hernia', name: 'Hérnia de disco', dmg: 2, happy: 5, cure: 0.7, auto: 0.1, deadly: 0, min: 30, max: 90, w: 2, cost: 2500 },
  { id: 'gota', name: 'Gota', dmg: 2, happy: 4, cure: 0.5, auto: 0.15, deadly: 0, min: 35, max: 100, w: 2, cost: 300 },
  { id: 'cardiopatia', name: 'Doença cardíaca', dmg: 5, happy: 3, cure: 0.4, auto: 0.05, deadly: 0.06, min: 45, max: 120, w: 2, cost: 6000 },
  { id: 'cancer', name: 'Câncer', dmg: 10, happy: 8, cure: 0.35, auto: 0.01, deadly: 0.12, min: 25, max: 120, w: 1, cost: 12000 },
  { id: 'artrite', name: 'Artrite', dmg: 2, happy: 3, cure: 0.25, auto: 0.08, deadly: 0, min: 50, max: 120, w: 3, cost: 400 },
  { id: 'osteoporose', name: 'Osteoporose', dmg: 2, happy: 2, cure: 0.3, auto: 0.05, deadly: 0.005, min: 55, max: 120, w: 2, cost: 500 },
  { id: 'catarata', name: 'Catarata', dmg: 1, happy: 4, cure: 0.92, auto: 0, deadly: 0, min: 60, max: 120, w: 2, cost: 2000 },
  { id: 'alzheimer', name: 'Alzheimer', dmg: 3, happy: 4, cure: 0.05, auto: 0, deadly: 0.03, min: 65, max: 120, w: 1, cost: 3000, int: 6 }
];

/* =========================================================================
   Mil Vidas — data/education-data.js
   Cursos de faculdade e de pós-graduação.
   years = duração; min = inteligência mínima recomendada (afeta vestibular);
   cost = mensalidade anual em valor base (faculdade particular).
   ========================================================================= */
window.MV = window.MV || {};
MV.data = MV.data || {};

MV.data.courses = [
  { id: 'medicina', name: 'Medicina', years: 6, min: 75, cost: 22000 },
  { id: 'direito', name: 'Direito', years: 5, min: 55, cost: 9000 },
  { id: 'engenharia', name: 'Engenharia', years: 5, min: 65, cost: 10000 },
  { id: 'computacao', name: 'Ciência da Computação', years: 4, min: 60, cost: 9000 },
  { id: 'administracao', name: 'Administração', years: 4, min: 40, cost: 7000 },
  { id: 'economia', name: 'Economia', years: 4, min: 55, cost: 8000 },
  { id: 'contabilidade', name: 'Ciências Contábeis', years: 4, min: 40, cost: 6500 },
  { id: 'psicologia', name: 'Psicologia', years: 5, min: 50, cost: 8500 },
  { id: 'arquitetura', name: 'Arquitetura', years: 5, min: 55, cost: 9500 },
  { id: 'jornalismo', name: 'Jornalismo', years: 4, min: 40, cost: 7000 },
  { id: 'pedagogia', name: 'Pedagogia', years: 4, min: 30, cost: 5000 },
  { id: 'letras', name: 'Letras', years: 4, min: 35, cost: 5000 },
  { id: 'enfermagem', name: 'Enfermagem', years: 5, min: 45, cost: 7500 },
  { id: 'veterinaria', name: 'Medicina Veterinária', years: 5, min: 55, cost: 11000 },
  { id: 'odontologia', name: 'Odontologia', years: 5, min: 60, cost: 14000 },
  { id: 'design', name: 'Design', years: 4, min: 35, cost: 7000 },
  { id: 'edfisica', name: 'Educação Física', years: 4, min: 30, cost: 5500 },
  { id: 'artes', name: 'Artes Cênicas', years: 4, min: 25, cost: 6000 },
  { id: 'musica', name: 'Música', years: 4, min: 25, cost: 6000 },
  { id: 'biologia', name: 'Biologia', years: 4, min: 45, cost: 6500 },
  { id: 'gastronomia', name: 'Gastronomia', years: 2, min: 20, cost: 8000 }
];

MV.data.postgrads = [
  { id: 'mestrado', name: 'Mestrado', years: 2, min: 60, cost: 8000, req: 'faculdade' },
  { id: 'doutorado', name: 'Doutorado', years: 4, min: 70, cost: 6000, req: 'mestrado' },
  { id: 'mba', name: 'MBA Executivo', years: 2, min: 45, cost: 25000, req: 'faculdade' }
];

/* Nomes inventados para escolas (aparecem no feed). */
MV.data.schoolNames = [
  'Escola Raio de Sol', 'Colégio Pequeno Saber', 'Escola Estadual Monte Verde', 'Colégio Horizonte Azul',
  'Escola Municipal Vila Nova', 'Colégio Novo Amanhã', 'Escola Caminho das Letras', 'Colégio Pedra Fundamental',
  'Escola Sementinha', 'Colégio Integrado Aurora', 'Escola Recanto do Saber', 'Colégio Farol do Saber'
];
MV.data.uniNames = [
  'Universidade Federal do Vale', 'Universidade do Planalto Central', 'Instituto Superior Atlântico',
  'Faculdade Nova Fronteira', 'Universidade Estadual da Serra', 'Centro Universitário Boa Vista',
  'Universidade Metropolitana Rio Claro', 'Faculdade Integrada Pôr do Sol'
];

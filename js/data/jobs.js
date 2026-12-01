/* =========================================================================
   Mil Vidas — data/jobs.js
   Vagas de emprego, carreiras especiais e perguntas de entrevista.

   Formato de uma vaga:
   {
     id, title ('Masculino/Feminino' quando o título muda com o gênero),
     salary: salário anual em valor base (nível inicial),
     req: { minAge, maxAge, edu, stats:{atributo:mínimo}, noRecord },
        edu pode ser: null | 'medio' | 'faculdade' | 'curso:<id>' | 'pos' | 'doutorado'
     part: true para meio período (pode conciliar com escola),
     levels: títulos de cada nível de promoção,
     special: tipo de carreira especial (atleta, musico, ator, politico, medico, policial)
   }
   ========================================================================= */
window.MV = window.MV || {};
MV.data = MV.data || {};

MV.data.jobs = [
  // ---------- Meio período (adolescentes e estudantes) ----------
  { id: 'lanchonete', title: 'Atendente de lanchonete', salary: 7000, part: true, req: { minAge: 14 }, levels: ['Atendente de lanchonete', 'Atendente sênior', 'Líder de turno'] },
  { id: 'passeador', title: 'Passeador/Passeadora de cães', salary: 4000, part: true, req: { minAge: 13 }, levels: ['Passeador/Passeadora de cães', 'Adestrador/Adestradora júnior'] },
  { id: 'baba', title: 'Babá', salary: 5000, part: true, req: { minAge: 15, stats: { karma: 40 } }, levels: ['Babá', 'Babá de confiança'] },
  { id: 'entregador', title: 'Entregador/Entregadora de bicicleta', salary: 6000, part: true, req: { minAge: 16, stats: { saude: 40 } }, levels: ['Entregador/Entregadora de bicicleta', 'Entregador/Entregadora de moto'] },
  { id: 'caixa', title: 'Operador/Operadora de caixa', salary: 9000, part: true, req: { minAge: 16 }, levels: ['Operador/Operadora de caixa', 'Fiscal de caixa', 'Supervisor/Supervisora de loja'] },
  { id: 'monitor', title: 'Monitor/Monitora de colônia de férias', salary: 4500, part: true, req: { minAge: 16, stats: { felicidade: 40 } }, levels: ['Monitor/Monitora', 'Coordenador/Coordenadora de recreação'] },

  // ---------- Sem exigência de diploma ----------
  { id: 'limpeza', title: 'Auxiliar de limpeza', salary: 12000, req: { minAge: 18 }, levels: ['Auxiliar de limpeza', 'Encarregado/Encarregada de limpeza', 'Supervisor/Supervisora de limpeza'] },
  { id: 'garcom', title: 'Garçom/Garçonete', salary: 13000, req: { minAge: 18 }, levels: ['Garçom/Garçonete', 'Garçom/Garçonete chefe', 'Maître'] },
  { id: 'obras', title: 'Servente de obras', salary: 13000, req: { minAge: 18, stats: { saude: 50 } }, levels: ['Servente de obras', 'Pedreiro/Pedreira', 'Mestre de obras'] },
  { id: 'cozinheiro', title: 'Auxiliar de cozinha', salary: 14000, req: { minAge: 18 }, levels: ['Auxiliar de cozinha', 'Cozinheiro/Cozinheira', 'Chef de cozinha'] },
  { id: 'cabeleireiro', title: 'Cabeleireiro/Cabeleireira', salary: 15000, req: { minAge: 18, stats: { aparencia: 40 } }, levels: ['Cabeleireiro/Cabeleireira', 'Hair stylist', 'Dono/Dona de salão'] },
  { id: 'motorista', title: 'Motorista de entregas', salary: 17000, req: { minAge: 18 }, levels: ['Motorista de entregas', 'Motorista sênior', 'Coordenador/Coordenadora de frota'] },

  // ---------- Ensino médio ----------
  { id: 'telemarketing', title: 'Operador/Operadora de telemarketing', salary: 14000, req: { minAge: 18, edu: 'medio' }, levels: ['Operador/Operadora de telemarketing', 'Monitor/Monitora de qualidade', 'Supervisor/Supervisora de atendimento'] },
  { id: 'recepcionista', title: 'Recepcionista', salary: 15000, req: { minAge: 18, edu: 'medio', stats: { aparencia: 35 } }, levels: ['Recepcionista', 'Recepcionista executivo/executiva', 'Gerente de recepção'] },
  { id: 'vendedor', title: 'Vendedor/Vendedora', salary: 16000, req: { minAge: 18, edu: 'medio' }, levels: ['Vendedor/Vendedora', 'Vendedor/Vendedora sênior', 'Gerente de vendas', 'Diretor/Diretora comercial'] },
  { id: 'administrativo/administrativa', title: 'Auxiliar administrativo/administrativa', salary: 18000, req: { minAge: 18, edu: 'medio', stats: { inteligencia: 35 } }, levels: ['Auxiliar administrativo/administrativa', 'Assistente administrativo/administrativa', 'Analista administrativo/administrativa', 'Gerente administrativo/administrativa'] },
  { id: 'seguranca', title: 'Vigilante', salary: 19000, req: { minAge: 21, edu: 'medio', stats: { saude: 55 }, noRecord: true }, levels: ['Vigilante', 'Vigilante líder', 'Supervisor/Supervisora de segurança'] },
  { id: 'tecnico', title: 'Técnico/Técnica de informática', salary: 22000, req: { minAge: 18, edu: 'medio', stats: { inteligencia: 50 } }, levels: ['Técnico/Técnica de informática', 'Técnico/Técnica sênior', 'Coordenador/Coordenadora de TI'] },
  { id: 'bombeiro', title: 'Bombeiro/Bombeira', salary: 30000, req: { minAge: 18, maxAge: 35, edu: 'medio', stats: { saude: 70 }, noRecord: true }, levels: ['Soldado bombeiro', 'Cabo bombeiro', 'Sargento bombeiro', 'Tenente bombeiro', 'Comandante'] },
  { id: 'comissario', title: 'Comissário/Comissária de bordo', salary: 32000, req: { minAge: 18, edu: 'medio', stats: { aparencia: 55, saude: 50 } }, levels: ['Comissário/Comissária de bordo', 'Chefe de cabine'] },

  // ---------- Faculdade ----------
  { id: 'professor', title: 'Professor/Professora', salary: 30000, req: { minAge: 21, edu: 'faculdade' }, levels: ['Professor/Professora', 'Professor/Professora titular', 'Coordenador/Coordenadora pedagógico/pedagógica', 'Diretor/Diretora de escola'] },
  { id: 'jornalista', title: 'Jornalista', salary: 34000, req: { minAge: 21, edu: 'curso:jornalismo' }, levels: ['Repórter júnior', 'Repórter', 'Editor/Editora', 'Âncora de telejornal'] },
  { id: 'designer', title: 'Designer', salary: 36000, req: { minAge: 21, edu: 'curso:design' }, levels: ['Designer júnior', 'Designer pleno', 'Designer sênior', 'Diretor/Diretora de arte'] },
  { id: 'contador', title: 'Contador/Contadora', salary: 42000, req: { minAge: 21, edu: 'curso:contabilidade' }, levels: ['Contador/Contadora júnior', 'Contador/Contadora', 'Controller'] },
  { id: 'enfermeiro', title: 'Enfermeiro/Enfermeira', salary: 40000, req: { minAge: 22, edu: 'curso:enfermagem' }, levels: ['Enfermeiro/Enfermeira', 'Enfermeiro/Enfermeira chefe', 'Coordenador/Coordenadora de enfermagem'] },
  { id: 'psicologo', title: 'Psicólogo/Psicóloga', salary: 42000, req: { minAge: 22, edu: 'curso:psicologia' }, levels: ['Psicólogo/Psicóloga', 'Psicólogo/Psicóloga clínico/clínica', 'Psicanalista renomado/renomada'] },
  { id: 'administrador', title: 'Analista de negócios', salary: 48000, req: { minAge: 21, edu: 'curso:administracao' }, levels: ['Analista de negócios', 'Gerente de projetos', 'Diretor/Diretora de operações', 'CEO'] },
  { id: 'arquiteto', title: 'Arquiteto/Arquiteta', salary: 50000, req: { minAge: 22, edu: 'curso:arquitetura' }, levels: ['Arquiteto/Arquiteta júnior', 'Arquiteto/Arquiteta', 'Sócio/Sócia de escritório'] },
  { id: 'veterinario', title: 'Veterinário/Veterinária', salary: 50000, req: { minAge: 22, edu: 'curso:veterinaria' }, levels: ['Veterinário/Veterinária', 'Veterinário/Veterinária especialista', 'Dono/Dona de clínica'] },
  { id: 'economista', title: 'Analista financeiro/financeira', salary: 60000, req: { minAge: 21, edu: 'curso:economia', stats: { inteligencia: 55 } }, levels: ['Analista financeiro/financeira', 'Gestor/Gestora de investimentos', 'Diretor/Diretora de finanças', 'Banqueiro/Banqueira'] },
  { id: 'programador', title: 'Programador/Programadora', salary: 65000, req: { minAge: 21, edu: 'curso:computacao', stats: { inteligencia: 55 } }, levels: ['Programador/Programadora júnior', 'Programador/Programadora pleno', 'Programador/Programadora sênior', 'Arquiteto/Arquiteta de software', 'CTO'] },
  { id: 'engenheiro', title: 'Engenheiro/Engenheira', salary: 68000, req: { minAge: 22, edu: 'curso:engenharia', stats: { inteligencia: 55 } }, levels: ['Engenheiro/Engenheira júnior', 'Engenheiro/Engenheira pleno', 'Engenheiro/Engenheira sênior', 'Engenheiro/Engenheira chefe'] },
  { id: 'dentista', title: 'Dentista', salary: 70000, req: { minAge: 22, edu: 'curso:odontologia' }, levels: ['Dentista', 'Ortodontista', 'Dono/Dona de clínica odontológica'] },
  { id: 'advogado', title: 'Advogado/Advogada', salary: 60000, req: { minAge: 22, edu: 'curso:direito', stats: { inteligencia: 50 } }, levels: ['Advogado/Advogada júnior', 'Advogado/Advogada associado/associada', 'Sócio/Sócia do escritório', 'Juiz/Juíza', 'Desembargador/Desembargadora'] },
  { id: 'chef', title: 'Chef de restaurante', salary: 38000, req: { minAge: 20, edu: 'curso:gastronomia' }, levels: ['Sous-chef', 'Chef de restaurante', 'Chef estrelado/estrelada'] },
  { id: 'personal', title: 'Personal trainer', salary: 30000, req: { minAge: 21, edu: 'curso:edfisica', stats: { saude: 60 } }, levels: ['Personal trainer', 'Personal de celebridades', 'Dono/Dona de academia'] },

  // ---------- Pós-graduação ----------
  { id: 'cientista', title: 'Cientista', salary: 70000, req: { minAge: 24, edu: 'pos', stats: { inteligencia: 70 } }, levels: ['Pesquisador/Pesquisadora', 'Cientista sênior', 'Diretor/Diretora de laboratório', 'Cientista premiado/premiada'] },
  { id: 'universitario', title: 'Professor/Professora universitário/universitária', salary: 75000, req: { minAge: 26, edu: 'doutorado' }, levels: ['Professor/Professora adjunto/adjunta', 'Professor/Professora associado/associada', 'Professor/Professora titular', 'Reitor/Reitora'] },

  // ---------- Concurso público (só por evento; não aparece na lista) ----------
  { id: 'servidor', hidden: true, title: 'Servidor/Servidora público/pública', salary: 36000, req: { minAge: 18, edu: 'medio' }, levels: ['Analista júnior', 'Analista pleno', 'Analista sênior', 'Chefe de seção', 'Diretor/Diretora de departamento'] },

  // ---------- Carreiras especiais ----------
  { id: 'atleta', special: 'atleta', title: 'Atleta profissional', salary: 15000, req: { minAge: 16, maxAge: 28, stats: { saude: 70 } },
    levels: ['Atleta amador/amadora', 'Atleta profissional', 'Atleta da seleção', 'Estrela do esporte', 'Lenda do esporte'] },
  { id: 'musico', special: 'musico', title: 'Músico/Musicista', salary: 8000, req: { minAge: 14 },
    levels: ['Músico/Musicista de barzinho', 'Músico/Musicista independente', 'Artista revelação', 'Artista famoso/famosa', 'Ícone da música'] },
  { id: 'ator', special: 'ator', title: 'Ator/Atriz', salary: 9000, req: { minAge: 8, stats: { aparencia: 40 } },
    levels: ['Figurante', 'Ator/Atriz de comercial', 'Ator/Atriz de novela', 'Estrela de cinema', 'Lenda do cinema'] },
  { id: 'politico', special: 'politico', title: 'Político/Política', salary: 60000, req: { minAge: 21, edu: 'medio', noRecord: true },
    levels: ['Vereador/Vereadora', 'Prefeito/Prefeita', 'Deputado/Deputada', 'Governador/Governadora', 'Presidente da República'] },
  { id: 'medico', special: 'medico', title: 'Médico/Médica', salary: 90000, req: { minAge: 24, edu: 'curso:medicina', stats: { inteligencia: 65 } },
    levels: ['Médico/Médica residente', 'Médico/Médica', 'Especialista', 'Chefe de cirurgia', 'Diretor/Diretora do hospital'] },
  { id: 'policial', special: 'policial', title: 'Policial', salary: 32000, req: { minAge: 18, maxAge: 35, edu: 'medio', stats: { saude: 60 }, noRecord: true },
    levels: ['Soldado', 'Cabo', 'Sargento', 'Investigador/Investigadora', 'Delegado/Delegada', 'Chefe de polícia'] }
];

/* Profissões usadas apenas para descrever pais e outros personagens. */
MV.data.npcJobs = {
  low: ['Diarista', 'Pedreiro/Pedreira', 'Motorista', 'Vendedor/Vendedora ambulante', 'Operador/Operadora de caixa', 'Cozinheiro/Cozinheira', 'Porteiro/Porteira', 'Costureiro/Costureira', 'Feirante', 'Desempregado/Desempregada'],
  mid: ['Professor/Professora', 'Enfermeiro/Enfermeira', 'Bancário/Bancária', 'Comerciante', 'Técnico/Técnica em eletrônica', 'Policial', 'Funcionário/Funcionária público/pública', 'Mecânico/Mecânica', 'Corretor/Corretora de imóveis', 'Bombeiro/Bombeira'],
  high: ['Médico/Médica', 'Advogado/Advogada', 'Empresário/Empresária', 'Engenheiro/Engenheira', 'Juiz/Juíza', 'Dentista', 'Arquiteto/Arquiteta', 'Diretor/Diretora de banco', 'Piloto de avião', 'Programador/Programadora']
};

/*
  Perguntas de entrevista. Cada resposta tem pontos (0–3).
  stat (opcional): o atributo que ajuda nessa resposta.
*/
MV.data.interview = [
  { q: 'Por que você quer trabalhar aqui?', a: [
    { t: 'Admiro muito a empresa e quero crescer com ela.', p: 3 },
    { t: 'Sinceramente? Preciso pagar meus boletos.', p: 1 },
    { t: 'Minha mãe mandou eu vir.', p: 0 }] },
  { q: 'Qual é o seu maior defeito?', a: [
    { t: 'Às vezes me cobro demais, mas estou aprendendo a equilibrar.', p: 3 },
    { t: 'Sou perfeccionista. (Clássico!)', p: 2 },
    { t: 'Chego atrasado/atrasada, mas com estilo.', p: 0 }] },
  { q: 'Onde você se vê daqui a cinco anos?', a: [
    { t: 'Liderando projetos importantes aqui dentro.', p: 3 },
    { t: 'Sentado/sentada na sua cadeira.', p: 1, stat: 'aparencia' },
    { t: 'Numa praia, de preferência aposentado/aposentada.', p: 0 }] },
  { q: 'Conte sobre um desafio que você superou.', a: [
    { t: 'Organizei uma equipe e entregamos o projeto antes do prazo.', p: 3, stat: 'inteligencia' },
    { t: 'Consegui montar um guarda-roupa sem sobrar parafuso.', p: 1 },
    { t: 'Nunca tive desafios, a vida é fácil.', p: 0 }] },
  { q: 'Como você lida com pressão?', a: [
    { t: 'Faço uma lista de prioridades e vou resolvendo.', p: 3 },
    { t: 'Respiro fundo e conto até dez. Às vezes até cem.', p: 2 },
    { t: 'Choro no banheiro, mas volto renovado/renovada.', p: 1 }] },
  { q: 'Qual seria sua pretensão salarial?', a: [
    { t: 'Estou aberto/aberta à proposta de vocês, dentro do mercado.', p: 3 },
    { t: 'O dobro do que vocês pensaram.', p: 1 },
    { t: 'Aceito pagamento em pizza.', p: 0 }] },
  { q: 'Você trabalha bem em equipe?', a: [
    { t: 'Sim! Gosto de ouvir todo mundo antes de decidir.', p: 3 },
    { t: 'Trabalho melhor sozinho/sozinha, mas me adapto.', p: 2 },
    { t: 'Só se a equipe fizer o que eu mando.', p: 0 }] },
  { q: 'Se você fosse um animal, qual seria?', a: [
    { t: 'Uma coruja: observo, aprendo e ajo na hora certa.', p: 3, stat: 'inteligencia' },
    { t: 'Um golden retriever: todo mundo gosta de mim.', p: 2, stat: 'felicidade' },
    { t: 'Uma preguiça. Mas uma preguiça muito eficiente.', p: 1 }] },
  { q: 'O que você sabe sobre nossa empresa?', a: [
    { t: 'Pesquisei bastante: missão, valores e últimos resultados.', p: 3, stat: 'inteligencia' },
    { t: 'Que vocês têm um café ótimo na recepção.', p: 1 },
    { t: 'Espera, aqui não é o dentista?', p: 0 }] },
  { q: 'Por que deveríamos contratar você e não outra pessoa?', a: [
    { t: 'Porque junto dedicação, experiência e vontade de aprender.', p: 3 },
    { t: 'Porque sou mais bonito/bonita que os outros candidatos.', p: 1, stat: 'aparencia' },
    { t: 'Porque eu já estou aqui, ué.', p: 0 }] },
  { q: 'Como você reage a críticas?', a: [
    { t: 'Agradeço e uso para melhorar.', p: 3, stat: 'karma' },
    { t: 'Fico chateado/chateada no dia, mas depois aceito.', p: 2 },
    { t: 'Anoto o nome de quem criticou num caderninho.', p: 0 }] },
  { q: 'Você tem disponibilidade para horas extras?', a: [
    { t: 'Quando o projeto precisar, com certeza.', p: 3 },
    { t: 'Depende do dia e do cardápio do refeitório.', p: 1 },
    { t: 'Meu expediente termina às 17h59 em ponto.', p: 1 }] }
];

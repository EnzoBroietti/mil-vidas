/* =========================================================================
   Mil Vidas — data/misc.js
   Personalidades, pets, viagens, crimes, causas de morte e epitáfios.
   ========================================================================= */
window.MV = window.MV || {};
MV.data = MV.data || {};

/* Personalidades no formato 'Masculino/Feminino' (ou invariável). */
MV.data.personalities = [
  'Carinhoso/Carinhosa', 'Rigoroso/Rigorosa', 'Engraçado/Engraçada', 'Ranzinza', 'Generoso/Generosa',
  'Mão de vaca', 'Ansioso/Ansiosa', 'Tranquilo/Tranquila', 'Aventureiro/Aventureira', 'Dramático/Dramática',
  'Trabalhador/Trabalhadora', 'Preguiçoso/Preguiçosa', 'Otimista', 'Sarcástico/Sarcástica', 'Sonhador/Sonhadora',
  'Protetor/Protetora', 'Desligado/Desligada', 'Fofoqueiro/Fofoqueira', 'Competitivo/Competitiva', 'Paciente'
];

/* Espécies de pets: custo base, expectativa de vida e nomes. */
MV.data.pets = [
  { id: 'cachorro', name: 'cachorro', icon: '🐶', cost: 300, life: [10, 16] },
  { id: 'gato', name: 'gato', icon: '🐱', cost: 200, life: [12, 19] },
  { id: 'coelho', name: 'coelho', icon: '🐰', cost: 120, life: [7, 11] },
  { id: 'hamster', name: 'hamster', icon: '🐹', cost: 50, life: [2, 3] },
  { id: 'papagaio', name: 'papagaio', icon: '🦜', cost: 600, life: [30, 60] },
  { id: 'peixe', name: 'peixe-beta', icon: '🐟', cost: 30, life: [2, 5] },
  { id: 'jabuti', name: 'jabuti', icon: '🐢', cost: 400, life: [50, 90] },
  { id: 'porquinho', name: 'porquinho-da-índia', icon: '🐹', cost: 80, life: [5, 8] }
];
MV.data.petNames = ['Paçoca', 'Biscoito', 'Pipoca', 'Thor', 'Mel', 'Luna', 'Fubá', 'Pingo', 'Bolinha', 'Cacau', 'Nescau', 'Pandora', 'Sushi', 'Feijão', 'Tapioca', 'Zeca', 'Frida', 'Bento', 'Amora', 'Tico', 'Banguela', 'Princesa', 'Rabisco', 'Café'];

/* Destinos de viagem: custo base e felicidade ganha. */
MV.data.trips = [
  { id: 'praia', name: 'Fim de semana na praia', cost: 400, happy: [6, 10] },
  { id: 'serra', name: 'Pousada na serra', cost: 700, happy: [6, 12] },
  { id: 'nordeste', name: 'Litoral nordestino', cost: 1500, happy: [10, 16] },
  { id: 'patagonia', name: 'Trilhas na Patagônia', cost: 3000, happy: [12, 18] },
  { id: 'europa', name: 'Mochilão pela Europa', cost: 6000, happy: [15, 22] },
  { id: 'japao', name: 'Templos e neon no Japão', cost: 8000, happy: [15, 24] },
  { id: 'cruzeiro', name: 'Cruzeiro pelo Caribe', cost: 9000, happy: [15, 22] },
  { id: 'safari', name: 'Safári na África', cost: 12000, happy: [18, 25] },
  { id: 'espaco', name: 'Voo suborbital turístico', cost: 400000, happy: [30, 40] }
];

/*
  Crimes (tom leve, sem violência gráfica).
  catch = chance base de ser pego; loot = ganho base [mín, máx];
  pena = anos de prisão [mín, máx] se condenado (0 = só multa); fine = multa base.
*/
MV.data.crimes = [
  { id: 'doces', name: 'Surrupiar doces do mercadinho', icon: '🍬', min: 8, catch: 0.25, loot: [2, 15], pena: [0, 0], fine: 50, karma: -2 },
  { id: 'catraca', name: 'Pular a catraca do metrô', icon: '🚇', min: 12, catch: 0.3, loot: [0, 0], pena: [0, 0], fine: 150, karma: -1 },
  { id: 'pichar', name: 'Pichar o muro da escola', icon: '🎨', min: 12, catch: 0.35, loot: [0, 0], pena: [0, 0], fine: 300, karma: -3 },
  { id: 'furto', name: 'Furtar uma loja de departamento', icon: '🛍️', min: 14, catch: 0.35, loot: [80, 900], pena: [0, 1], fine: 800, karma: -5 },
  { id: 'carteira', name: 'Bater carteira no centro', icon: '👛', min: 14, catch: 0.4, loot: [20, 600], pena: [0, 1], fine: 600, karma: -6 },
  { id: 'pirataria', name: 'Vender filmes piratas na feira', icon: '📀', min: 16, catch: 0.25, loot: [200, 2500], pena: [0, 1], fine: 1500, karma: -3 },
  { id: 'golpe', name: 'Aplicar o golpe do bilhete premiado', icon: '🎟️', min: 18, catch: 0.35, loot: [500, 7000], pena: [1, 3], fine: 3000, karma: -10 },
  { id: 'carro', name: 'Levar um carro estacionado "emprestado"', icon: '🚗', min: 18, catch: 0.45, loot: [2500, 14000], pena: [2, 5], fine: 5000, karma: -10 },
  { id: 'sonegar', name: 'Sonegar impostos', icon: '🧾', min: 18, needsJob: true, catch: 0.3, loot: [3000, 20000], pena: [1, 4], fine: 10000, karma: -6 },
  { id: 'joalheria', name: 'Assaltar uma joalheria com um plano de filme', icon: '💎', min: 18, catch: 0.55, loot: [20000, 150000], pena: [4, 10], fine: 0, karma: -15 },
  { id: 'banco', name: 'Assaltar um banco com túnel cavado à colher', icon: '🏦', min: 21, catch: 0.65, loot: [100000, 1200000], pena: [8, 20], fine: 0, karma: -20 }
];

/* Causas de morte (naturais e acidentes leves). */
MV.data.deathCauses = {
  old: ['causas naturais', 'velhice, dormindo tranquilamente', 'parada cardíaca durante a novela', 'causas naturais, depois de um último cafezinho', 'insuficiência cardíaca'],
  accident: ['acidente de trânsito', 'queda da escada', 'atingido por um raio (que azar!)', 'acidente doméstico bizarro com uma escada e uma lâmpada', 'engasgo com um caroço de azeitona', 'acidente de bicicleta'],
  baby: ['complicações de saúde', 'uma infecção grave'],
  health: ['complicações de saúde', 'falência múltipla de órgãos', 'organismo debilitado']
};

/*
  Epitáfios: o primeiro grupo cuja condição bater é usado (sorteio dentro dele).
  As condições são avaliadas em systems/death.js.
*/
MV.data.epitaphs = {
  centenario: ['Viveu um século e ainda achou pouco.', 'Cem anos de histórias — e todas contadas duas vezes.'],
  rico: ['Juntou uma fortuna, mas não levou nem um centavo.', 'O cofre ficou; a saudade foi junto.', 'Rico de dinheiro e, dizem, de manias.'],
  endividado: ['Deixou dívidas e boas histórias.', 'Partiu devendo, mas sempre pagava o cafezinho.'],
  santo: ['Fez do mundo um lugar um pouco melhor.', 'Bondade em pessoa. Até o cachorro do vizinho chorou.'],
  vilao: ['Ninguém sabe se está no céu, mas sabemos onde não está.', 'Aprontou muito. Que descanse — e não apronte mais.'],
  familia: ['Deixou uma família inteira de saudades.', 'A casa ficou mais silenciosa, mas o amor continua alto.'],
  inteligente: ['Sabia de tudo, menos a hora de ir.', 'Mente brilhante, agora brilhando em outro lugar.'],
  bonito: ['Belo até o último suspiro.', 'Foi embora com estilo, como sempre.'],
  romantico: ['Amou muito — e várias vezes.', 'Colecionou alianças e corações partidos.'],
  presidiario: ['Cumpriu todas as penas. Menos esta, que é eterna.', 'Fugiu de muita coisa, menos do destino.'],
  jovem: ['Foi cedo demais, mas viveu com intensidade.', 'Uma vida curta, uma lembrança enorme.'],
  famoso: ['Os holofotes se apagaram, mas a estrela continua.', 'Saiu de cena aplaudido de pé.'],
  padrao: ['Fez o melhor que pôde, e isso já é muito.', 'Aqui descansa alguém que viveu do seu jeito.', 'Riu, chorou, errou, acertou. Viveu.', 'Partiu sem pressa, como quem sai de uma boa festa.']
};

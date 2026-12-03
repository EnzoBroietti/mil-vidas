/* =========================================================================
   BitDuda — data/achievements.js
   Conquistas. check(s) recebe o estado da vida atual e devolve true/false.
   Conquistas ficam salvas globalmente (valem para todas as vidas).
   ========================================================================= */
window.MV = window.MV || {};
MV.data = MV.data || {};

(function () {
  const c = (s, k) => (s.counters && s.counters[k]) || 0;
  const alive = (s, rel) => s.people.filter(p => p.alive && p.rel === rel).length;
  const hasDeg = (s, d) => s.edu.degrees.some(x => x === d || x.indexOf(d + ':') === 0);
  const special = s => s.job && (MV.data.jobs.find(j => j.id === s.job.id) || {}).special;

  MV.data.achievements = [
    { id: 'primeiro_passo', icon: '👣', name: 'Primeiros passos', desc: 'Complete 1 ano de vida.', check: s => s.char.age >= 1 },
    { id: 'adulto', icon: '🎂', name: 'Maior de idade', desc: 'Chegue aos 18 anos.', check: s => s.char.age >= 18 },
    { id: 'idoso', icon: '🧓', name: 'Melhor idade', desc: 'Chegue aos 65 anos.', check: s => s.char.age >= 65 },
    { id: 'noventa', icon: '🎉', name: 'Noventão', desc: 'Chegue aos 90 anos.', check: s => s.char.age >= 90 },
    { id: 'centenario', icon: '💯', name: 'Viveu até 100', desc: 'Chegue aos 100 anos.', check: s => s.char.age >= 100 },
    { id: 'diploma', icon: '🎓', name: 'Diplomado', desc: 'Conclua uma faculdade.', check: s => hasDeg(s, 'faculdade') },
    { id: 'doutor', icon: '📜', name: 'Doutor de verdade', desc: 'Conclua um doutorado.', check: s => hasDeg(s, 'doutorado') },
    { id: 'primeiro_emprego', icon: '💼', name: 'Carteira assinada', desc: 'Consiga seu primeiro emprego.', check: s => c(s, 'empregos') >= 1 },
    { id: 'chefao', icon: '👔', name: 'Chefão', desc: 'Chegue ao nível máximo de uma carreira.', check: s => !!s.job && s.job.level >= (MV.data.jobs.find(j => j.id === s.job.id).levels.length - 1) && MV.data.jobs.find(j => j.id === s.job.id).levels.length > 2 },
    { id: 'presidente', icon: '🏛️', name: 'Excelentíssimo', desc: 'Seja eleito presidente.', check: s => special(s) === 'politico' && s.job.level >= 4 },
    { id: 'jaleco', icon: '🩺', name: 'Jaleco branco', desc: 'Trabalhe como médico.', check: s => special(s) === 'medico' },
    { id: 'estrela', icon: '⭐', name: 'Celebridade', desc: 'Alcance 80 de fama.', check: s => s.fame >= 80 },
    { id: 'aposentado', icon: '🏖️', name: 'Pijama oficial', desc: 'Aposente-se.', check: s => s.retired },
    { id: 'mil', icon: '💰', name: 'Primeiro cofrinho', desc: 'Tenha 10 mil na moeda local.', check: s => s.money >= 10000 },
    { id: 'milionario', icon: '🤑', name: 'Milionário', desc: 'Tenha 1 milhão na moeda local.', check: s => s.money >= 1000000 },
    { id: 'bilionario', icon: '🏦', name: 'Bilionário', desc: 'Tenha 1 bilhão na moeda local.', check: s => s.money >= 1000000000 },
    { id: 'falido', icon: '📉', name: 'No vermelho', desc: 'Fique com saldo negativo.', check: s => s.money < 0 },
    { id: 'casou', icon: '💍', name: 'Sim, aceito!', desc: 'Case-se.', check: s => c(s, 'casamentos') >= 1 },
    { id: 'casou5', icon: '💒', name: 'Casou 5 vezes', desc: 'Case-se 5 vezes na mesma vida.', check: s => c(s, 'casamentos') >= 5 },
    { id: 'divorcio', icon: '📝', name: 'Cada um pro seu lado', desc: 'Divorcie-se.', check: s => c(s, 'divorcios') >= 1 },
    { id: 'pais', icon: '👶', name: 'Família crescendo', desc: 'Tenha um filho.', check: s => c(s, 'filhos') >= 1 },
    { id: 'familia_grande', icon: '👨‍👩‍👧‍👦', name: 'Time de futebol de salão', desc: 'Tenha 5 filhos.', check: s => c(s, 'filhos') >= 5 },
    { id: 'adocao', icon: '🤲', name: 'Coração enorme', desc: 'Adote uma criança.', check: s => c(s, 'adocoes') >= 1 },
    { id: 'pets3', icon: '🐾', name: 'Zoológico particular', desc: 'Tenha 3 pets ao mesmo tempo.', check: s => alive(s, 'pet') >= 3 },
    { id: 'amigos5', icon: '🤝', name: 'Popular', desc: 'Tenha 5 amigos ao mesmo tempo.', check: s => alive(s, 'amigo') >= 5 },
    { id: 'casa_propria', icon: '🏠', name: 'Casa própria', desc: 'Compre um imóvel.', check: s => s.assets.some(a => a.type === 'casa') },
    { id: 'colecionador', icon: '🗝️', name: 'Colecionador', desc: 'Tenha 5 bens ao mesmo tempo.', check: s => s.assets.length >= 5 },
    { id: 'viajante', icon: '✈️', name: 'Passaporte carimbado', desc: 'Faça 10 viagens.', check: s => c(s, 'viagens') >= 10 },
    { id: 'maromba', icon: '💪', name: 'Rato de academia', desc: 'Vá à academia 20 vezes.', check: s => c(s, 'academia') >= 20 },
    { id: 'leitor', icon: '📚', name: 'Devorador de livros', desc: 'Vá à biblioteca 20 vezes.', check: s => c(s, 'biblioteca') >= 20 },
    { id: 'plastica', icon: '💉', name: 'Bisturi amigo', desc: 'Faça 3 cirurgias estéticas.', check: s => c(s, 'cirurgias') >= 3 },
    { id: 'sortudo', icon: '🍀', name: 'Bilhete premiado', desc: 'Ganhe o prêmio principal da loteria.', check: s => !!s.flags.loteria },
    { id: 'cassino', icon: '🎰', name: 'A casa perdeu', desc: 'Ganhe uma bolada no cassino.', check: s => !!s.flags.cassinoGrande },
    { id: 'preso', icon: '⛓️', name: 'Hóspede do Estado', desc: 'Vá para a prisão.', check: s => c(s, 'prisoes') >= 1 },
    { id: 'fuga', icon: '🏃', name: 'Fuga cinematográfica', desc: 'Fuja da prisão.', check: s => c(s, 'fugas') >= 1 },
    { id: 'santo', icon: '😇', name: 'Coração de ouro', desc: 'Chegue a 95 de karma.', check: s => s.stats.karma >= 95 },
    { id: 'vilao', icon: '😈', name: 'Vilão de novela', desc: 'Caia para 5 de karma.', check: s => s.stats.karma <= 5 },
    { id: 'sobrevivente', icon: '🎗️', name: 'Sobrevivente', desc: 'Vença um câncer.', check: s => !!s.flags.venceuCancer },
    { id: 'genio', icon: '🧠', name: 'Gênio', desc: 'Chegue a 100 de inteligência.', check: s => s.stats.inteligencia >= 100 },
    { id: 'modelo', icon: '💅', name: 'Capa de revista', desc: 'Chegue a 100 de aparência.', check: s => s.stats.aparencia >= 100 },
    { id: 'zen', icon: '🧘', name: 'Paz interior', desc: 'Chegue a 100 de felicidade.', check: s => s.stats.felicidade >= 100 },
    { id: 'geracao3', icon: '🌳', name: 'Dinastia', desc: 'Jogue a 3ª geração de uma família.', check: s => s.generation >= 3 },
    { id: 'geracao5', icon: '👑', name: 'Linhagem lendária', desc: 'Jogue a 5ª geração de uma família.', check: s => s.generation >= 5 },
    { id: 'tiete', icon: '🤳', name: 'Tietagem', desc: 'Conheça uma pessoa famosa.', check: s => c(s, 'famosos') >= 1 },
    { id: 'agenda_vip', icon: '📇', name: 'Agenda VIP', desc: 'Conheça 10 pessoas famosas na mesma vida.', check: s => c(s, 'famosos') >= 10 },
    { id: 'romance_capa', icon: '💫', name: 'Romance de capa de revista', desc: 'Namore (ou tenha um caso com) uma pessoa famosa.', check: s => c(s, 'namoroFamoso') >= 1 },
    { id: 'internacional', icon: '🌎', name: 'Carreira internacional', desc: 'Faça sucesso fora do Brasil como ator, músico ou atleta.', check: s => !!s.flags.internacional },
    { id: 'traidor', icon: '🐍', name: 'Coração dividido', desc: 'Tenha um caso estando comprometido.', check: s => c(s, 'traicoes') >= 1 },
    { id: 'crime_perfeito', icon: '🕵️', name: 'Crime perfeito?', desc: 'Cometa um assassinato e escape da polícia.', check: s => c(s, 'assassinatosImpunes') >= 1 }
  ];
})();

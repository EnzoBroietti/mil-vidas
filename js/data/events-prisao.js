/* =========================================================================
   Mil Vidas — data/events-prisao.js  (só acontecem dentro da prisão)
   Use prisao: true. Formato documentado em events-bebe.js.
   Especiais usados: reduzirPena, aumentarPena, fuga, supletivo.
   ========================================================================= */
window.MV = window.MV || {};
MV.data = MV.data || {};
MV.data.events = MV.data.events || [];

MV.data.events.push(
  { id: 'pr_ronco', prisao: true,
    text: ['Meu colega de cela ronca como um trator.'],
    choices: [
      { t: 'Reclamar', out: [
        { w: 1, text: 'Reclamei do ronco e meu colega prometeu dormir de lado. Funcionou!', fx: { felicidade: 3 } },
        { w: 1, text: 'Reclamei do ronco e ganhei um inimigo de cela.', fx: { felicidade: -3, saude: -2 } }] },
      { t: 'Trocar biscoitos por tampões', out: [{ text: 'Troquei meus biscoitos por tampões de ouvido. Melhor negócio da vida.', fx: { felicidade: 2, saude: 1 } }] },
      { t: 'Aprender a meditar', out: [{ text: 'Aprendi a meditar com o ronco de fundo. Atingi a paz interior.', fx: { felicidade: 4, karma: 1 } }] }
    ] },

  { id: 'pr_cozinha', prisao: true,
    text: ['Abriu uma vaga para trabalhar na cozinha da prisão.'],
    choices: [
      { t: 'Aceitar', out: [{ text: 'Comecei a trabalhar na cozinha da prisão. Cada dia trabalhado reduz minha pena.', fx: { especial: 'reduzirPena', felicidade: 2 } }] },
      { t: 'Recusar', out: [{ text: 'Recusei o trabalho na cozinha.', fx: {} }] }
    ] },

  { id: 'pr_biblioteca', prisao: true,
    text: ['A biblioteca da prisão recebeu uma doação de livros.'],
    choices: [
      { t: 'Ler tudo', out: [{ text: 'Li todos os livros novos da biblioteca da prisão.', fx: { inteligencia: 5, felicidade: 2 } }] },
      { t: 'Ignorar', out: [{ text: 'Ignorei os livros. Prefiro contar azulejos.', fx: {} }] }
    ] },

  { id: 'pr_fila', prisao: true,
    text: ['Um detento quer meu lugar na fila do banho de sol.'],
    choices: [
      { t: 'Ceder', out: [{ text: 'Cedi meu lugar na fila. Escolho minhas batalhas.', fx: { felicidade: -2 } }] },
      { t: 'Encarar', out: [
        { w: 1, b: { saude: 1 }, text: 'Encarei o detento e ele recuou. Ganhei respeito no pátio.', fx: { felicidade: 3 } },
        { w: 1, text: 'Encarei o detento e levei a pior. Fui para a enfermaria.', fx: { saude: -6, especial: 'aumentarPena' } }] },
      { t: 'Puxar conversa', out: [{ text: 'Puxei conversa e acabei fazendo amizade com {novo.n}.', fx: { novoAmigo: true, felicidade: 2 } }] }
    ] },

  { id: 'pr_tunel', prisao: true, w: 0.6,
    text: ['Um detento me chamou para cavar um túnel com colheres.'],
    choices: [
      { t: 'Participar', out: [
        { w: 1, text: 'O túnel deu certo! Fugi da prisão no meio da noite.', fx: { especial: 'fuga' } },
        { w: 6, text: 'O túnel desabou no primeiro metro. Os guardas não acharam graça.', fx: { especial: 'aumentarPena', felicidade: -4 } }] },
      { t: 'Contar aos guardas', out: [{ text: 'Contei do túnel aos guardas. Ganhei redução de pena e inimigos.', fx: { especial: 'reduzirPena', karma: -3, felicidade: -2 } }] },
      { t: 'Ficar de fora', out: [{ text: 'Fiquei de fora do plano do túnel.', fx: {} }] }
    ] },

  { id: 'pr_visita', prisao: true,
    text: ['{^mae} veio me visitar.'],
    choices: [
      { t: 'Pedir desculpas', out: [{ text: 'Pedi desculpas para {mae.n}. Choramos juntos.', fx: { rel: { who: 'mae', d: 10 }, karma: 2, felicidade: 4 } }] },
      { t: 'Pedir um bolo com uma lima dentro', out: [{ text: 'Pedi para {mae.n} trazer um bolo com uma lima dentro. Ela trouxe só o bolo. Estava ótimo.', fx: { felicidade: 4, rel: { who: 'mae', d: 2 } } }] }
    ] },

  { id: 'pr_supletivo', prisao: true, once: true, cond: { semMedio: true },
    text: ['A prisão está oferecendo aulas para concluir o ensino médio.'],
    choices: [
      { t: 'Estudar', out: [{ text: 'Concluí o ensino médio na prisão! Diploma na mão.', fx: { especial: 'supletivo', inteligencia: 4, felicidade: 5 } }] },
      { t: 'Não', out: [{ text: 'Não quis estudar na prisão.', fx: {} }] }
    ] },

  { id: 'pr_talentos', prisao: true,
    text: ['Vai ter um show de talentos na prisão!'],
    choices: [
      { t: 'Cantar', out: [
        { w: 1, b: { aparencia: 0.5 }, text: 'Cantei no show de talentos e o pátio inteiro aplaudiu.', fx: { felicidade: 6, fama: 1 } },
        { w: 1, text: 'Cantei no show de talentos. Os guardas pediram para eu parar.', fx: { felicidade: -2 } }] },
      { t: 'Fazer stand-up', out: [{ text: 'Fiz stand-up sobre a comida da prisão. Sucesso absoluto.', fx: { felicidade: 5 } }] },
      { t: 'Só assistir', out: [{ text: 'Só assisti ao show de talentos.', fx: { felicidade: 1 } }] }
    ] },

  { id: 'pr_comida', prisao: true,
    text: ['A comida de hoje está irreconhecível.'],
    choices: [
      { t: 'Comer', out: [{ text: 'Comi a comida misteriosa. Meu estômago reclamou.', fx: { saude: -2 } }] },
      { t: 'Trocar por miojo', out: [{ text: 'Troquei meu almoço por um miojo contrabandeado. Luxo.', fx: { felicidade: 2 } }] }
    ] },

  { id: 'pr_comportamento', prisao: true,
    text: ['O diretor da prisão está avaliando o comportamento dos detentos.'],
    choices: [
      { t: 'Ser exemplar', out: [{ text: 'Fui um detento exemplar e ganhei redução de pena.', fx: { especial: 'reduzirPena', karma: 2 } }] },
      { t: 'Ignorar', out: [{ text: 'Ignorei a avaliação do diretor.', fx: {} }] }
    ] },

  { id: 'pr_tumulto', prisao: true, w: 0.4,
    text: ['Começou um tumulto no pátio.'],
    choices: [
      { t: 'Me esconder na cela', out: [{ text: 'Me escondi na cela até o tumulto acabar.', fx: { felicidade: -1 } }] },
      { t: 'Ajudar os guardas', out: [{ text: 'Ajudei os guardas a acalmar a situação. Ganhei redução de pena.', fx: { especial: 'reduzirPena', karma: 3 } }] },
      { t: 'Participar', out: [{ text: 'Entrei no tumulto. Ganhei mais tempo de pena.', fx: { especial: 'aumentarPena', saude: -4 } }] }
    ] },

  { id: 'pr_carta', prisao: true,
    text: ['Chegou uma carta: {parceiro} me escreveu.'],
    choices: [
      { t: 'Ler', out: [
        { w: 1, text: '{parceiro.n} escreveu que vai me esperar. Li a carta cem vezes.', fx: { rel: { who: 'parceiro', d: 8 }, felicidade: 6 } },
        { w: 1, text: '{parceiro.n} terminou comigo por carta. Que tristeza.', fx: { terminar: 'parceiro', felicidade: -10 } }] },
      { t: 'Não ler', out: [{ text: 'Guardei a carta sem abrir. Não estou pront{o}.', fx: { felicidade: -1 } }] }
    ] },

  { id: 'pr_patio', prisao: true,
    text: ['Os detentos montaram uma academia improvisada no pátio.'],
    choices: [
      { t: 'Malhar', out: [{ text: 'Malhei com garrafões de água. Estou trincad{o}.', fx: { saude: 5, aparencia: 2 } }] },
      { t: 'Jogar dominó', out: [{ text: 'Virei campeão de dominó da ala B.', fx: { felicidade: 3, inteligencia: 1 } }] }
    ] }
);

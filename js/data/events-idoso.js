/* =========================================================================
   Mil Vidas — data/events-idoso.js  (60 anos ou mais)
   Formato documentado em events-bebe.js.
   ========================================================================= */
window.MV = window.MV || {};
MV.data = MV.data || {};
MV.data.events = MV.data.events || [];

MV.data.events.push(
  { id: 'id_netos', min: 58, max: 120, cond: { filhoAdulto: true },
    text: ['{^filho} veio me visitar com as crianças.', '{^filho} deixou os netos comigo no fim de semana.'],
    choices: [
      { t: 'Contar histórias', out: [{ text: 'Contei histórias da minha juventude para os netos. Exagerei só um pouquinho.', fx: { felicidade: 6, rel: { who: 'filho', d: 6 } } }] },
      { t: 'Dar doces escondido', out: [{ text: 'Enchi os netos de doce escondido. Sou a pessoa favorita deles.', fx: { felicidade: 5, rel: { who: 'filho', d: -2 } } }] },
      { t: 'Pedir silêncio', out: [{ text: 'Pedi silêncio para ver a novela. Os netos foram embora cedo.', fx: { rel: { who: 'filho', d: -4 } } }] }
    ] },

  { id: 'id_celular', min: 60, max: 120,
    text: ['Não consigo de jeito nenhum usar o celular novo.'],
    choices: [
      { t: 'Pedir ajuda a um jovem', out: [{ text: 'Um jovem me ensinou a mandar figurinhas. Agora mando 50 por dia.', fx: { felicidade: 3 } }] },
      { t: 'Aprender sozinh{o}', out: [
        { w: 1, b: { inteligencia: 1 }, text: 'Aprendi a usar o celular sozinh{o}. Até faço videochamada!', fx: { inteligencia: 3, felicidade: 3 } },
        { w: 1, text: 'Tentei aprender sozinh{o} e liguei sem querer para a polícia.', fx: { felicidade: -1 } }] },
      { t: 'Jogar pela janela', out: [{ text: 'Joguei o celular pela janela. Voltei ao telefone fixo.', fx: { felicidade: 3, dinheiro: -300 } }] }
    ] },

  { id: 'id_bingo', min: 60, max: 120,
    text: ['Noite de bingo no clube da terceira idade!'],
    choices: [
      { t: 'Jogar', out: [
        { w: 1, text: 'BINGO! Ganhei {valor} e um liquidificador.', fx: { dinheiro: [100, 1000], felicidade: 6 } },
        { w: 3, text: 'Não ganhei nada no bingo, mas ri muito.', fx: { felicidade: 2 } }] },
      { t: 'Ficar em casa', out: [{ text: 'Fiquei em casa fazendo crochê.', fx: { felicidade: 1 } }] }
    ] },

  { id: 'id_hidro', min: 60, max: 100,
    text: ['Abriram aulas de hidroginástica no clube.'],
    choices: [
      { t: 'Participar', out: [{ text: 'Comecei hidroginástica e fiz amizade com {novo.n}.', fx: { saude: 5, felicidade: 4, novoAmigo: true } }] },
      { t: 'Ficar na novela', out: [{ text: 'Preferi a novela. Aquele vilão não me engana.', fx: { felicidade: 1 } }] }
    ] },

  { id: 'id_queda', min: 65, max: 120, w: 0.5,
    text: ['Escorreguei no banheiro e quebrei o fêmur.', 'Tropecei no tapete da sala e fraturei o punho.'],
    fx: { saude: -14, felicidade: -5 } },

  { id: 'id_oculos', min: 62, max: 120,
    text: ['Passei uma hora procurando os óculos. Estavam na minha cabeça.'],
    choices: [
      { t: 'Rir de mim mesm{o}', out: [{ text: 'Ri de mim mesm{o}. A idade tem seu charme.', fx: { felicidade: 3 } }] },
      { t: 'Fazer palavras cruzadas', out: [{ text: 'Comecei a fazer palavras cruzadas todo dia para exercitar a memória.', fx: { inteligencia: 3 } }] }
    ] },

  { id: 'id_excursao', min: 60, max: 90,
    text: ['O grupo da terceira idade vai fazer uma excursão!'],
    choices: [
      { t: 'Ir', req: { dinheiro: 500 }, out: [{ text: 'Fui na excursão, cantei no ônibus e fiz amizade com {novo.n}.', fx: { dinheiro: -500, felicidade: 8, novoAmigo: true } }] },
      { t: 'Ficar', out: [{ text: 'Fiquei em casa. Excursão é muito agito.', fx: {} }] }
    ] },

  { id: 'id_golpe', min: 60, max: 120,
    text: ['Ligaram dizendo que um parente foi preso e precisa de dinheiro urgente.'],
    choices: [
      { t: 'Transferir o dinheiro', out: [
        { w: 2, b: { inteligencia: -1 }, text: 'Caí no golpe do telefone e perdi {valor}.', fx: { dinheiro: -3000, felicidade: -8 } },
        { w: 1, text: 'Ia transferir, mas o banco bloqueou por suspeita de golpe. Ufa!', fx: { felicidade: 2 } }] },
      { t: 'Desligar e ligar para a família', out: [{ text: 'Desliguei e liguei para a família. Era golpe! Não caí.', fx: { inteligencia: 1, felicidade: 2 } }] }
    ] },

  { id: 'id_testamento', min: 65, max: 120, once: true,
    text: ['Está na hora de pensar no testamento.'],
    choices: [
      { t: 'Fazer testamento', req: { dinheiro: 500 }, out: [{ text: 'Fiz meu testamento. Deixei até o papagaio para alguém.', fx: { dinheiro: -500, felicidade: 2, flag: 'testamento' } }] },
      { t: 'Gastar tudo antes', out: [{ text: 'Decidi que vou gastar tudo em vida. Comecei com um cruzeiro.', fx: { dinheiroPct: -10, felicidade: 6 } }] }
    ] },

  { id: 'id_baile', min: 60, max: 100, cond: { solteiro: true },
    text: ['No baile da terceira idade, {crush} me tirou para dançar.'],
    choices: [
      { t: 'Dançar', out: [
        { w: 1, b: { aparencia: 0.5 }, text: 'Dancei com {crush} a noite toda. Estamos namorando!', fx: { novoParceiro: true, felicidade: 10 } },
        { w: 1, text: 'Dancei com {crush} e pisei no pé umas dez vezes. Foi divertido.', fx: { felicidade: 4 } }] },
      { t: 'Recusar', out: [{ text: 'Recusei a dança. Meu joelho agradece.', fx: {} }] }
    ] },

  { id: 'id_horta', min: 60, max: 110,
    text: ['Resolvi começar uma horta no quintal.'],
    choices: [
      { t: 'Plantar tomates', out: [{ text: 'Plantei tomates. Os passarinhos comeram metade, mas foi ótimo.', fx: { saude: 3, felicidade: 3 } }] },
      { t: 'Plantar flores', out: [{ text: 'Meu jardim de flores virou atração da rua.', fx: { felicidade: 5 } }] }
    ] },

  { id: 'id_reencontro', min: 60, max: 95,
    text: ['Vai ter um reencontro da minha turma da escola, 50 anos depois!'],
    choices: [
      { t: 'Ir', out: [{ text: 'Fui ao reencontro da turma. Reconheci metade e reencontrei {novo.n}.', fx: { felicidade: 6, novoAmigo: true } }] },
      { t: 'Ficar em casa', out: [{ text: 'Fiquei em casa. Prefiro lembrar de todo mundo jovem.', fx: {} }] }
    ] },

  { id: 'id_tedio', min: 60, max: 110, cond: { aposentado: true },
    text: ['A aposentadoria está meio entediante.'],
    choices: [
      { t: 'Fazer voluntariado', out: [{ text: 'Comecei a fazer voluntariado numa creche. Os dias ganharam cor.', fx: { karma: 5, felicidade: 5 } }] },
      { t: 'Voltar a estudar', out: [{ text: 'Me matriculei num curso livre de história da arte.', fx: { inteligencia: 4, felicidade: 2 } }] },
      { t: 'Assistir TV', out: [{ text: 'Assisti TV o dia todo. Sei a programação de cor.', fx: { felicidade: -2 } }] }
    ] },

  { id: 'id_exames', min: 60, max: 120,
    text: ['Meu médico pediu uma bateria de exames.'],
    choices: [
      { t: 'Fazer todos', out: [
        { w: 2, text: 'Fiz todos os exames. Estou inteir{o} para a minha idade!', fx: { saude: 3, felicidade: 2 } },
        { w: 1, text: 'Os exames encontraram um problema cedo. Melhor assim.', fx: { doenca: 'aleatoria' } }] },
      { t: 'Ignorar', out: [{ text: 'Ignorei os exames. "Médico é para quem está doente."', fx: { saude: -2 } }] }
    ] },

  { id: 'id_memorias', min: 70, max: 120, once: true,
    text: ['Estou com vontade de escrever minhas memórias.'],
    choices: [
      { t: 'Escrever', out: [
        { w: 1, text: 'Escrevi minhas memórias e o livro fez sucesso na cidade!', fx: { inteligencia: 3, felicidade: 6, fama: 4 } },
        { w: 2, text: 'Escrevi minhas memórias. A família adorou ler.', fx: { inteligencia: 2, felicidade: 4 } }] },
      { t: 'Deixar pra lá', out: [{ text: 'Desisti de escrever. Minhas histórias ficam para as conversas.', fx: {} }] }
    ] },

  { id: 'id_bisneto', min: 72, max: 120, once: true, cond: { filhoAdulto: true },
    text: ['Recebi a notícia: vou ganhar um bisneto! A família não para de crescer.'],
    fx: { felicidade: 8 } },

  { id: 'id_heranca', min: 65, max: 120, cond: { filhoAdulto: true },
    text: ['{^filho} perguntou, "só por curiosidade", sobre a herança.'],
    choices: [
      { t: 'Rir', out: [{ text: 'Ri e disse que vou deixar tudo para o gato.', fx: { rel: { who: 'filho', d: 2 }, felicidade: 2 } }] },
      { t: 'Ficar ofendid{o}', out: [{ text: 'Fiquei ofendid{o} com a pergunta de {filho.n}.', fx: { rel: { who: 'filho', d: -8 } } }] },
      { t: 'Prometer tudo', out: [{ text: 'Prometi deixar tudo para {filho.n}. Agora me visita toda semana.', fx: { rel: { who: 'filho', d: 8 } } }] }
    ] },

  { id: 'id_maratona', min: 60, max: 80, once: true, cond: { stat: { saude: [70, 100] } },
    text: ['Que tal correr uma maratona aos {idade} anos?'],
    choices: [
      { t: 'Correr', out: [
        { w: 1, b: { saude: 1.5 }, text: 'Completei uma maratona aos {idade} anos! Saí no jornal local.', fx: { fama: 3, felicidade: 10, saude: 2 } },
        { w: 1, text: 'Tentei a maratona, mas parei no posto de hidratação e fiquei por lá.', fx: { saude: -5, felicidade: 2 } }] },
      { t: 'Torcer da calçada', out: [{ text: 'Torci pelos corredores com uma plaquinha divertida.', fx: { felicidade: 2 } }] }
    ] },

  { id: 'id_danca', min: 60, max: 100,
    text: ['Abriram aulas de dança de salão perto de casa.'],
    choices: [
      { t: 'Ir', out: [{ text: 'Entrei na dança de salão. Meu bolero é imbatível.', fx: { felicidade: 5, saude: 2, aparencia: 1 } }] },
      { t: 'Não ir', out: [{ text: 'Dança de salão não é para mim.', fx: {} }] }
    ] },

  { id: 'id_conselho', min: 60, max: 120,
    text: ['Um jovem do bairro me pediu um conselho de vida.'],
    choices: [
      { t: 'Dar um conselho sábio', out: [{ text: 'Dei um conselho sábio a um jovem. Ele disse que vai lembrar para sempre.', fx: { karma: 3, felicidade: 3 } }] },
      { t: '"Na minha época..."', out: [{ text: 'Comecei com "na minha época..." e falei por duas horas.', fx: { felicidade: 2 } }] }
    ] },

  { id: 'id_viral', min: 65, max: 110, w: 0.4,
    text: ['Viralizei na internet dançando com minha bengala.', 'Meu vídeo ensinando receita de bolo viralizou. Agora sou influencer da terceira idade.'],
    fx: { fama: 6, felicidade: 6 } },

  { id: 'id_viuvez_amigo', min: 70, max: 120, w: 0.6,
    text: ['Fui ao enterro de um velho amigo de infância. A vida é curta.'],
    fx: { felicidade: -5 } },

  { id: 'id_cochilo', min: 65, max: 120,
    text: ['Dormi no meio do almoço de família, com o garfo na mão.', 'Cochilei no sofá e acordei com todo mundo tirando foto.'],
    fx: { felicidade: 1, saude: 1 } }
);

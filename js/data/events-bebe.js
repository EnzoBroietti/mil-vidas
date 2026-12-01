/* =========================================================================
   Mil Vidas — data/events-bebe.js  (0 a 4 anos)

   ===================== COMO CRIAR UM EVENTO =====================
   {
     id: 'unico',            // identificador único
     min: 0, max: 4,         // faixa de idade
     w: 1,                   // peso no sorteio (padrão 1)
     once: true,             // só acontece uma vez por vida (opcional)
     cd: 6,                  // anos mínimos antes de repetir (padrão 6)
     prisao: true,           // só acontece na prisão (padrão: só fora dela)
     cond: { ... },          // condições extras (veja engine.js -> E.eligible)
     text: ['variação 1', 'variação 2'],   // texto (uma variação é sorteada)
     fx: { ... },            // efeitos (para eventos automáticos, sem escolhas)
     choices: [              // escolhas (2 a 4). Sem "choices" = evento automático
       { t: 'Rótulo do botão', req: { dinheiro: 100 },   // req opcional
         out: [              // resultados possíveis (sorteio ponderado)
           { w: 1, b: { inteligencia: 1 }, text: 'Resultado em 1ª pessoa', fx: { ... } }
         ] }
     ]
   }
   b = bônus de atributo: peso *= 1 + fator * (atributo - 50) / 50
   Efeitos (fx): felicidade, saude, inteligencia, aparencia, karma (número ou [mín, máx]),
     dinheiro (valor base × fator do país), dinheiroPct, fama, flag, unflag, count,
     rel:{who,d}, doenca, curar, prisao:[mín,máx], nota, desempenho, demitido, promocao,
     expulso, novoAmigo, novoParceiro, novoPet, novoIrmao, filho, terminar, reatar,
     remover, morte, especial, conquista.
   Marcadores de texto: {nome} {idade} {cidade} {pais} {o} (o/a conforme gênero)
     {mae} {pai} {irmao} {amigo} {parceiro} {namorado} {conjuge} {filho} {pet} {ex}
     (viram "minha mãe Ana", "meu irmão Leo"...; use {mae.n} só para o nome;
     {^mae} deixa a primeira letra maiúscula), {npc} nome qualquer,
     {crush} nome de um interesse amoroso, {novo} pessoa criada pelo efeito,
     {valor} quantia de dinheiro do efeito.
   ========================================================================= */
window.MV = window.MV || {};
MV.data = MV.data || {};
MV.data.events = MV.data.events || [];

MV.data.events.push(
  { id: 'bb_primeira_palavra', min: 1, max: 2, once: true,
    text: ['Chegou a hora da minha primeira palavra! Qual vai ser?', 'Todos na sala esperam ansiosos minha primeira palavra.'],
    choices: [
      { t: '"Mamã!"', out: [{ text: 'Minha primeira palavra foi "mamã". {^mae} chorou de emoção.', fx: { felicidade: 3, rel: { who: 'mae', d: 10 } } }] },
      { t: '"Papá!"', out: [{ text: 'Minha primeira palavra foi "papá". {^pai} contou para o prédio inteiro.', fx: { felicidade: 3, rel: { who: 'pai', d: 10 } } }] },
      { t: '"Biscoito!"', out: [{ text: 'Minha primeira palavra foi "biscoito". Já sei das minhas prioridades.', fx: { felicidade: 5, inteligencia: 1 } }] },
      { t: '"Não!"', out: [{ text: 'Minha primeira palavra foi "não". Meus pais já sabem o que vem por aí.', fx: { inteligencia: 2, karma: -1 } }] }
    ] },

  { id: 'bb_passos', min: 1, max: 1, once: true,
    text: ['Dei meus primeiros passos... e caí sentad{o} logo em seguida.', 'Dei meus primeiros passos pela sala, direto para o pote de ração do vizinho.'],
    fx: { saude: 2, felicidade: 3 } },

  { id: 'bb_dente', min: 0, max: 1, once: true,
    text: ['Nasceu meu primeiro dente. Mordi tudo o que vi pela frente.', 'Meu primeiro dentinho apareceu e eu não deixei ninguém dormir.'],
    fx: { felicidade: -2 } },

  { id: 'bb_choro', min: 0, max: 2,
    text: ['É madrugada e eu acordei com vontade de... chorar.', 'São três da manhã. Hora perfeita para um concerto de choro.'],
    choices: [
      { t: 'Chorar mais alto', out: [{ text: 'Chorei a madrugada inteira. Meus pais estão com olheiras de panda.', fx: { rel: [{ who: 'mae', d: -3 }, { who: 'pai', d: -3 }], felicidade: 2 } }] },
      { t: 'Voltar a dormir', out: [{ text: 'Dormi a noite toda. Meus pais acharam que era milagre.', fx: { rel: [{ who: 'mae', d: 4 }, { who: 'pai', d: 4 }], saude: 1 } }] }
    ] },

  { id: 'bb_tomada', min: 1, max: 3,
    text: ['Encontrei uma tomada muito interessante na parede.', 'Tem dois buraquinhos misteriosos na parede chamando minha atenção.'],
    choices: [
      { t: 'Enfiar o dedo', out: [
        { w: 1, text: 'Levei um choquinho e aprendi a lição do jeito difícil.', fx: { saude: -5, inteligencia: 3, felicidade: -3 } },
        { w: 1, text: '{^mae} me pegou no colo um segundo antes. Ufa!', fx: { rel: { who: 'mae', d: 3 } } }] },
      { t: 'Ignorar a tomada', out: [{ text: 'Ignorei a tomada. Bebê precoce, já sei o que é perigo.', fx: { inteligencia: 2 } }] }
    ] },

  { id: 'bb_terra', min: 1, max: 4,
    text: ['Tem um vaso de plantas no chão da sala, bem na minha altura.', 'Descobri o vaso da samambaia da família.'],
    choices: [
      { t: 'Comer a terra', out: [
        { w: 2, text: 'Comi terra. Gosto de... terra. Não recomendo.', fx: { saude: -3, felicidade: 1 } },
        { w: 1, text: 'Comi terra e ganhei uma bela dor de barriga.', fx: { saude: -6 } }] },
      { t: 'Derrubar o vaso', out: [{ text: 'Derrubei o vaso. Cacos e terra por toda a sala.', fx: { felicidade: 3, rel: { who: 'mae', d: -5 } } }] },
      { t: 'Deixar quieto', out: [{ text: 'Deixei a plantinha em paz. A samambaia agradece.', fx: { karma: 1 } }] }
    ] },

  { id: 'bb_pediatra', min: 0, max: 3,
    text: ['Fui ao pediatra e chorei mais que todas as crianças da sala de espera.', 'Fui ao pediatra. Ele disse que estou "crescendo bem". Eu disse "babababa".'],
    fx: { saude: 3 } },

  { id: 'bb_vacina', min: 0, max: 2,
    text: ['Hora da vacina! A enfermeira está chegando com a agulha.', 'Dia de vacina no posto de saúde.'],
    choices: [
      { t: 'Chorar escandalosamente', out: [{ text: 'Tomei vacina e chorei tão alto que a fila inteira ficou com medo.', fx: { saude: 5, felicidade: -3 } }] },
      { t: 'Encarar com bravura', out: [
        { w: 1, b: { felicidade: 1 }, text: 'Tomei vacina sem chorar. Ganhei um adesivo de herói.', fx: { saude: 5, felicidade: 3 } },
        { w: 1, text: 'Tentei ser forte, mas no último segundo abri o berreiro.', fx: { saude: 5 } }] }
    ] },

  { id: 'bb_irmao', min: 1, max: 4, w: 0.8, cd: 2, cond: { maeMax: 43 },
    text: ['Chegou um bebê novo lá em casa: {novo} nasceu!', 'Agora tenho com quem dividir os brinquedos: {novo} nasceu!'],
    fx: { novoIrmao: true, felicidade: [-2, 5] } },

  { id: 'bb_creche', min: 2, max: 4,
    text: ['Um coleguinha da creche, {npc}, pegou meu brinquedo favorito.', 'Na creche, {npc} arrancou o carrinho da minha mão.'],
    choices: [
      { t: 'Morder', out: [{ text: 'Mordi {npc} na creche. Fui para o cantinho do pensamento.', fx: { karma: -2, felicidade: 2 } }] },
      { t: 'Chorar', out: [{ text: 'Chorei até a tia da creche devolver meu brinquedo.', fx: { felicidade: -1 } }] },
      { t: 'Pedir de volta com educação', out: [
        { w: 2, b: { karma: 1 }, text: 'Pedi o brinquedo de volta com educação e ganhei um amigo: {novo.n}!', fx: { karma: 2, novoAmigo: true } },
        { w: 1, text: 'Pedi com educação, mas {npc} fingiu que não ouviu.', fx: { karma: 1 } }] }
    ] },

  { id: 'bb_banho', min: 1, max: 3,
    text: ['Hora do banho! A banheira já está cheia.', 'Alguém gritou "hora do banho!" e eu tenho outros planos.'],
    choices: [
      { t: 'Espirrar água em todo mundo', out: [{ text: 'Transformei o banheiro em um parque aquático.', fx: { felicidade: 4 } }] },
      { t: 'Fugir pelado pela casa', out: [{ text: 'Fugi pelad{o} pela casa na hora do banho. A visita viu tudo.', fx: { felicidade: 6, rel: { who: 'mae', d: -2 } } }] },
      { t: 'Tomar banho quietinho', out: [{ text: 'Tomei banho com meu patinho de borracha sem reclamar.', fx: { saude: 2, rel: { who: 'mae', d: 2 } } }] }
    ] },

  { id: 'bb_parede', min: 2, max: 4,
    text: ['Achei uma caixa de canetinhas coloridas!', 'Descobri as canetinhas e uma parede branquinha.'],
    choices: [
      { t: 'Desenhar na parede', out: [
        { w: 3, text: 'Desenhei um sol enorme na parede da sala. Levei bronca.', fx: { felicidade: 4, rel: [{ who: 'mae', d: -4 }, { who: 'pai', d: -4 }] } },
        { w: 1, text: 'Desenhei na parede e meus pais acharam tão lindo que emolduraram (a parede).', fx: { felicidade: 6, inteligencia: 1 } }] },
      { t: 'Desenhar no papel', out: [{ text: 'Desenhei minha família no papel. Todos têm cinco braços.', fx: { inteligencia: 2, felicidade: 2 } }] }
    ] },

  { id: 'bb_moeda', min: 1, max: 4, w: 0.6,
    text: ['Engoli uma moeda! Fui parar no pronto-socorro, mas tudo terminou bem.', 'Coloquei uma bolinha de gude na boca e fui parar no hospital. Saí com um pirulito.'],
    fx: { saude: -4, felicidade: -2 } },

  { id: 'bb_cachorro', min: 2, max: 4,
    text: ['O cachorro do vizinho veio me cheirar.', 'Um cachorro enorme abanando o rabo apareceu no quintal.'],
    choices: [
      { t: 'Fazer carinho', out: [
        { w: 4, text: 'Fiz carinho no cachorro e ganhei um melhor amigo de quatro patas.', fx: { felicidade: 5 } },
        { w: 1, text: 'Fiz carinho e levei uma lambida na boca. Eca!', fx: { felicidade: 2 } }] },
      { t: 'Puxar o rabo', out: [
        { w: 1, text: 'Puxei o rabo do cachorro e levei uma mordidinha de aviso.', fx: { saude: -5, karma: -2, felicidade: -3 } },
        { w: 1, text: 'Puxei o rabo do cachorro e ele só suspirou. Que paciência!', fx: { karma: -1 } }] },
      { t: 'Sair correndo', out: [{ text: 'Saí correndo e caí de cara na grama.', fx: { saude: -1 } }] }
    ] },

  { id: 'bb_birra', min: 2, max: 4,
    text: ['No supermercado vi um pacote de bolacha recheada.', 'No mercado, um brinquedo piscante chamou minha atenção.'],
    choices: [
      { t: 'Fazer birra no chão', out: [
        { w: 1, text: 'Fiz birra no chão do mercado e ganhei o que queria. Estratégia aprovada.', fx: { felicidade: 4, karma: -1, rel: { who: 'mae', d: -3 } } },
        { w: 1, text: 'Fiz o maior escândalo, saí sem nada e de castigo.', fx: { felicidade: -4, rel: { who: 'mae', d: -5 } } }] },
      { t: 'Pedir com jeitinho', out: [
        { w: 3, b: { aparencia: 0.5 }, text: 'Pedi com jeitinho e voltei para casa com a bolacha.', fx: { felicidade: 4, rel: { who: 'mae', d: 2 } } },
        { w: 2, text: 'Pedi com jeitinho, mas ouvi um "hoje não".', fx: { felicidade: -1 } }] },
      { t: 'Aceitar o "não"', out: [{ text: 'Aceitei o "não" sem chorar. Meus pais ficaram orgulhosos.', fx: { karma: 2, rel: [{ who: 'mae', d: 3 }, { who: 'pai', d: 3 }] } }] }
    ] },

  { id: 'bb_febre', min: 0, max: 4, w: 0.7,
    text: ['Tive febre alta e passei a noite no colo de {mae.n}.', 'Fiquei gripad{o} e dormi abraçad{o} com meu ursinho por uma semana.'],
    fx: { doenca: 'gripe', rel: { who: 'mae', d: 3 } } },

  { id: 'bb_fralda', min: 2, max: 3, once: true,
    text: ['Chegou a hora de largar a fralda!', 'Meus pais compraram um penico em formato de sapo.'],
    choices: [
      { t: 'Usar o penico', out: [{ text: 'Larguei a fralda! Meus pais comemoraram como se fosse final de campeonato.', fx: { inteligencia: 3, felicidade: 3 } }] },
      { t: 'Resistir bravamente', out: [{ text: 'Fiz xixi no tapete novo da sala. Duas vezes.', fx: { rel: { who: 'mae', d: -3 }, felicidade: 1 } }] }
    ] },

  { id: 'bb_esconde', min: 3, max: 4,
    text: ['Estamos brincando de esconde-esconde!', 'Meus primos me chamaram para brincar de esconde-esconde.'],
    choices: [
      { t: 'Esconder no armário', out: [
        { w: 2, text: 'Me escondi tão bem no armário que acabei dormindo lá dentro.', fx: { felicidade: 5 } },
        { w: 1, text: 'Fiquei pres{o} no armário e chorei até me acharem.', fx: { felicidade: -3 } }] },
      { t: 'Atrás da cortina', out: [{ text: 'Me escondi atrás da cortina com os pés aparecendo. Me acharam em três segundos.', fx: { felicidade: 3 } }] }
    ] },

  { id: 'bb_avos', min: 1, max: 4,
    text: ['Ganhei {valor} de presente dos meus avós. Guardei no cofrinho de porquinho.', 'Meus avós me deram {valor} "para comprar uma balinha".'],
    fx: { dinheiro: [10, 40], felicidade: 3 } },

  { id: 'bb_tv', min: 2, max: 4,
    text: ['Descobri os desenhos animados.', 'A TV está ligada no canal infantil.'],
    choices: [
      { t: 'Assistir o dia inteiro', out: [{ text: 'Assisti desenho o dia inteiro. Agora só falo com a voz de um coelho.', fx: { felicidade: 5, inteligencia: -2 } }] },
      { t: 'Brincar lá fora', out: [{ text: 'Brinquei no quintal até ficar coberto de lama.', fx: { saude: 4, felicidade: 2 } }] },
      { t: 'Ver desenho educativo', out: [{ text: 'Aprendi as cores e os números com um dinossauro cantor.', fx: { inteligencia: 3 } }] }
    ] },

  { id: 'bb_berco', min: 0, max: 2, w: 0.7,
    text: ['Pulei do berço igual a um dublê. Ganhei um galo na testa.', 'Rolei do sofá e ganhei um galo do tamanho de uma ameixa.'],
    fx: { saude: -4 } },

  { id: 'bb_musica', min: 1, max: 4,
    text: ['{^pai} colocou uma música bem animada.', 'Começou a tocar uma música na festa da família.'],
    choices: [
      { t: 'Dançar', out: [{ text: 'Dancei sem parar. Já tenho passinho próprio.', fx: { felicidade: 5, aparencia: 1 } }] },
      { t: 'Cantar junto (do meu jeito)', out: [{ text: 'Cantei junto, inventando metade da letra.', fx: { felicidade: 3, inteligencia: 1, flag: 'musical' } }] },
      { t: 'Tapar os ouvidos', out: [{ text: 'Tapei os ouvidos e fiz cara feia. Sou crític{o} musical.', fx: { felicidade: -1 } }] }
    ] },

  { id: 'bb_mudanca', min: 1, max: 4, once: true, w: 0.5,
    text: ['Minha família se mudou para uma casa nova em {cidade}. Meu quarto agora tem janela!', 'Mudamos de casa. Passei uma semana brincando dentro das caixas da mudança.'],
    fx: { felicidade: 3 } },

  { id: 'bb_parquinho', min: 2, max: 4,
    text: ['No parquinho tem uma criança sozinha no balanço.', 'Vi uma criança brincando sozinha na caixa de areia.'],
    choices: [
      { t: 'Chamar para brincar', out: [{ text: 'Fiz amizade no parquinho com {novo.n}!', fx: { karma: 2, felicidade: 3, novoAmigo: true } }] },
      { t: 'Roubar o balanço', out: [{ text: 'Roubei o balanço. A criança chorou e eu me senti um vilão.', fx: { karma: -3, felicidade: 1 } }] }
    ] },

  { id: 'bb_animal_pelucia', min: 1, max: 4,
    text: ['Ganhei um bicho de pelúcia e preciso escolher o nome.', 'Meu bicho de pelúcia novo ainda não tem nome.'],
    choices: [
      { t: 'Chamar de "Senhor Fofinho"', out: [{ text: 'Batizei meu bicho de pelúcia de Senhor Fofinho. Ele vai comigo a todo lugar.', fx: { felicidade: 4 } }] },
      { t: 'Chamar de "Cocô"', out: [{ text: 'Batizei meu bicho de pelúcia de "Cocô". A família inteira finge que é normal.', fx: { felicidade: 5, inteligencia: -1 } }] }
    ] }
);

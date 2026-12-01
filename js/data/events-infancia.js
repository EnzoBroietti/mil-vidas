/* =========================================================================
   Mil Vidas — data/events-infancia.js  (5 a 12 anos)
   Formato documentado em events-bebe.js.
   ========================================================================= */
window.MV = window.MV || {};
MV.data = MV.data || {};
MV.data.events = MV.data.events || [];

MV.data.events.push(
  { id: 'inf_bicicleta', min: 5, max: 10, once: true,
    text: ['{^pai} tirou as rodinhas da minha bicicleta.', 'Chegou o grande dia: bicicleta sem rodinhas!'],
    choices: [
      { t: 'Pedalar com coragem', out: [
        { w: 3, b: { saude: 1 }, text: 'Aprendi a andar de bicicleta sem rodinhas! Me sinto livre.', fx: { felicidade: 6, saude: 2 } },
        { w: 1, text: 'Quebrei o braço caindo da bicicleta.', fx: { saude: -10, felicidade: -5 } }] },
      { t: 'Recusar', out: [{ text: 'Decidi que as rodinhas ficam. Segurança em primeiro lugar.', fx: { felicidade: -2 } }] }
    ] },

  { id: 'inf_primeiro_dia', min: 6, max: 6, once: true,
    text: ['Primeiro dia no ensino fundamental! Onde sentar?'],
    choices: [
      { t: 'Na primeira fila', out: [{ text: 'Sentei na primeira fila e a professora já sabe meu nome.', fx: { inteligencia: 3, nota: 6 } }] },
      { t: 'No fundão', out: [{ text: 'Sentei no fundão. A vista daqui é ótima.', fx: { felicidade: 3, nota: -3 } }] },
      { t: 'Chorar na porta', out: [{ text: 'Chorei agarrad{o} na perna de {mae.n} no primeiro dia de aula.', fx: { felicidade: -3, rel: { who: 'mae', d: 3 } } }] }
    ] },

  { id: 'inf_valentao', min: 6, max: 12, cond: { escola: true },
    text: ['{npc} vive me empurrando no recreio.', 'Tem um valentão na escola, {npc}, que pega meu lanche.'],
    choices: [
      { t: 'Contar para a professora', out: [
        { w: 2, text: 'Contei para a professora e {npc} levou suspensão.', fx: { karma: 1, felicidade: 3 } },
        { w: 1, text: 'Contei para a professora e agora me chamam de dedo-duro.', fx: { felicidade: -3 } }] },
      { t: 'Empurrar de volta', out: [
        { w: 1, b: { saude: 1 }, text: 'Empurrei {npc} de volta e nunca mais mexeram comigo.', fx: { felicidade: 4, karma: -1 } },
        { w: 1, text: 'Tentei revidar e levei a pior. Fui para a diretoria.', fx: { saude: -4, felicidade: -3, nota: -3 } }] },
      { t: 'Tentar fazer amizade', out: [
        { w: 1, b: { karma: 1 }, text: 'Descobri que {npc} só queria atenção. Viramos amigos!', fx: { karma: 3, novoAmigo: 'npc' } },
        { w: 1, text: 'Tentei fazer amizade, mas {npc} riu da minha cara.', fx: { felicidade: -2 } }] }
    ] },

  { id: 'inf_dente_leite', min: 6, max: 8, once: true,
    text: ['Meu dente de leite caiu e a fada do dente me deixou {valor}.', 'Perdi um dente de leite mordendo uma maçã. A fada do dente pagou {valor}.'],
    fx: { dinheiro: [1, 6], felicidade: 3 } },

  { id: 'inf_prova', min: 6, max: 12, cond: { escola: true },
    text: ['Prova surpresa de matemática!', 'A professora anunciou: "Guardem o material, prova surpresa!"'],
    choices: [
      { t: 'Fazer com calma', out: [
        { w: 2, b: { inteligencia: 1.2 }, text: 'Tirei nota máxima na prova surpresa de matemática!', fx: { nota: 8, inteligencia: 2, felicidade: 3 } },
        { w: 1, text: 'Fiz com calma, mas errei as contas de divisão.', fx: { nota: -3 } }] },
      { t: 'Colar do colega', out: [
        { w: 1, text: 'Colei do colega e tirei nota boa. Só que ele também errou as mesmas questões...', fx: { nota: 3, karma: -3 } },
        { w: 1, text: 'A professora me pegou colando e chamou meus pais.', fx: { nota: -10, karma: -2, rel: [{ who: 'mae', d: -5 }, { who: 'pai', d: -5 }] } }] },
      { t: 'Entregar em branco', out: [{ text: 'Entreguei a prova em branco com um desenho de gato.', fx: { nota: -10, felicidade: 1 } }] }
    ] },

  { id: 'inf_feira', min: 8, max: 12, cond: { escola: true },
    text: ['Feira de ciências da escola! Qual será meu projeto?', 'A feira de ciências está chegando.'],
    choices: [
      { t: 'Vulcão de bicarbonato', out: [
        { w: 1, b: { inteligencia: 1 }, text: 'Ganhei a feira de ciências com o vulcão mais explosivo da história!', fx: { nota: 8, inteligencia: 3, felicidade: 5 } },
        { w: 1, text: 'Meu vulcão explodiu no jaleco da diretora.', fx: { felicidade: -2, nota: -2 } }] },
      { t: 'Robô de sucata', out: [
        { w: 1, b: { inteligencia: 1.5 }, text: 'Meu robô de sucata andou sozinho e ganhou o primeiro lugar!', fx: { nota: 10, inteligencia: 4, felicidade: 6, flag: 'programacao' } },
        { w: 2, text: 'Meu robô de sucata só fez barulho e soltou fumaça.', fx: { inteligencia: 1 } }] },
      { t: 'Comprar um projeto pronto', req: { dinheiro: 20 }, out: [
        { w: 1, text: 'Comprei um projeto pronto. Ganhei menção honrosa e um peso na consciência.', fx: { dinheiro: -20, nota: 4, karma: -4 } },
        { w: 1, text: 'Comprei um projeto pronto e o juiz perguntou como funcionava. Travei.', fx: { dinheiro: -20, nota: -6, karma: -3 } }] }
    ] },

  { id: 'inf_filhote', min: 5, max: 12,
    text: ['Achei um filhote abandonado na rua, tremendo de frio.', 'Um gatinho miando me seguiu até a porta de casa.'],
    choices: [
      { t: 'Levar para casa', out: [
        { w: 3, text: 'Levei o filhote para casa e meus pais deixaram ficar: {novo.n} agora é da família!', fx: { karma: 3, felicidade: 8, novoPet: 'aleatorio' } },
        { w: 2, text: 'Meus pais não deixaram ficar, mas levamos o filhote para um abrigo.', fx: { karma: 2, felicidade: -2 } }] },
      { t: 'Deixar lá', out: [{ text: 'Deixei o filhote na rua. Não consegui dormir direito.', fx: { karma: -2, felicidade: -3 } }] }
    ] },

  { id: 'inf_natal', min: 5, max: 12,
    text: ['Natal chegando! Qual presente vou pedir?', 'Hora de escrever a cartinha de fim de ano.'],
    choices: [
      { t: 'Videogame', out: [
        { w: 1, text: 'Ganhei o videogame! Melhor fim de ano da vida.', fx: { felicidade: 8 } },
        { w: 1, text: 'Pedi videogame e ganhei meias. De novo.', fx: { felicidade: -3 } }] },
      { t: 'Bicicleta', out: [
        { w: 1, text: 'Ganhei uma bicicleta vermelha com buzina!', fx: { felicidade: 7, saude: 2 } },
        { w: 1, text: 'Ganhei um patinete em vez da bicicleta. Serve.', fx: { felicidade: 3 } }] },
      { t: 'Livros', out: [{ text: 'Pedi livros de presente e ganhei uma coleção de aventuras.', fx: { inteligencia: 4, felicidade: 3 } }] }
    ] },

  { id: 'inf_vaso', min: 5, max: 12,
    text: ['Quebrei o vaso favorito da minha mãe jogando bola dentro de casa.', 'Brincando de pega-pega, derrubei o vaso de estimação da família.'],
    choices: [
      { t: 'Confessar', out: [{ text: 'Confessei que quebrei o vaso. Levei bronca, mas ganhei respeito.', fx: { karma: 3, rel: { who: 'mae', d: 3 }, felicidade: -1 } }] },
      { t: 'Culpar outra pessoa', out: [
        { w: 1, b: { karma: -1 }, text: 'Culpei o vento. Incrivelmente, acreditaram.', fx: { karma: -4 } },
        { w: 1, text: 'Tentei culpar outra pessoa e fui descobert{o}. Castigo duplo!', fx: { karma: -3, rel: { who: 'mae', d: -8 }, felicidade: -4 } }] },
      { t: 'Colar com cola', out: [
        { w: 2, b: { inteligencia: 1 }, text: 'Colei o vaso com tanta perfeição que ninguém percebeu.', fx: { inteligencia: 2, karma: -1 } },
        { w: 3, text: 'A cola ficou aparecendo e eu fui descobert{o}.', fx: { rel: { who: 'mae', d: -5 } } }] }
    ] },

  { id: 'inf_aniversario', min: 5, max: 12,
    text: ['Meu aniversário está chegando! Como comemorar?', 'Faltam poucos dias para meu aniversário.'],
    choices: [
      { t: 'Festa temática de super-heróis', out: [{ text: 'Tive uma festa de super-heróis. Fui o herói mais fofo da festa.', fx: { felicidade: 8 } }] },
      { t: 'Festa do pijama', out: [{ text: 'Fiz uma festa do pijama e fiquei amig{o} de {novo.n}.', fx: { felicidade: 6, novoAmigo: true } }] },
      { t: 'Não quero festa', out: [{ text: 'Passei o aniversário lendo e comendo bolo em paz.', fx: { felicidade: 1, inteligencia: 1 } }] }
    ] },

  { id: 'inf_musica', min: 6, max: 12, once: true,
    text: ['A escola está oferecendo aulas de música.', 'Abriram aulas de música no contraturno da escola.'],
    choices: [
      { t: 'Violão', out: [{ text: 'Comecei a aprender violão. Meus dedos doem, mas valeu a pena.', fx: { inteligencia: 2, felicidade: 3, flag: 'musical' } }] },
      { t: 'Flauta doce', out: [{ text: 'Aprendi flauta doce, para o desespero dos vizinhos.', fx: { felicidade: 3, flag: 'musical' } }] },
      { t: 'Não, obrigad{o}', out: [{ text: 'Decidi que música não é minha praia.', fx: {} }] }
    ] },

  { id: 'inf_esporte', min: 6, max: 12, once: true,
    text: ['Meus pais querem me colocar em algum esporte.', 'Abriram inscrições para a escolinha de esportes do bairro.'],
    choices: [
      { t: 'Futebol', out: [{ text: 'Entrei na escolinha de futebol. Sou titular do banco de reservas.', fx: { saude: 5, felicidade: 3, flag: 'esportista' } }] },
      { t: 'Natação', out: [{ text: 'Comecei natação. Já não afundo mais!', fx: { saude: 6, flag: 'esportista' } }] },
      { t: 'Judô', out: [{ text: 'Entrei no judô e ganhei minha primeira faixa colorida.', fx: { saude: 5, karma: 1, flag: 'esportista' } }] },
      { t: 'Ficar no videogame', out: [{ text: 'Escolhi o esporte eletrônico do sofá.', fx: { felicidade: 3, saude: -2 } }] }
    ] },

  { id: 'inf_dever', min: 7, max: 12, cond: { escola: true },
    text: ['Tem uma pilha de dever de casa me esperando.', 'A professora passou dever de casa para o fim de semana inteiro.'],
    choices: [
      { t: 'Fazer tudo', out: [{ text: 'Fiz todo o dever de casa sem reclamar (muito).', fx: { nota: 5, inteligencia: 2, felicidade: -2 } }] },
      { t: 'Pedir ajuda em casa', out: [{ text: 'Fiz o dever com ajuda de {pai.n}. Aprendemos juntos.', fx: { nota: 3, rel: { who: 'pai', d: 5 } } }] },
      { t: '"O cachorro comeu"', out: [
        { w: 1, text: 'Disse que o cachorro comeu meu dever e a professora acreditou!', fx: { karma: -2, felicidade: 3 } },
        { w: 3, text: 'Disse que o cachorro comeu meu dever. Detalhe: eu não tenho cachorro.', fx: { nota: -5, karma: -1 } }] }
    ] },

  { id: 'inf_amigo_imaginario', min: 5, max: 8, once: true,
    text: ['Inventei um amigo imaginário.', 'Tem alguém invisível sentado comigo no jantar.'],
    choices: [
      { t: 'Chamar de Sr. Bigodes', out: [{ text: 'Meu amigo imaginário, o Sr. Bigodes, agora tem lugar na mesa do jantar.', fx: { felicidade: 4, inteligencia: 1 } }] },
      { t: 'Não preciso disso', out: [{ text: 'Mandei meu amigo imaginário embora. Ele ficou bem chateado.', fx: { felicidade: -1 } }] }
    ] },

  { id: 'inf_janela', min: 7, max: 12,
    text: ['Minha bola quebrou a janela do vizinho!', 'Chutei a bola com força demais e... CRASH! Janela do vizinho.'],
    choices: [
      { t: 'Assumir a culpa', out: [{ text: 'Assumi que quebrei a janela do vizinho. Fiquei sem mesada, mas com a consciência limpa.', fx: { karma: 4, rel: { who: 'pai', d: -2 } } }] },
      { t: 'Fugir', out: [
        { w: 1, text: 'Fugi correndo e ninguém descobriu quem quebrou a janela.', fx: { karma: -3, felicidade: 2 } },
        { w: 1, text: 'Fugi, mas o vizinho tinha câmera. Castigo de um mês.', fx: { karma: -4, rel: { who: 'pai', d: -8 }, felicidade: -4 } }] }
    ] },

  { id: 'inf_lanche', min: 6, max: 12, cond: { escola: true },
    text: ['Um colega, {npc}, esqueceu o lanche e está olhando para o meu.', '{npc} está sem lanche hoje.'],
    choices: [
      { t: 'Dividir o meu', out: [{ text: 'Dividi meu lanche com {npc}. Agora somos amigos.', fx: { karma: 3, novoAmigo: 'npc' } }] },
      { t: 'Comer na frente', out: [{ text: 'Comi meu lanche bem devagar na frente de {npc}.', fx: { karma: -3 } }] }
    ] },

  { id: 'inf_gincana', min: 6, max: 12, cond: { escola: true },
    out: [
      { w: 1, text: 'Minha equipe ganhou a gincana da escola!', fx: { felicidade: 5 } },
      { w: 1, text: 'Perdemos a gincana da escola por causa de um ovo derrubado da colher.', fx: { felicidade: -2 } }] },

  { id: 'inf_livro', min: 6, max: 12,
    text: ['Achei um livro enorme de aventuras na biblioteca.', 'Ganhei um livro de mistério com 400 páginas.'],
    choices: [
      { t: 'Ler tudo', out: [{ text: 'Li o livro inteiro em uma semana. Agora quero ser detetive.', fx: { inteligencia: 4, felicidade: 2 } }] },
      { t: 'Usar de travesseiro', out: [{ text: 'O livro virou um ótimo travesseiro.', fx: { felicidade: 1 } }] }
    ] },

  { id: 'inf_catapora', min: 5, max: 10, once: true, w: 0.6,
    text: ['Peguei catapora e fiquei uma semana sem ir à escola. Pelo menos isso.', 'Fiquei cheio de bolinhas: catapora! Férias forçadas.'],
    fx: { doenca: 'catapora', felicidade: 2 } },

  { id: 'inf_videogame', min: 8, max: 12,
    text: ['Meu primo me desafiou no videogame.', 'Campeonato de videogame na casa de um amigo!'],
    choices: [
      { t: 'Aceitar o desafio', out: [
        { w: 1, b: { inteligencia: 0.5 }, text: 'Ganhei a partida de videogame e fiz a dancinha da vitória.', fx: { felicidade: 4 } },
        { w: 1, text: 'Perdi feio no videogame e joguei o controle no sofá.', fx: { felicidade: -2 } }] },
      { t: 'Deixar ganhar', out: [{ text: 'Deixei meu primo ganhar. Ele ficou tão feliz que me deu um doce.', fx: { karma: 2, felicidade: 1 } }] }
    ] },

  { id: 'inf_junina', min: 6, max: 12,
    text: ['Festa junina na escola!', 'Chegou o arraiá da escola!'],
    choices: [
      { t: 'Dançar quadrilha', out: [{ text: 'Dancei quadrilha de chapéu de palha. "Olha a cobra!" "É mentira!"', fx: { felicidade: 5, aparencia: 1 } }] },
      { t: 'Comer tudo', out: [{ text: 'Comi pamonha, paçoca e cachorro-quente até passar mal.', fx: { felicidade: 3, saude: -2 } }] },
      { t: 'Barraca da pescaria', out: [
        { w: 1, text: 'Pesquei o prêmio principal: um ursinho gigante!', fx: { felicidade: 5 } },
        { w: 2, text: 'Pesquei um apito de plástico. Usei o resto da festa.', fx: { felicidade: 2 } }] }
    ] },

  { id: 'inf_mesada', min: 8, max: 12,
    text: ['Quero pedir mesada para meus pais.', 'Todos os meus amigos ganham mesada. Eu também quero.'],
    choices: [
      { t: 'Apresentar argumentos', out: [
        { w: 1, b: { inteligencia: 1 }, text: 'Convenci meus pais com uma apresentação de slides. Ganhei {valor} de mesada.', fx: { dinheiro: [10, 30], inteligencia: 1 } },
        { w: 1, text: 'Meus pais ouviram meus argumentos e disseram "não".', fx: { felicidade: -2 } }] },
      { t: 'Fazer tarefas em troca', out: [{ text: 'Lavei a louça o mês todo e ganhei {valor}.', fx: { dinheiro: [8, 20], karma: 1, rel: { who: 'mae', d: 3 } } }] },
      { t: 'Desistir', out: [{ text: 'Desisti da mesada. Sigo pobre e feliz.', fx: {} }] }
    ] },

  { id: 'inf_franja', min: 5, max: 12,
    text: ['Tive a ideia de cortar meu próprio cabelo.', 'Achei uma tesoura e um espelho. O que pode dar errado?'],
    choices: [
      { t: 'Cortar a franja', out: [
        { w: 1, text: 'Cortei minha franja e ficou surpreendentemente bonita!', fx: { aparencia: 2, felicidade: 2 } },
        { w: 3, text: 'Cortei minha própria franja. Fiquei parecendo um cogumelo.', fx: { aparencia: -4, felicidade: -2 } }] },
      { t: 'Desistir', out: [{ text: 'Desisti de cortar o cabelo. Decisão sábia.', fx: { inteligencia: 1 } }] }
    ] },

  { id: 'inf_irmao_briga', min: 5, max: 12,
    text: ['{^irmao} pegou meu brinquedo favorito sem pedir.', '{^irmao} leu meu diário e contou para todo mundo.'],
    choices: [
      { t: 'Brigar', out: [{ text: 'Briguei com {irmao.n}. Nós dois ficaram de castigo.', fx: { rel: { who: 'irmao', d: -8 }, felicidade: -2 } }] },
      { t: 'Contar para os pais', out: [{ text: 'Contei tudo para os meus pais. {^irmao} ficou de castigo.', fx: { rel: { who: 'irmao', d: -4 }, felicidade: 2 } }] },
      { t: 'Deixar pra lá', out: [{ text: 'Deixei pra lá. {^irmao} até pediu desculpas depois.', fx: { rel: { who: 'irmao', d: 6 }, karma: 2 } }] }
    ] },

  { id: 'inf_pais_brigam', min: 5, max: 12,
    text: ['Meus pais estão discutindo alto na cozinha.', 'Ouvi meus pais brigando por causa das contas.'],
    choices: [
      { t: 'Interromper com uma piada', out: [
        { w: 2, b: { felicidade: 1 }, text: 'Entrei na cozinha com uma piada e meus pais caíram na risada.', fx: { rel: [{ who: 'mae', d: 3 }, { who: 'pai', d: 3 }], felicidade: 2 } },
        { w: 1, text: 'Tentei fazer uma piada e me mandaram para o quarto.', fx: { felicidade: -3 } }] },
      { t: 'Colocar fone de ouvido', out: [{ text: 'Coloquei fone de ouvido e fingi que nada estava acontecendo.', fx: { felicidade: -2 } }] },
      { t: 'Chorar no quarto', out: [{ text: 'Chorei no quarto ouvindo meus pais brigarem.', fx: { felicidade: -5 } }] }
    ] },

  { id: 'inf_separacao', min: 5, max: 17, once: true, w: 0.25, cond: { noflag: 'paisSeparados' },
    text: ['Meus pais se separaram. Agora tenho duas casas e dois aniversários.', 'Meus pais decidiram se divorciar. Disseram que não é culpa minha.'],
    fx: { felicidade: -10, flag: 'paisSeparados', rel: [{ who: 'mae', d: -2 }, { who: 'pai', d: -4 }] } },

  { id: 'inf_desenho', min: 6, max: 12,
    out: [
      { w: 1, b: { inteligencia: 0.5 }, text: 'Ganhei um concurso de desenho da cidade!', fx: { felicidade: 6, inteligencia: 1 } },
      { w: 2, text: 'Meu desenho no concurso foi confundido com um mapa. Não ganhei.', fx: { felicidade: -1 } }] },

  { id: 'inf_acampamento', min: 8, max: 12,
    text: ['A escola organizou um acampamento de fim de semana.', 'Fui convidad{o} para um acampamento com a turma.'],
    choices: [
      { t: 'Ir', out: [
        { w: 2, text: 'Fui ao acampamento e fiz amizade com {novo.n} contando histórias de terror.', fx: { felicidade: 6, novoAmigo: true } },
        { w: 1, text: 'No acampamento fui picad{o} por mil mosquitos.', fx: { saude: -2, felicidade: -1 } }] },
      { t: 'Ficar em casa', out: [{ text: 'Fiquei em casa. Minha cama é melhor que qualquer barraca.', fx: { felicidade: 1 } }] }
    ] },

  { id: 'inf_dentista', min: 6, max: 12,
    text: ['Dia de ir ao dentista.', 'Minha mãe marcou dentista para hoje.'],
    choices: [
      { t: 'Ir tranquil{o}', out: [{ text: 'Fui ao dentista. Nenhuma cárie! Ganhei uma escova de dentes de dinossauro.', fx: { saude: 3 } }] },
      { t: 'Fingir dor de barriga', out: [
        { w: 1, text: 'Fingi dor de barriga e escapei do dentista. Por enquanto.', fx: { karma: -1, saude: -1 } },
        { w: 2, text: 'Fingi dor de barriga, mas ninguém acreditou. Fui e tinha três cáries.', fx: { saude: -2, felicidade: -2 } }] }
    ] },

  { id: 'inf_aluno_novo', min: 6, max: 12, cond: { escola: true },
    text: ['Chegou um aluno novo na turma, {npc}, que não conhece ninguém.'],
    choices: [
      { t: 'Me apresentar', out: [{ text: 'Me apresentei para {npc}, o aluno novo. Viramos amigos.', fx: { karma: 2, novoAmigo: 'npc' } }] },
      { t: 'Ignorar', out: [{ text: 'Ignorei o aluno novo. Cada um no seu canto.', fx: { karma: -1 } }] }
    ] },

  { id: 'inf_perna', min: 5, max: 12, w: 0.4,
    text: ['Caí do trepa-trepa e quebrei a perna. Todo mundo assinou meu gesso.', 'Torci o tornozelo pulando do muro. Fiquei duas semanas de muletas.'],
    fx: { saude: -10, felicidade: -2 } },

  { id: 'inf_vizinho', min: 7, max: 12,
    text: ['A vizinha idosa está carregando várias sacolas pesadas.', 'O senhor da casa ao lado precisa de ajuda com as compras.'],
    choices: [
      { t: 'Ajudar', out: [
        { w: 1, text: 'Ajudei com as compras e ganhei {valor} de gorjeta.', fx: { karma: 4, dinheiro: [2, 10] } },
        { w: 1, text: 'Ajudei com as compras e ganhei um pedaço de bolo de cenoura.', fx: { karma: 4, felicidade: 3 } }] },
      { t: 'Fingir que não viu', out: [{ text: 'Fingi que não vi a vizinha com as sacolas.', fx: { karma: -2 } }] }
    ] },

  { id: 'inf_achou_dinheiro', min: 6, max: 12,
    text: ['Achei uma nota de dinheiro no chão do pátio da escola.', 'Tem dinheiro caído embaixo do banco da praça.'],
    choices: [
      { t: 'Entregar à diretoria', out: [{ text: 'Entreguei o dinheiro que achei. A diretora me elogiou na frente da escola.', fx: { karma: 5, felicidade: 2 } }] },
      { t: 'Guardar', out: [{ text: 'Guardei {valor} que achei no chão.', fx: { dinheiro: [2, 10], karma: -3 } }] },
      { t: 'Comprar doces para a turma', out: [{ text: 'Comprei doces para a turma inteira e virei a pessoa mais popular do dia.', fx: { felicidade: 5, karma: 1 } }] }
    ] },

  { id: 'inf_soletrar', min: 8, max: 12, cond: { escola: true },
    text: ['Vai ter um concurso de soletrar na escola.'],
    choices: [
      { t: 'Participar', out: [
        { w: 1, b: { inteligencia: 1.5 }, text: 'Ganhei o concurso de soletrar com a palavra "otorrinolaringologista"!', fx: { inteligencia: 3, felicidade: 6, nota: 5 } },
        { w: 1, text: 'Fui eliminad{o} no concurso de soletrar na palavra "exceção".', fx: { felicidade: -2 } }] },
      { t: 'Fingir doença', out: [{ text: 'Fingi que estava doente no dia do concurso.', fx: { karma: -1 } }] }
    ] },

  { id: 'inf_teatro', min: 6, max: 12, cond: { escola: true },
    text: ['Peça de teatro da escola! Qual papel eu quero?'],
    choices: [
      { t: 'Árvore (sem falas)', out: [{ text: 'Fui a árvore número 3 na peça da escola. Uma árvore muito convincente.', fx: { felicidade: 1 } }] },
      { t: 'Papel principal', out: [
        { w: 1, b: { aparencia: 1 }, text: 'Fiz o papel principal da peça e fui aplaudid{o} de pé!', fx: { felicidade: 6, aparencia: 2, flag: 'teatro' } },
        { w: 1, text: 'Esqueci todas as falas no meio da peça e inventei um final novo.', fx: { felicidade: -3 } }] }
    ] },

  { id: 'inf_oculos', min: 7, max: 12, once: true, w: 0.6,
    text: ['O oftalmologista disse que preciso usar óculos.'],
    choices: [
      { t: 'Usar com orgulho', out: [{ text: 'Comecei a usar óculos. Agora enxergo a lousa e pareço um gênio.', fx: { felicidade: 2, inteligencia: 2, nota: 3 } }] },
      { t: 'Esconder os óculos', out: [{ text: 'Escondi meus óculos e continuo sem enxergar a lousa.', fx: { nota: -4, aparencia: 1 } }] }
    ] },

  { id: 'inf_tablet', min: 6, max: 12, once: true,
    text: ['Ganhei um tablet usado de um tio.'],
    choices: [
      { t: 'Ver vídeos sem parar', out: [{ text: 'Vi vídeos de gente abrindo brinquedos por horas.', fx: { felicidade: 4, inteligencia: -2 } }] },
      { t: 'Aprender a programar', out: [{ text: 'Aprendi a programar um joguinho de nave no tablet!', fx: { inteligencia: 5, flag: 'programacao' } }] },
      { t: 'Desenhar', out: [{ text: 'Desenhei histórias em quadrinhos no tablet.', fx: { inteligencia: 2, felicidade: 3 } }] }
    ] },

  { id: 'inf_avos_ferias', min: 5, max: 12,
    text: ['Passei as férias na casa dos meus avós comendo bolo de fubá.', 'Passei as férias no sítio dos meus avós correndo atrás de galinhas.'],
    fx: { felicidade: 5, saude: 1 } },

  { id: 'inf_piolho', min: 4, max: 11, w: 0.5,
    text: ['Peguei piolho na escola. Minha mãe passou o pente fino a semana toda.', 'Uma colônia de piolhos se mudou para a minha cabeça.'],
    fx: { doenca: 'piolho', felicidade: -2 } },

  { id: 'inf_reprovacao_medo', min: 9, max: 12, cond: { escola: true, stat: { inteligencia: [0, 40] } },
    text: ['Minhas notas estão baixas e a professora mandou um bilhete para casa.'],
    choices: [
      { t: 'Mostrar aos pais', out: [{ text: 'Mostrei o bilhete aos meus pais. Agora tenho reforço escolar.', fx: { nota: 6, inteligencia: 2, karma: 2 } }] },
      { t: 'Falsificar a assinatura', out: [
        { w: 1, text: 'Falsifiquei a assinatura da minha mãe. Ficou idêntica!', fx: { karma: -4 } },
        { w: 2, text: 'Falsifiquei a assinatura, mas escrevi o nome errado. Fui descobert{o}.', fx: { karma: -3, rel: { who: 'mae', d: -8 }, nota: -3 } }] }
    ] }
);

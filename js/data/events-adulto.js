/* =========================================================================
   Mil Vidas — data/events-adulto.js  (18 a 59 anos)
   Formato documentado em events-bebe.js.
   ========================================================================= */
window.MV = window.MV || {};
MV.data = MV.data || {};
MV.data.events = MV.data.events || [];

MV.data.events.push(
  { id: 'ad_cnh', min: 18, max: 22, once: true,
    text: ['Chegou a hora de tirar a carteira de motorista.'],
    choices: [
      { t: 'Fazer autoescola', req: { dinheiro: 400 }, out: [
        { w: 2, b: { inteligencia: 0.7 }, text: 'Passei na prova de direção de primeira! Carteira na mão.', fx: { dinheiro: -400, felicidade: 5, flag: 'cnh' } },
        { w: 1, text: 'Reprovei na baliza. Tentei de novo e passei, mas paguei dobrado.', fx: { dinheiro: -800, felicidade: -2, flag: 'cnh' } }] },
      { t: 'Deixar para depois', out: [{ text: 'Deixei a carteira de motorista para depois. Ônibus também é vida.', fx: {} }] }
    ] },

  { id: 'ad_sair_casa', min: 19, max: 30, once: true, cond: { noflag: 'saiuDeCasa', casa: false },
    text: ['Meus pais perguntaram, "sem pressão", quando eu vou sair de casa.'],
    choices: [
      { t: 'Alugar um apartamento', out: [{ text: 'Saí da casa dos meus pais e aluguei meu cantinho. Liberdade (e boletos)!', fx: { felicidade: 6, flag: 'saiuDeCasa' } }] },
      { t: 'Ficar mais um pouco', out: [{ text: 'Continuei na casa dos meus pais. A comida é ótima e o aluguel é zero.', fx: { rel: [{ who: 'mae', d: -2 }, { who: 'pai', d: -2 }], felicidade: 1 } }] }
    ] },

  { id: 'ad_projeto', min: 18, max: 64, cond: { job: true },
    text: ['Meu chefe pediu voluntários para um projeto complicado.'],
    choices: [
      { t: 'Me voluntariar', out: [
        { w: 2, b: { inteligencia: 1 }, text: 'Assumi o projeto difícil e entreguei com sucesso. O chefe adorou.', fx: { desempenho: 15, felicidade: 2 } },
        { w: 1, text: 'Assumi o projeto difícil e ele foi um desastre.', fx: { desempenho: -6, felicidade: -4 } }] },
      { t: 'Ficar quiet{o}', out: [{ text: 'Fiquei quiet{o} e deixei o projeto para outra pessoa.', fx: { desempenho: -2 } }] }
    ] },

  { id: 'ad_credito', min: 18, max: 64, cond: { job: true },
    text: ['Um colega de trabalho levou o crédito por uma ideia minha.'],
    choices: [
      { t: 'Contar ao chefe', out: [
        { w: 1, b: { karma: 1 }, text: 'Mostrei provas ao chefe e recebi o crédito pela ideia.', fx: { desempenho: 6, felicidade: 3 } },
        { w: 1, text: 'Contei ao chefe, mas ele não acreditou em mim.', fx: { desempenho: -3, felicidade: -3 } }] },
      { t: 'Ficar quiet{o}', out: [{ text: 'Engoli seco enquanto meu colega era elogiado.', fx: { felicidade: -4 } }] },
      { t: 'Dar o troco', out: [{ text: 'Roubei uma ideia dele na reunião seguinte. Estamos quites.', fx: { karma: -4, desempenho: 4 } }] }
    ] },

  { id: 'ad_happy_hour', min: 18, max: 64, cond: { job: true },
    text: ['O pessoal do trabalho vai sair para um happy hour.'],
    choices: [
      { t: 'Ir', out: [
        { w: 2, text: 'Fui ao happy hour e fiz amizade com {novo.n}, do setor ao lado.', fx: { felicidade: 4, novoAmigo: true } },
        { w: 1, text: 'No happy hour falei demais na frente do chefe. Ops.', fx: { felicidade: 2, desempenho: -5 } }] },
      { t: 'Ir para casa', out: [{ text: 'Fui para casa descansar. Sofá, meu amor.', fx: { saude: 1 } }] }
    ] },

  { id: 'ad_chefe_grita', min: 18, max: 64, cond: { job: true, notSpecial: true },
    text: ['Meu chefe gritou comigo na frente de todo mundo.'],
    choices: [
      { t: 'Responder à altura', out: [
        { w: 1, text: 'Respondi à altura e fui demitid{o} na hora.', fx: { demitido: true, felicidade: -4 } },
        { w: 1, text: 'Respondi à altura e, surpreendentemente, ganhei respeito.', fx: { desempenho: 3, felicidade: 3 } }] },
      { t: 'Engolir o sapo', out: [{ text: 'Engoli o sapo. Chorei no carro depois.', fx: { felicidade: -5 } }] },
      { t: 'Conversar em particular', out: [{ text: 'Pedi para conversar em particular e resolvemos tudo com maturidade.', fx: { desempenho: 4, karma: 1 } }] }
    ] },

  { id: 'ad_corte', min: 18, max: 64, w: 0.35, cond: { job: true, notSpecial: true },
    out: [
      { w: 1, b: { inteligencia: -0.5 }, text: 'A empresa fez cortes e eu fui demitid{o}.', fx: { demitido: true, felicidade: -8 } },
      { w: 2, text: 'A empresa fez cortes, mas eu sobrevivi. Ufa!', fx: { felicidade: 2 } }] },

  { id: 'ad_heranca_tio', min: 20, max: 59, once: true, w: 0.25,
    text: ['Um tio distante que eu mal conhecia faleceu e me deixou {valor}.'],
    fx: { dinheiro: [2000, 30000], felicidade: 4 } },

  { id: 'ad_assalto_celular', min: 18, max: 59, w: 0.7,
    text: ['Um ladrão tentou levar meu celular na rua.'],
    choices: [
      { t: 'Entregar', out: [{ text: 'Entreguei o celular sem reagir. Perdi {valor}, mas estou bem.', fx: { dinheiro: -300, felicidade: -3 } }] },
      { t: 'Correr', out: [
        { w: 1, b: { saude: 1 }, text: 'Saí correndo e escapei. Meu cardio está em dia.', fx: { felicidade: 2 } },
        { w: 1, text: 'Tentei correr, tropecei e ralei o joelho. Ele levou o celular.', fx: { saude: -4, dinheiro: -300 } }] },
      { t: 'Gritar "pega ladrão"', out: [
        { w: 1, text: 'Gritei e a rua inteira correu atrás do ladrão. Recuperei o celular!', fx: { felicidade: 4 } },
        { w: 1, text: 'Gritei, mas ele foi mais rápido.', fx: { dinheiro: -300, felicidade: -2 } }] }
    ] },

  { id: 'ad_casamento_amigo', min: 20, max: 50,
    text: ['{^amigo} vai se casar e me pediu para fazer um discurso na festa.'],
    choices: [
      { t: 'Discurso emocionante', out: [
        { w: 2, b: { inteligencia: 1 }, text: 'Fiz um discurso tão bonito que o salão inteiro chorou.', fx: { rel: { who: 'amigo', d: 10 }, felicidade: 4 } },
        { w: 1, text: 'Travei no meio do discurso e li a receita do bolo sem querer.', fx: { felicidade: -3 } }] },
      { t: 'Discurso com piadas', out: [
        { w: 1, text: 'Contei piadas constrangedoras no casamento. Metade riu, metade não.', fx: { rel: { who: 'amigo', d: -4 }, felicidade: 3 } },
        { w: 1, text: 'Minhas piadas foram o sucesso da festa!', fx: { rel: { who: 'amigo', d: 6 }, felicidade: 5 } }] },
      { t: 'Não ir', out: [{ text: 'Não fui ao casamento de {amigo.n}. Ficou um clima ruim.', fx: { rel: { who: 'amigo', d: -15 } } }] }
    ] },

  { id: 'ad_match', min: 18, max: 55, cond: { solteiro: true },
    text: ['Dei match com {crush} num aplicativo de relacionamento.', '{crush}, de uma academia perto de casa, me chamou para tomar um café.'],
    choices: [
      { t: 'Marcar um encontro', out: [
        { w: 2, b: { aparencia: 1 }, text: 'Saí com {crush} e a química foi imediata. Estamos namorando!', fx: { felicidade: 8, novoParceiro: true } },
        { w: 1, text: 'Levei um bolo de {crush}. Esperei duas horas no restaurante.', fx: { felicidade: -5 } },
        { w: 1, text: 'O encontro com {crush} foi sem graça. Cada um seguiu seu caminho.', fx: { felicidade: -1 } }] },
      { t: 'Desmarcar', out: [{ text: 'Desmarquei o encontro com {crush}. Hoje não estou no clima.', fx: {} }] }
    ] },

  { id: 'ad_pedido', min: 20, max: 60, w: 0.8, cond: { namoroAnos: 2 },
    text: ['{^namorado} se ajoelhou com uma aliança na mão!'],
    choices: [
      { t: 'Aceitar', out: [{ text: 'Aceitei o pedido de casamento de {namorado.n}! Casamos numa cerimônia linda.', fx: { especial: 'casar', felicidade: 12 } }] },
      { t: 'Pedir um tempo', out: [{ text: 'Pedi um tempo para pensar. {^namorado} ficou magoad{o}.', fx: { rel: { who: 'namorado', d: -12 } } }] },
      { t: 'Recusar', out: [{ text: 'Recusei o pedido de casamento. O namoro acabou ali.', fx: { terminar: 'namorado', felicidade: -6 } }] }
    ] },

  { id: 'ad_bebe', min: 20, max: 44, w: 0.5, cond: { casalFertil: true },
    text: ['Notícia surpresa: vem um bebê aí!', 'O teste deu positivo: vamos ter um bebê!'],
    choices: [
      { t: 'Comemorar', out: [{ text: 'Nasceu {novo}! Meu coração nunca esteve tão cheio.', fx: { filho: true, felicidade: 10 } }] },
      { t: 'Entrar em pânico (e depois comemorar)', out: [{ text: 'Entrei em pânico, comprei 30 livros sobre bebês, e então nasceu {novo}!', fx: { filho: true, felicidade: 6, inteligencia: 1 } }] }
    ] },

  { id: 'ad_filho_conversa', min: 20, max: 80,
    text: ['{^filho} disse que precisa conversar sobre algo sério.'],
    choices: [
      { t: 'Ouvir com atenção', out: [{ text: 'Ouvi {filho.n} com atenção. Nosso laço ficou mais forte.', fx: { rel: { who: 'filho', d: 8 }, felicidade: 2 } }] },
      { t: 'Estou ocupad{o}', out: [{ text: 'Disse a {filho.n} que estava ocupad{o}. Ficou um silêncio estranho em casa.', fx: { rel: { who: 'filho', d: -8 } } }] }
    ] },

  { id: 'ad_filho_nota', min: 24, max: 70, cond: { filhoEscola: true },
    text: ['{^filho} tirou nota baixa na escola.'],
    choices: [
      { t: 'Ajudar nos estudos', out: [{ text: 'Estudei junto com {filho.n} todas as noites. As notas melhoraram.', fx: { rel: { who: 'filho', d: 6 }, inteligencia: 1 } }] },
      { t: 'Dar bronca', out: [{ text: 'Dei uma bronca daquelas em {filho.n}.', fx: { rel: { who: 'filho', d: -6 } } }] },
      { t: 'Contratar professor particular', req: { dinheiro: 500 }, out: [{ text: 'Contratei um professor particular para {filho.n}.', fx: { dinheiro: -500, rel: { who: 'filho', d: 2 } } }] }
    ] },

  { id: 'ad_crise40', min: 38, max: 48, once: true,
    text: ['Crise dos 40! Sinto que a vida está passando rápido demais.'],
    choices: [
      { t: 'Fazer uma tatuagem', out: [{ text: 'Fiz uma tatuagem de águia nas costas. Me sinto jovem de novo.', fx: { felicidade: 5, aparencia: 1 } }] },
      { t: 'Largar tudo e vender artesanato', cond: { job: true }, out: [{ text: 'Larguei o emprego para vender pulseiras na praia. Estou em paz.', fx: { demitido: true, felicidade: 10 } }] },
      { t: 'Fazer terapia', req: { dinheiro: 800 }, out: [{ text: 'Comecei terapia e entendi muita coisa sobre mim.', fx: { dinheiro: -800, felicidade: 6, inteligencia: 2 } }] },
      { t: 'Aceitar a idade', out: [{ text: 'Aceitei a idade com sabedoria. A vida segue.', fx: { felicidade: 2, karma: 1 } }] }
    ] },

  { id: 'ad_maratona', min: 20, max: 55,
    text: ['Um amigo me desafiou a correr uma maratona.'],
    choices: [
      { t: 'Treinar e correr', out: [
        { w: 2, b: { saude: 1.5 }, text: 'Completei uma maratona! Chorei na linha de chegada.', fx: { saude: 6, felicidade: 7 } },
        { w: 1, text: 'Desisti no quilômetro 12 e voltei de táxi.', fx: { saude: 1, felicidade: -3 } }] },
      { t: 'Recusar', out: [{ text: 'Recusei o desafio. Minha maratona é de séries.', fx: {} }] }
    ] },

  { id: 'ad_vizinho_festa', min: 18, max: 59,
    text: ['O vizinho dá festa toda madrugada.'],
    choices: [
      { t: 'Reclamar educadamente', out: [
        { w: 1, b: { karma: 1 }, text: 'Conversei com o vizinho e ele baixou o volume. Milagre!', fx: { felicidade: 3 } },
        { w: 1, text: 'Reclamei e o vizinho aumentou o volume.', fx: { felicidade: -4 } }] },
      { t: 'Chamar a polícia', out: [{ text: 'Chamei a polícia por causa do barulho. O prédio agora me odeia.', fx: { felicidade: 1, karma: -1 } }] },
      { t: 'Entrar na festa', out: [{ text: 'Entrei na festa do vizinho e fiz amizade com {novo.n}.', fx: { felicidade: 6, saude: -2, novoAmigo: true } }] }
    ] },

  { id: 'ad_investimento', min: 22, max: 70, cond: { stat: { dinheiro: [3000, 1e15] } },
    text: ['Um conhecido ofereceu um investimento "imperdível" que rende 10% ao mês.'],
    choices: [
      { t: 'Investir um pouco', out: [
        { w: 1, text: 'Investi um pouco e tive lucro. Sorte de principiante.', fx: { dinheiroPct: 12 } },
        { w: 2, text: 'Investi um pouco e o "investimento" sumiu do mapa.', fx: { dinheiroPct: -12, felicidade: -4 } }] },
      { t: 'Investir tudo', out: [
        { w: 1, text: 'Apostei tudo no investimento e quase dobrei meu dinheiro!', fx: { dinheiroPct: 70, felicidade: 8 } },
        { w: 4, text: 'Apostei tudo numa pirâmide financeira. Perdi quase tudo.', fx: { dinheiroPct: -60, felicidade: -12 } }] },
      { t: 'Recusar', out: [{ text: 'Recusei o investimento milagroso. Bom senso venceu.', fx: { inteligencia: 1 } }] }
    ] },

  { id: 'ad_acoes', min: 22, max: 75, cond: { stat: { dinheiro: [5000, 1e15] } },
    text: ['As ações de uma empresa de tecnologia estão subindo sem parar.'],
    choices: [
      { t: 'Comprar ações', out: [
        { w: 1, b: { inteligencia: 1 }, text: 'Comprei ações na hora certa e lucrei bem.', fx: { dinheiroPct: 20, felicidade: 4 } },
        { w: 1, text: 'Comprei ações no topo. Caíram 30% na semana seguinte.', fx: { dinheiroPct: -10, felicidade: -4 } }] },
      { t: 'Ficar na poupança', out: [{ text: 'Deixei o dinheiro quietinho rendendo pouco.', fx: { dinheiroPct: 2 } }] }
    ] },

  { id: 'ad_assalto_casa', min: 25, max: 80, w: 0.3, cond: { casa: true },
    text: ['Minha casa foi assaltada! Levaram a TV e minha paz.', 'Arrombaram minha casa enquanto eu viajava.'],
    fx: { dinheiro: -1500, felicidade: -6 } },

  { id: 'ad_carro_quebrou', min: 18, max: 85, cond: { carro: true },
    text: ['Meu carro quebrou no meio da estrada.'],
    choices: [
      { t: 'Chamar o guincho', out: [{ text: 'Chamei o guincho e paguei {valor} pelo conserto.', fx: { dinheiro: -400, felicidade: -2 } }] },
      { t: 'Consertar sozinh{o}', out: [
        { w: 1, b: { inteligencia: 1 }, text: 'Consertei o carro sozinh{o} com um clipe e fita adesiva!', fx: { felicidade: 5, inteligencia: 1 } },
        { w: 1, text: 'Tentei consertar e piorei tudo. O conserto saiu {valor}.', fx: { dinheiro: -900, felicidade: -4 } }] }
    ] },

  { id: 'ad_multa', min: 18, max: 85, cond: { carro: true },
    text: ['Levei uma multa por estacionar em lugar proibido. Paguei {valor}.', 'Um radar me pegou a 20 km/h acima do limite. Multa de {valor}.'],
    fx: { dinheiro: -150, felicidade: -2 } },

  { id: 'ad_premio', min: 18, max: 64, w: 0.6, cond: { job: true, notSpecial: true },
    text: ['Ganhei o prêmio de funcionári{o} do ano e um bônus de {valor}!'],
    fx: { dinheiro: [500, 2500], desempenho: 10, felicidade: 6 } },

  { id: 'ad_concurso', min: 20, max: 45, cond: { edu: 'medio', noflag: 'servidor' },
    text: ['Abriu um concurso público com estabilidade e bom salário.'],
    choices: [
      { t: 'Estudar e fazer a prova', out: [
        { w: 1, b: { inteligencia: 2 }, text: 'Passei no concurso público! Vida de servidor me aguarda.', fx: { especial: 'empregoPublico', felicidade: 10 } },
        { w: 2, text: 'Estudei muito, mas não passei no concurso. Fica para a próxima.', fx: { inteligencia: 2, felicidade: -3 } }] },
      { t: 'Ignorar', out: [{ text: 'Deixei o concurso passar.', fx: {} }] }
    ] },

  { id: 'ad_sangue', min: 18, max: 60,
    text: ['Está rolando uma campanha de doação de sangue.'],
    choices: [
      { t: 'Doar', out: [{ text: 'Doei sangue e ganhei um suco e um biscoito. Salvei vidas!', fx: { karma: 4, felicidade: 2 } }] },
      { t: 'Medo de agulha', out: [{ text: 'Passei longe da doação de sangue. Agulha não é comigo.', fx: {} }] }
    ] },

  { id: 'ad_pedinte', min: 18, max: 90,
    text: ['Uma pessoa em situação de rua pediu ajuda.'],
    choices: [
      { t: 'Dar dinheiro', out: [{ text: 'Dei {valor} para uma pessoa que precisava.', fx: { dinheiro: -20, karma: 3 } }] },
      { t: 'Pagar um lanche', out: [{ text: 'Paguei um lanche e conversamos um pouco. Ganhei o dia.', fx: { dinheiro: -10, karma: 4, felicidade: 2 } }] },
      { t: 'Ignorar', out: [{ text: 'Passei reto fingindo falar no celular.', fx: { karma: -1 } }] }
    ] },

  { id: 'ad_ex', min: 20, max: 70, cond: { solteiro: true },
    text: ['{^ex} mandou mensagem: "oi, sumid{o}".'],
    choices: [
      { t: 'Responder', out: [
        { w: 1, text: 'Respondi {ex.n} e voltamos a namorar!', fx: { reatar: 'ex', felicidade: 6 } },
        { w: 1, text: 'Respondi {ex.n} e lembrei por que terminamos.', fx: { felicidade: -3 } }] },
      { t: 'Bloquear', out: [{ text: 'Bloqueei {ex.n}. Página virada.', fx: { felicidade: 2 } }] }
    ] },

  { id: 'ad_suspeita', min: 18, max: 75, w: 0.5,
    text: ['{^parceiro} anda trocando mensagens suspeitas no celular.'],
    choices: [
      { t: 'Confrontar', out: [
        { w: 1, text: 'Confrontei {parceiro.n}. Era só um grupo de receitas de bolo.', fx: { rel: { who: 'parceiro', d: 2 }, felicidade: 2 } },
        { w: 1, text: 'Confrontei {parceiro.n} e descobri uma traição. Acabou.', fx: { terminar: 'parceiro', felicidade: -12 } }] },
      { t: 'Fingir que não viu', out: [{ text: 'Fingi que não vi nada. A dúvida me corrói.', fx: { felicidade: -4 } }] },
      { t: 'Contratar detetive', req: { dinheiro: 800 }, out: [
        { w: 1, text: 'O detetive descobriu que {parceiro.n} estava planejando uma festa surpresa para mim!', fx: { dinheiro: -800, felicidade: 5 } },
        { w: 1, text: 'O detetive confirmou a traição. Terminei com {parceiro.n}.', fx: { dinheiro: -800, terminar: 'parceiro', felicidade: -10 } }] }
    ] },

  { id: 'ad_tentacao', min: 18, max: 70, w: 0.5,
    text: ['{crush} está dando em cima de mim, mesmo sabendo do meu relacionamento.'],
    choices: [
      { t: 'Trair', out: [
        { w: 1, text: 'Traí {parceiro.n} com {crush} e fui descobert{o}. Fim de relacionamento.', fx: { terminar: 'parceiro', karma: -10, felicidade: -8 } },
        { w: 1, text: 'Traí {parceiro.n} e ninguém descobriu. A culpa pesa.', fx: { karma: -10, felicidade: -2 } }] },
      { t: 'Ser fiel', out: [{ text: 'Cortei {crush} na hora. Sou fiel a {parceiro.n}.', fx: { karma: 3, rel: { who: 'parceiro', d: 4 } } }] }
    ] },

  { id: 'ad_viagem_trabalho', min: 20, max: 64, cond: { job: true },
    text: ['Surgiu uma viagem de trabalho para outra cidade.'],
    choices: [
      { t: 'Ir', out: [{ text: 'Viajei a trabalho e fechei um ótimo negócio.', fx: { desempenho: 6, felicidade: 2 } }] },
      { t: 'Mandar outra pessoa', out: [{ text: 'Pedi para outra pessoa ir no meu lugar.', fx: { desempenho: -4 } }] }
    ] },

  { id: 'ad_burnout', min: 22, max: 64, cond: { job: true },
    text: ['Estou exaust{o}. O trabalho está me consumindo.'],
    choices: [
      { t: 'Tirar férias', req: { dinheiro: 500 }, out: [{ text: 'Tirei férias e voltei renovad{o}.', fx: { felicidade: 6, saude: 2, desempenho: -2, dinheiro: -500 } }] },
      { t: 'Pedir demissão', out: [{ text: 'Pedi demissão. Saúde mental em primeiro lugar.', fx: { demitido: true, felicidade: 5 } }] },
      { t: 'Aguentar firme', out: [
        { w: 2, text: 'Aguentei firme. Meu chefe notou, mas meu corpo também.', fx: { desempenho: 6, saude: -5, felicidade: -5 } },
        { w: 1, text: 'Aguentei firme até o corpo pedir socorro: fui diagnosticad{o} com ansiedade.', fx: { doenca: 'ansiedade', desempenho: 3 } }] }
    ] },

  { id: 'ad_bolao', min: 18, max: 80,
    text: ['O pessoal do bairro está fazendo um bolão da loteria.'],
    choices: [
      { t: 'Entrar no bolão', out: [
        { w: 1, text: 'O BOLÃO GANHOU! Minha parte foi {valor}!', fx: { dinheiro: [40000, 250000], felicidade: 20 } },
        { w: 30, text: 'Entrei no bolão. Não acertamos nem um número.', fx: { dinheiro: -20 } }] },
      { t: 'Ficar de fora', out: [
        { w: 1, text: 'Fiquei de fora e o bolão ganhou. Estou inconsolável.', fx: { felicidade: -12 } },
        { w: 20, text: 'Fiquei de fora do bolão. Ninguém ganhou nada mesmo.', fx: {} }] }
    ] },

  { id: 'ad_carteira', min: 18, max: 90,
    text: ['Achei uma carteira na rua com dinheiro e documentos.'],
    choices: [
      { t: 'Devolver', out: [
        { w: 1, text: 'Devolvi a carteira e o dono me deu {valor} de recompensa.', fx: { karma: 6, dinheiro: [50, 300] } },
        { w: 1, text: 'Devolvi a carteira. O dono só disse "valeu".', fx: { karma: 6 } }] },
      { t: 'Ficar com o dinheiro', out: [{ text: 'Fiquei com {valor} da carteira e joguei os documentos no correio.', fx: { dinheiro: [50, 400], karma: -8 } }] }
    ] },

  { id: 'ad_mae_doente', min: 22, max: 70,
    text: ['{^mae} ficou doente e precisa de cuidados.'],
    choices: [
      { t: 'Cuidar pessoalmente', out: [{ text: 'Cuidei de {mae.n} pessoalmente. Foi cansativo, mas nos aproximou.', fx: { rel: { who: 'mae', d: 12 }, felicidade: -3, desempenho: -3, karma: 3 } }] },
      { t: 'Pagar uma cuidadora', req: { dinheiro: 3000 }, out: [{ text: 'Contratei uma cuidadora para {mae.n}.', fx: { dinheiro: -3000, rel: { who: 'mae', d: 4 } } }] },
      { t: 'Deixar com outra pessoa', out: [{ text: 'Deixei os cuidados com outros parentes. {^mae} ficou magoada.', fx: { rel: { who: 'mae', d: -10 }, karma: -2 } }] }
    ] },

  { id: 'ad_pai_conselho', min: 18, max: 45,
    text: ['{^pai} quer me dar conselhos financeiros.'],
    choices: [
      { t: 'Ouvir', out: [{ text: 'Ouvi os conselhos de {pai.n}. Alguns eram ótimos, outros dos anos 80.', fx: { inteligencia: 2, rel: { who: 'pai', d: 5 } } }] },
      { t: 'Revirar os olhos', out: [{ text: 'Revirei os olhos para os conselhos de {pai.n}.', fx: { rel: { who: 'pai', d: -4 } } }] }
    ] },

  { id: 'ad_curso_online', min: 18, max: 70,
    text: ['Vi um anúncio de um curso online de oratória.'],
    choices: [
      { t: 'Fazer o curso', req: { dinheiro: 200 }, out: [{ text: 'Fiz o curso de oratória. Agora falo em público sem tremer.', fx: { dinheiro: -200, inteligencia: 3, aparencia: 1 } }] },
      { t: 'Comprar e nunca assistir', req: { dinheiro: 200 }, out: [{ text: 'Comprei o curso e nunca assisti. Clássico.', fx: { dinheiro: -200, felicidade: -1 } }] },
      { t: 'Ignorar', out: [{ text: 'Ignorei o anúncio.', fx: {} }] }
    ] },

  { id: 'ad_peso', min: 20, max: 65,
    text: ['Ganhei uns quilinhos nos últimos meses.'],
    choices: [
      { t: 'Dieta e exercício', out: [{ text: 'Fiz dieta e exercício e me sinto ótim{o}.', fx: { saude: 4, aparencia: 3, felicidade: -1 } }] },
      { t: 'Assumir as curvas', out: [{ text: 'Assumi minhas curvas com orgulho.', fx: { felicidade: 4 } }] },
      { t: 'Remédio milagroso', req: { dinheiro: 100 }, out: [
        { w: 1, text: 'Tomei um remédio milagroso da internet e passei mal por uma semana.', fx: { saude: -6, dinheiro: -100 } },
        { w: 1, text: 'O remédio milagroso era só chá de boldo caro.', fx: { dinheiro: -100 } }] }
    ] },

  { id: 'ad_reality', min: 18, max: 35, once: true, w: 0.4, cond: { stat: { aparencia: [60, 100] } },
    text: ['Um reality show de confinamento me convidou para participar!'],
    choices: [
      { t: 'Participar', out: [
        { w: 1, b: { aparencia: 1, felicidade: 0.5 }, text: 'Fui finalista do reality show! Saí famos{o} e com {valor} no bolso.', fx: { fama: 25, felicidade: 8, dinheiro: [5000, 50000] } },
        { w: 2, text: 'Fui eliminad{o} na primeira semana do reality. Ganhei um meme.', fx: { fama: 6, felicidade: -5 } }] },
      { t: 'Recusar', out: [{ text: 'Recusei o reality. Minha privacidade vale mais.', fx: {} }] }
    ] },

  { id: 'ad_negocio', min: 24, max: 60, cond: { stat: { dinheiro: [8000, 1e15] }, noflag: 'negocio' },
    text: ['Tive uma ideia de negócio: um food truck de tapioca gourmet.'],
    choices: [
      { t: 'Investir', req: { dinheiro: 8000 }, out: [
        { w: 1, b: { inteligencia: 1 }, text: 'Meu food truck virou febre na cidade! Lucrei {valor}.', fx: { dinheiro: [15000, 60000], felicidade: 8, flag: 'negocio' } },
        { w: 1, text: 'Meu food truck faliu em seis meses. Perdi {valor}.', fx: { dinheiro: -8000, felicidade: -8 } }] },
      { t: 'Deixar a ideia de lado', out: [{ text: 'Guardei a ideia do food truck na gaveta.', fx: {} }] }
    ] },

  { id: 'ad_feira_adocao', min: 20, max: 75,
    text: ['Passei por uma feira de adoção de animais.'],
    choices: [
      { t: 'Adotar um cachorro', out: [{ text: 'Adotei {novo.n}, um cachorro que me escolheu primeiro.', fx: { novoPet: 'cachorro', karma: 3, felicidade: 6 } }] },
      { t: 'Adotar um gato', out: [{ text: 'Adotei {novo.n}, um gato que me ignora com muito carinho.', fx: { novoPet: 'gato', karma: 3, felicidade: 6 } }] },
      { t: 'Só olhar', out: [{ text: 'Só fiz carinho nos bichinhos e fui embora com o coração apertado.', fx: { felicidade: -1 } }] }
    ] },

  { id: 'ad_festa_surpresa', min: 18, max: 80,
    text: ['Meus amigos fizeram uma festa surpresa de aniversário para mim!', '{^amigo} organizou um churrasco surpresa no meu aniversário.'],
    fx: { felicidade: 8, rel: { who: 'amigo', d: 5 } } },

  { id: 'ad_mudar_cidade', min: 22, max: 55, w: 0.3,
    text: ['Surgiu uma oportunidade de recomeçar em outra cidade.'],
    choices: [
      { t: 'Mudar', out: [{ text: 'Fiz as malas e me mudei para {cidade}. Vida nova!', fx: { especial: 'mudarCidade', felicidade: 5 } }] },
      { t: 'Ficar', out: [{ text: 'Decidi ficar onde estou.', fx: {} }] }
    ] },

  { id: 'ad_acidente', min: 18, max: 85, w: 0.3, cond: { carro: true },
    out: [
      { w: 2, text: 'Bati o carro num poste. Só o orgulho (e o para-choque) saiu ferido.', fx: { dinheiro: -1000, felicidade: -3 } },
      { w: 1, text: 'Sofri um acidente de carro e passei semanas no hospital.', fx: { saude: -20, felicidade: -6 } }] },

  { id: 'ad_hobby', min: 20, max: 70,
    text: ['Quero começar um hobby novo.'],
    choices: [
      { t: 'Jardinagem', out: [{ text: 'Comecei a cuidar de plantas. Já tenho 40 vasos.', fx: { felicidade: 4, saude: 1 } }] },
      { t: 'Aulas de dança', out: [{ text: 'Entrei na aula de dança e fiz amizade com {novo.n}.', fx: { felicidade: 4, aparencia: 2, novoAmigo: true } }] },
      { t: 'Cerâmica', out: [{ text: 'Fiz aulas de cerâmica. Meus vasos são tortos, mas são meus.', fx: { felicidade: 4, inteligencia: 1 } }] },
      { t: 'Videogame', out: [{ text: 'Voltei a jogar videogame e zerei três jogos.', fx: { felicidade: 3 } }] }
    ] },

  { id: 'ad_cansaco', min: 30, max: 59,
    text: ['Ando sentindo um cansaço estranho.'],
    choices: [
      { t: 'Ir ao médico', out: [
        { w: 2, text: 'Fui ao médico: era só estresse. Ganhei uma receita de "dormir mais".', fx: { saude: 2 } },
        { w: 1, text: 'O médico descobriu pressão alta logo no começo. Já estou tratando.', fx: { doenca: 'hipertensao' } }] },
      { t: 'Ignorar', out: [
        { w: 2, text: 'Ignorei o cansaço e passou sozinho.', fx: {} },
        { w: 1, text: 'Ignorei o cansaço e acabei descobrindo uma doença mais tarde.', fx: { doenca: 'aleatoria' } }] }
    ] },

  { id: 'ad_opiniao', min: 20, max: 64, cond: { job: true },
    text: ['Meu chefe pediu minha opinião sincera sobre um projeto dele que é bem ruim.'],
    choices: [
      { t: 'Ser honest{o}', out: [
        { w: 1, b: { inteligencia: 1 }, text: 'Fui honest{o} com jeito e o chefe agradeceu a sinceridade.', fx: { desempenho: 8 } },
        { w: 1, text: 'Fui honest{o} e o chefe ficou ofendido.', fx: { desempenho: -6 } }] },
      { t: 'Elogiar', out: [{ text: 'Elogiei o projeto ruim. O chefe sorriu.', fx: { desempenho: 2, karma: -1 } }] }
    ] },

  { id: 'ad_filho_casa', min: 40, max: 90, cond: { filhoAdulto: true },
    text: ['{^filho} anunciou que vai se casar!'],
    choices: [
      { t: 'Pagar a festa', req: { dinheiro: 5000 }, out: [{ text: 'Paguei a festa de casamento de {filho.n}. Dancei até as 4 da manhã.', fx: { dinheiro: -5000, rel: { who: 'filho', d: 10 }, felicidade: 6 } }] },
      { t: 'Dar um presente simbólico', out: [{ text: 'Dei um jogo de panelas de presente para {filho.n}.', fx: { rel: { who: 'filho', d: 3 }, felicidade: 3 } }] },
      { t: 'Não aprovo!', out: [{ text: 'Disse que não aprovo o casamento de {filho.n}. Clima péssimo na família.', fx: { rel: { who: 'filho', d: -15 } } }] }
    ] },

  { id: 'ad_enchente', min: 18, max: 90, w: 0.2,
    text: ['Uma enchente invadiu meu bairro. Perdi alguns móveis.', 'Uma tempestade destelhou parte da minha casa.'],
    fx: { dinheiro: -2000, felicidade: -5 } },

  { id: 'ad_autografo', min: 18, max: 90, cond: { fama: 30 },
    text: ['Fui reconhecid{o} no supermercado e me pediram autógrafo.', 'Um grupo de fãs me cercou na rua pedindo selfie.'],
    fx: { felicidade: 4, fama: 2 } },

  { id: 'ad_patrulha', min: 18, max: 64, cond: { jobSpecial: 'policial' },
    text: ['Durante a patrulha, vi um suspeito correndo com uma bolsa.'],
    choices: [
      { t: 'Perseguir', out: [
        { w: 2, b: { saude: 1 }, text: 'Persegui e prendi o ladrão de bolsas. A vítima me abraçou.', fx: { desempenho: 10, karma: 3, fama: 1 } },
        { w: 1, text: 'Persegui o suspeito e torci o tornozelo pulando um muro.', fx: { saude: -6, desempenho: 2 } }] },
      { t: 'Pedir reforço', out: [{ text: 'Pedi reforço e a equipe pegou o suspeito.', fx: { desempenho: 3 } }] }
    ] },

  { id: 'ad_cirurgia_emergencia', min: 24, max: 70, cond: { jobSpecial: 'medico' },
    text: ['Chegou uma cirurgia de emergência no meu plantão.'],
    choices: [
      { t: 'Operar', out: [
        { w: 2, b: { inteligencia: 1.5 }, text: 'Operei e salvei a vida do paciente. Dia histórico.', fx: { desempenho: 12, karma: 4, fama: 2, felicidade: 5 } },
        { w: 1, text: 'A cirurgia teve complicações. O paciente sobreviveu, mas eu fiquei abalad{o}.', fx: { desempenho: -6, felicidade: -6 } }] },
      { t: 'Chamar o chefe', out: [{ text: 'Chamei o chefe de cirurgia para assumir.', fx: { desempenho: -2 } }] }
    ] },

  { id: 'ad_final', min: 16, max: 40, cond: { jobSpecial: 'atleta' },
    text: ['Chegou a grande final do campeonato!'],
    choices: [
      { t: 'Dar tudo', out: [
        { w: 1, b: { saude: 1.5 }, text: 'Fui decisiv{o} na final e conquistamos o título! Prêmio de {valor}.', fx: { fama: 10, desempenho: 10, dinheiro: [5000, 30000], felicidade: 10 } },
        { w: 1, text: 'Perdemos a final nos acréscimos. Chorei no vestiário.', fx: { felicidade: -6, desempenho: 2 } }] },
      { t: 'Poupar o corpo', out: [{ text: 'Joguei com cautela para não me lesionar. A torcida vaiou.', fx: { desempenho: -5, saude: 2 } }] }
    ] },

  { id: 'ad_show', min: 14, max: 80, cond: { jobSpecial: 'musico' },
    text: ['Fui convidad{o} para abrir o show de uma banda famosa.'],
    choices: [
      { t: 'Aceitar', out: [
        { w: 1, b: { aparencia: 0.5, felicidade: 0.5 }, text: 'Abri o show e o público cantou junto! Ganhei muitos fãs.', fx: { fama: 8, desempenho: 8, felicidade: 8 } },
        { w: 1, text: 'O microfone falhou no meu show de abertura. Que pesadelo.', fx: { felicidade: -5, fama: 1 } }] },
      { t: 'Recusar', out: [{ text: 'Recusei abrir o show. Não me senti pront{o}.', fx: {} }] }
    ] },

  { id: 'ad_filme_trash', min: 10, max: 80, cond: { jobSpecial: 'ator' },
    text: ['Um diretor quer me escalar para um filme de terror de baixo orçamento.'],
    choices: [
      { t: 'Aceitar', out: [
        { w: 1, text: 'O filme de terror trash virou cult! Ganhei {valor} e muitos fãs.', fx: { fama: 8, dinheiro: [2000, 15000], desempenho: 6 } },
        { w: 1, text: 'O filme de terror foi tão ruim que virou piada. Mas pagou {valor}.', fx: { fama: 2, dinheiro: [1000, 5000] } }] },
      { t: 'Recusar', out: [{ text: 'Recusei o filme de terror. Tenho uma reputação a zelar.', fx: {} }] }
    ] },

  { id: 'ad_escandalo', min: 21, max: 90, cond: { jobSpecial: 'politico' },
    text: ['Um jornalista descobriu que usei o carro oficial para ir à praia.'],
    choices: [
      { t: 'Pedir desculpas', out: [{ text: 'Pedi desculpas publicamente e devolvi o valor da gasolina.', fx: { karma: 2, fama: -2, desempenho: 2 } }] },
      { t: 'Negar tudo', out: [
        { w: 1, text: 'Neguei tudo e o assunto morreu em uma semana.', fx: { karma: -3 } },
        { w: 1, text: 'Neguei tudo, mas apareceu uma foto minha de boia de flamingo.', fx: { karma: -3, desempenho: -10, fama: 3 } }] },
      { t: 'Culpar o assessor', out: [{ text: 'Culpei o assessor. Ele pediu demissão e escreveu um livro sobre mim.', fx: { karma: -5, desempenho: -3 } }] }
    ] },

  { id: 'ad_amigo_dinheiro', min: 20, max: 80,
    text: ['{^amigo} pediu {valor} emprestado "até o fim do mês".'],
    vars: { valor: 300 },
    choices: [
      { t: 'Emprestar', req: { dinheiro: 300 }, out: [
        { w: 1, text: '{^amigo} me pagou certinho. Amizade de verdade.', fx: { rel: { who: 'amigo', d: 6 }, karma: 2 } },
        { w: 1, text: 'Emprestei dinheiro para {amigo.n} e nunca mais vi a cor dele.', fx: { dinheiro: -300, rel: { who: 'amigo', d: -5 }, felicidade: -3 } }] },
      { t: 'Recusar', out: [{ text: 'Recusei o empréstimo para {amigo.n}. Ficou um climão.', fx: { rel: { who: 'amigo', d: -6 } } }] }
    ] },

  { id: 'ad_aumento_aluguel', min: 20, max: 80, cond: { casa: false, flag: 'saiuDeCasa' },
    text: ['O dono do apartamento avisou que vai aumentar o aluguel.'],
    choices: [
      { t: 'Negociar', out: [
        { w: 1, b: { inteligencia: 1 }, text: 'Negociei e o aumento do aluguel foi bem menor.', fx: { felicidade: 2 } },
        { w: 1, text: 'Tentei negociar, mas o aluguel subiu mesmo. Paguei {valor} a mais.', fx: { dinheiro: -600, felicidade: -2 } }] },
      { t: 'Aceitar', out: [{ text: 'Aceitei o aumento do aluguel. Paguei {valor} a mais no ano.', fx: { dinheiro: -600 } }] }
    ] }
);

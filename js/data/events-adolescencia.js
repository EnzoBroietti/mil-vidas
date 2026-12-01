/* =========================================================================
   Mil Vidas — data/events-adolescencia.js  (13 a 17 anos)
   Formato documentado em events-bebe.js.
   ========================================================================= */
window.MV = window.MV || {};
MV.data = MV.data || {};
MV.data.events = MV.data.events || [];

MV.data.events.push(
  { id: 'ado_primeiro_beijo', min: 13, max: 17, once: true, cond: { solteiro: true },
    text: ['Numa festa, {crush} está claramente a fim de mim.', '{crush} sentou do meu lado no cinema e segurou minha mão.'],
    choices: [
      { t: 'Beijar', out: [
        { w: 3, b: { aparencia: 0.5 }, text: 'Dei meu primeiro beijo com {crush}. Foi desajeitado, mas inesquecível.', fx: { felicidade: 8 } },
        { w: 1, text: 'No meu primeiro beijo bati os dentes nos de {crush}. Constrangedor.', fx: { felicidade: -2 } }] },
      { t: 'Pedir em namoro', out: [
        { w: 1, b: { aparencia: 1 }, text: 'Pedi {crush} em namoro e ouvi um "sim"!', fx: { felicidade: 10, novoParceiro: true } },
        { w: 1, text: 'Pedi {crush} em namoro e ouvi um "vamos ser só amigos".', fx: { felicidade: -6 } }] },
      { t: 'Fugir de vergonha', out: [{ text: 'Fugi de vergonha e me escondi no banheiro da festa.', fx: { felicidade: -2 } }] }
    ] },

  { id: 'ado_espinhas', min: 13, max: 16, once: true, w: 0.6,
    text: ['Minha cara virou um mapa de espinhas. Justo na semana da foto da turma.', 'A adolescência chegou com tudo: espinhas, voz desafinada e mau humor.'],
    fx: { doenca: 'acne', aparencia: -3 } },

  { id: 'ado_festa', min: 14, max: 17,
    text: ['Vai rolar a festa do ano, mas meus pais proibiram.', 'Todo mundo vai para uma festa hoje, menos eu (segundo meus pais).'],
    choices: [
      { t: 'Fugir pela janela', out: [
        { w: 1, text: 'Fugi pela janela e fui à festa do ano. Valeu cada segundo.', fx: { felicidade: 8, karma: -2 } },
        { w: 1, text: 'Fui peg{o} pulando a janela de volta. Castigo de dois meses.', fx: { felicidade: -5, rel: [{ who: 'mae', d: -8 }, { who: 'pai', d: -8 }] } }] },
      { t: 'Ficar em casa', out: [{ text: 'Fiquei em casa vendo as fotos da festa nas redes sociais.', fx: { felicidade: -3, rel: [{ who: 'mae', d: 3 }, { who: 'pai', d: 3 }] } }] },
      { t: 'Negociar com argumentos', out: [
        { w: 1, b: { inteligencia: 1 }, text: 'Negociei com meus pais e consegui ir à festa até meia-noite.', fx: { felicidade: 6, inteligencia: 1 } },
        { w: 1, text: 'Negociei por uma hora. A resposta continuou sendo "não".', fx: { felicidade: -2 } }] }
    ] },

  { id: 'ado_provas', min: 13, max: 17, cond: { escola: true },
    text: ['Semana de provas finais!', 'As provas bimestrais começam amanhã.'],
    choices: [
      { t: 'Virar noites estudando', out: [{ text: 'Virei noites estudando para as provas. Fui bem, mas pareço um zumbi.', fx: { nota: 8, inteligencia: 3, saude: -3 } }] },
      { t: 'Estudar normalmente', out: [{ text: 'Estudei no meu ritmo e fui razoavelmente bem.', fx: { nota: 4, inteligencia: 1 } }] },
      { t: 'Comprar as respostas', req: { dinheiro: 30 }, out: [
        { w: 2, text: 'Comprei as respostas de um veterano e gabaritei. Ninguém desconfiou.', fx: { dinheiro: -30, nota: 8, karma: -5 } },
        { w: 1, text: 'Comprei as respostas, mas eram da prova errada. Tirei zero.', fx: { dinheiro: -30, nota: -12, karma: -3 } },
        { w: 1, text: 'Fui peg{o} com as respostas compradas e levei suspensão.', fx: { dinheiro: -30, nota: -15, karma: -4, rel: { who: 'mae', d: -6 } } }] }
    ] },

  { id: 'ado_bebida', min: 14, max: 17,
    text: ['Me ofereceram bebida alcoólica numa festa.', 'Um amigo apareceu com uma garrafa escondida na mochila.'],
    choices: [
      { t: 'Aceitar', out: [
        { w: 2, text: 'Bebi demais e vomitei no tênis de alguém. Que vergonha.', fx: { saude: -4, felicidade: -2 } },
        { w: 1, text: 'Bebi um pouco e dancei a noite toda.', fx: { felicidade: 3, saude: -2 } }] },
      { t: 'Recusar', out: [{ text: 'Recusei a bebida. Acordei no dia seguinte inteir{o} e sem dor de cabeça.', fx: { saude: 1, karma: 1 } }] },
      { t: 'Fingir que bebe', out: [{ text: 'Passei a festa toda com refrigerante no copo fingindo que era outra coisa.', fx: { felicidade: 2 } }] }
    ] },

  { id: 'ado_vape', min: 13, max: 17,
    text: ['Um colega me ofereceu um cigarro eletrônico com sabor de melancia.'],
    choices: [
      { t: 'Experimentar', out: [{ text: 'Experimentei o cigarro eletrônico. Tossi igual a um trator.', fx: { saude: -5, felicidade: 1, flag: 'fumante' } }] },
      { t: 'Recusar', out: [{ text: 'Recusei o cigarro eletrônico. Meus pulmões agradecem.', fx: { saude: 1 } }] }
    ] },

  { id: 'ado_tatuagem', min: 16, max: 17,
    text: ['Quero muito fazer uma tatuagem.'],
    choices: [
      { t: 'Fazer escondido', req: { dinheiro: 60 }, out: [
        { w: 2, text: 'Fiz uma tatuagem escondid{o}. Ficou linda, mas meus pais descobriram.', fx: { dinheiro: -60, aparencia: 3, felicidade: 4, rel: [{ who: 'mae', d: -5 }, { who: 'pai', d: -5 }] } },
        { w: 1, text: 'Fiz uma tatuagem escrita "Familía" com acento errado.', fx: { dinheiro: -60, aparencia: -3, felicidade: -4 } }] },
      { t: 'Esperar os 18', out: [{ text: 'Decidi esperar até os 18 para fazer a tatuagem.', fx: { inteligencia: 1 } }] }
    ] },

  { id: 'ado_banda', min: 13, max: 17,
    text: ['Meus amigos querem montar uma banda de garagem.'],
    choices: [
      { t: 'Ser vocalista', out: [
        { w: 1, b: { aparencia: 0.5 }, text: 'Virei vocalista da banda de garagem. Já temos três fãs!', fx: { felicidade: 6, fama: 2, flag: 'musical' } },
        { w: 1, text: 'Tentei cantar na banda e descobri que sou desafinad{o}.', fx: { felicidade: -2 } }] },
      { t: 'Tocar bateria', out: [{ text: 'Comecei a tocar bateria na garagem. Os vizinhos fizeram um abaixo-assinado.', fx: { felicidade: 5, flag: 'musical' } }] },
      { t: 'Recusar', out: [{ text: 'Recusei o convite da banda. Prefiro ser fã.', fx: {} }] }
    ] },

  { id: 'ado_viral', min: 13, max: 17, w: 0.6,
    out: [
      { w: 1, text: 'Um vídeo meu dançando viralizou! Milhares de visualizações.', fx: { fama: 6, felicidade: 6 } },
      { w: 1, text: 'Viralizei... como meme. Uma foto minha caindo da cadeira está em todo lugar.', fx: { fama: 4, felicidade: -6 } }] },

  { id: 'ado_crush', min: 13, max: 17, cond: { solteiro: true },
    text: ['Estou apaixonad{o} por {crush}, da outra turma.', 'Não consigo parar de pensar em {crush}.'],
    choices: [
      { t: 'Mandar mensagem', out: [
        { w: 1, b: { aparencia: 1 }, text: '{crush} respondeu minha mensagem com um coração. Estamos namorando!', fx: { felicidade: 10, novoParceiro: true } },
        { w: 1, text: 'Mandei mensagem para {crush} e fiquei no visualizado.', fx: { felicidade: -6 } }] },
      { t: 'Escrever uma carta', out: [
        { w: 1, b: { inteligencia: 0.5, aparencia: 0.5 }, text: 'Escrevi uma carta para {crush} e ganhei um namoro!', fx: { felicidade: 10, novoParceiro: true } },
        { w: 1, text: 'Minha carta para {crush} foi lida em voz alta na sala. Quero sumir.', fx: { felicidade: -8 } }] },
      { t: 'Guardar segredo', out: [{ text: 'Guardei meu amor platônico por {crush} só para mim.', fx: { felicidade: -2 } }] }
    ] },

  { id: 'ado_ciume', min: 14, max: 17,
    text: ['{^namorado} ficou com ciúme de uma amizade minha.'],
    choices: [
      { t: 'Conversar com calma', out: [{ text: 'Conversei com calma e nos entendemos.', fx: { rel: { who: 'namorado', d: 6 } } }] },
      { t: 'Ignorar o ciúme', out: [{ text: 'Ignorei o ciúme e o clima ficou estranho.', fx: { rel: { who: 'namorado', d: -6 } } }] },
      { t: 'Terminar', out: [{ text: 'Terminei com {namorado.n}. Ciúme não dá.', fx: { terminar: 'namorado', felicidade: -4 } }] }
    ] },

  { id: 'ado_ferias_trabalho', min: 14, max: 17,
    text: ['Uma sorveteria do bairro está contratando para o verão.'],
    choices: [
      { t: 'Trabalhar nas férias', out: [{ text: 'Trabalhei nas férias na sorveteria e juntei {valor}.', fx: { dinheiro: [150, 500], felicidade: -1, karma: 1 } }] },
      { t: 'Curtir as férias', out: [{ text: 'Curti as férias dormindo até meio-dia.', fx: { felicidade: 5 } }] }
    ] },

  { id: 'ado_matar_aula', min: 13, max: 17, cond: { escola: true },
    text: ['Meus amigos vão matar aula para ir ao shopping.'],
    choices: [
      { t: 'Ir junto', out: [
        { w: 2, text: 'Matei aula com a galera. Melhor tarde da vida.', fx: { felicidade: 6, nota: -3 } },
        { w: 1, text: 'Matei aula e encontrei minha tia no shopping. Ela contou tudo.', fx: { felicidade: -3, nota: -4, rel: [{ who: 'mae', d: -6 }, { who: 'pai', d: -6 }] } }] },
      { t: 'Ficar na aula', out: [{ text: 'Fiquei na aula. Fui a única pessoa a entender a matéria.', fx: { nota: 3, inteligencia: 1 } }] }
    ] },

  { id: 'ado_defender', min: 13, max: 17, cond: { escola: true },
    text: ['Um grupo está zoando um colega mais novo no corredor.'],
    choices: [
      { t: 'Defender o colega', out: [
        { w: 2, b: { saude: 0.5 }, text: 'Defendi o colega mais novo e ganhei o respeito da escola.', fx: { karma: 5, felicidade: 3 } },
        { w: 1, text: 'Defendi o colega e levei um empurrão, mas faria de novo.', fx: { karma: 5, saude: -3 } }] },
      { t: 'Filmar e postar', out: [{ text: 'Filmei a confusão e postei. Levei suspensão junto com os valentões.', fx: { karma: -6, nota: -6 } }] },
      { t: 'Sair de fininho', out: [{ text: 'Saí de fininho. Fiquei pensando nisso o dia todo.', fx: { karma: -1, felicidade: -1 } }] }
    ] },

  { id: 'ado_olimpiada', min: 13, max: 17, cond: { escola: true },
    text: ['Vai ter olimpíada de matemática.', 'A professora me indicou para a olimpíada de ciências.'],
    choices: [
      { t: 'Participar', out: [
        { w: 1, b: { inteligencia: 2 }, text: 'Ganhei medalha na olimpíada estudantil!', fx: { inteligencia: 3, felicidade: 6, nota: 6, flag: 'medalha' } },
        { w: 2, text: 'Participei da olimpíada, mas não passei da primeira fase.', fx: { inteligencia: 1 } }] },
      { t: 'Não participar', out: [{ text: 'Recusei a olimpíada. Matemática só no horário de aula.', fx: {} }] }
    ] },

  { id: 'ado_cursinho', min: 16, max: 17, once: true, cond: { escola: true },
    text: ['Meus pais querem me colocar num cursinho pré-vestibular.'],
    choices: [
      { t: 'Aceitar', out: [{ text: 'Entrei no cursinho. Minha vida agora é estudar e dormir.', fx: { inteligencia: 4, felicidade: -3, nota: 5, flag: 'cursinho' } }] },
      { t: 'Recusar', out: [{ text: 'Recusei o cursinho. Vou confiar no meu talento.', fx: { felicidade: 2 } }] }
    ] },

  { id: 'ado_visual', min: 13, max: 17,
    text: ['Quero mudar o visual radicalmente.'],
    choices: [
      { t: 'Pintar o cabelo de azul', out: [
        { w: 1, text: 'Pintei o cabelo de azul e fiquei incrível!', fx: { aparencia: 3, felicidade: 4 } },
        { w: 1, text: 'Pintei o cabelo de azul e ficou verde-piscina.', fx: { aparencia: -3, felicidade: -2 } }] },
      { t: 'Corte da moda', req: { dinheiro: 20 }, out: [{ text: 'Fiz o corte de cabelo da moda.', fx: { aparencia: 2, felicidade: 2, dinheiro: -20 } }] },
      { t: 'Continuar igual', out: [{ text: 'Mantive meu visual. Clássic{o}.', fx: {} }] }
    ] },

  { id: 'ado_diario', min: 13, max: 17,
    text: ['Descobri que minha mãe leu minhas mensagens no celular.'],
    choices: [
      { t: 'Brigar', out: [{ text: 'Briguei feio com {mae.n} por mexer no meu celular.', fx: { rel: { who: 'mae', d: -8 }, felicidade: -2 } }] },
      { t: 'Trocar a senha', out: [{ text: 'Troquei a senha do celular para uma de 16 dígitos.', fx: { inteligencia: 1 } }] },
      { t: 'Conversar', out: [{ text: 'Conversei com {mae.n} sobre privacidade e nos entendemos.', fx: { rel: { who: 'mae', d: 5 }, karma: 1 } }] }
    ] },

  { id: 'ado_academia', min: 15, max: 17,
    text: ['Meus amigos começaram a ir à academia.'],
    choices: [
      { t: 'Ir junto', out: [{ text: 'Comecei a ir à academia com meus amigos.', fx: { saude: 4, aparencia: 3 } }] },
      { t: 'Preferir o sofá', out: [{ text: 'Continuei fiel ao sofá.', fx: { felicidade: 1, saude: -1 } }] }
    ] },

  { id: 'ado_intercambio', min: 15, max: 17, once: true, w: 0.4,
    text: ['Surgiu uma chance de fazer intercâmbio de seis meses no exterior.'],
    choices: [
      { t: 'Ir', req: { dinheiro: 3000 }, out: [{ text: 'Fiz intercâmbio! Voltei falando outra língua e com mil histórias.', fx: { dinheiro: -3000, inteligencia: 6, felicidade: 8, flag: 'intercambio' } }] },
      { t: 'Pedir aos pais', out: [
        { w: 1, text: 'Meus pais fizeram um esforço e pagaram meu intercâmbio. Experiência incrível!', fx: { inteligencia: 6, felicidade: 8, flag: 'intercambio', rel: [{ who: 'mae', d: 5 }, { who: 'pai', d: 5 }] } },
        { w: 2, text: 'Meus pais disseram que não tinham dinheiro para o intercâmbio.', fx: { felicidade: -3 } }] },
      { t: 'Ficar', out: [{ text: 'Decidi não fazer o intercâmbio.', fx: {} }] }
    ] },

  { id: 'ado_celular', min: 13, max: 17,
    text: ['Meus pais confiscaram meu celular por causa das notas baixas.'],
    choices: [
      { t: 'Aceitar e estudar', out: [{ text: 'Sem celular, estudei e minhas notas subiram.', fx: { nota: 6, inteligencia: 2 } }] },
      { t: 'Pegar escondido', out: [
        { w: 1, text: 'Peguei o celular escondido à noite e ninguém percebeu.', fx: { felicidade: 3, karma: -1 } },
        { w: 1, text: 'Fui peg{o} com o celular embaixo do cobertor. Mais um mês sem ele.', fx: { felicidade: -4, rel: { who: 'pai', d: -4 } } }] },
      { t: 'Greve de fome', out: [{ text: 'Fiz greve de fome. Durou até o cheiro do jantar.', fx: { felicidade: -1 } }] }
    ] },

  { id: 'ado_15anos', min: 15, max: 15, once: true,
    text: ['Meus 15 anos! Como comemorar?'],
    choices: [
      { t: 'Festança', out: [{ text: 'Tive uma festa de 15 anos inesquecível, com valsa e tudo.', fx: { felicidade: 8, aparencia: 2, rel: { who: 'mae', d: 4 } } }] },
      { t: 'Viagem em família', out: [{ text: 'Comemorei meus 15 anos viajando com a família.', fx: { felicidade: 6, rel: [{ who: 'mae', d: 4 }, { who: 'pai', d: 4 }] } }] },
      { t: 'Pedir o dinheiro', out: [{ text: 'Troquei a festa de 15 anos por {valor} em dinheiro.', fx: { dinheiro: [100, 400], inteligencia: 1 } }] }
    ] },

  { id: 'ado_gremio', min: 14, max: 17, cond: { escola: true },
    text: ['Vai ter eleição para o grêmio estudantil.'],
    choices: [
      { t: 'Me candidatar', out: [
        { w: 1, b: { aparencia: 0.5, karma: 0.5, inteligencia: 0.5 }, text: 'Fui eleit{o} presidente do grêmio estudantil! Prometi máquina de sorvete.', fx: { felicidade: 6, fama: 2, flag: 'gremio' } },
        { w: 1, text: 'Perdi a eleição do grêmio por três votos.', fx: { felicidade: -3 } }] },
      { t: 'Votar nulo', out: [{ text: 'Votei nulo na eleição do grêmio.', fx: {} }] }
    ] },

  { id: 'ado_desafio', min: 13, max: 17,
    text: ['Um desafio perigoso da internet está bombando na escola.'],
    choices: [
      { t: 'Fazer o desafio', out: [
        { w: 1, text: 'Fiz o desafio da internet e fui parar no hospital.', fx: { saude: -10, felicidade: -3 } },
        { w: 1, text: 'Fiz o desafio e ganhei uns seguidores. Minha mãe quase infartou.', fx: { fama: 2, rel: { who: 'mae', d: -5 } } }] },
      { t: 'Ignorar', out: [{ text: 'Ignorei o desafio perigoso. Uso meu cérebro.', fx: { inteligencia: 1 } }] }
    ] },

  { id: 'ado_olheiro', min: 14, max: 17, once: true, cond: { flag: 'esportista' },
    text: ['Um olheiro de um clube grande me viu jogando!'],
    choices: [
      { t: 'Fazer o teste', out: [
        { w: 1, b: { saude: 1.5 }, text: 'Passei no teste do clube! Meu futuro como atleta começa agora.', fx: { felicidade: 8, flag: 'olheiro', saude: 2 } },
        { w: 1, text: 'Fiz o teste, mas o olheiro disse "volte ano que vem".', fx: { felicidade: -3 } }] },
      { t: 'Focar nos estudos', out: [{ text: 'Recusei o teste para focar nos estudos.', fx: { nota: 3 } }] }
    ] },

  { id: 'ado_segredo', min: 13, max: 17,
    text: ['{^amigo} espalhou um segredo meu para a escola inteira.'],
    choices: [
      { t: 'Confrontar', out: [{ text: 'Confrontei {amigo.n}. A amizade estremeceu.', fx: { rel: { who: 'amigo', d: -10 } } }] },
      { t: 'Perdoar', out: [{ text: 'Perdoei {amigo.n}. Todo mundo erra.', fx: { karma: 3, rel: { who: 'amigo', d: -2 } } }] },
      { t: 'Vingança', out: [{ text: 'Espalhei um segredo de {amigo.n} também. Agora somos inimigos.', fx: { karma: -5, rel: { who: 'amigo', d: -25 } } }] }
    ] },

  { id: 'ado_amigo_muda', min: 13, max: 17, w: 0.5,
    text: ['{^amigo} se mudou para outra cidade. Prometemos manter contato.'],
    fx: { remover: 'amigo', felicidade: -4 } },

  { id: 'ado_madrugada', min: 13, max: 17,
    text: ['São quatro da manhã e eu ainda estou jogando online.'],
    choices: [
      { t: 'Só mais uma partida', out: [{ text: 'Joguei até o sol nascer. Dormi na aula de história.', fx: { felicidade: 4, saude: -3, nota: -3 } }] },
      { t: 'Ir dormir', out: [{ text: 'Desliguei o videogame e fui dormir. Que maturidade.', fx: { saude: 2 } }] }
    ] },

  { id: 'ado_voluntario', min: 13, max: 17,
    text: ['A escola organizou um mutirão voluntário num abrigo.'],
    choices: [
      { t: 'Participar', out: [{ text: 'Participei do mutirão voluntário. Saí de lá com o coração quentinho.', fx: { karma: 5, felicidade: 3 } }] },
      { t: 'Inventar desculpa', out: [{ text: 'Inventei uma desculpa para fugir do mutirão.', fx: { karma: -2 } }] }
    ] },

  { id: 'ado_casa_sozinho', min: 14, max: 17,
    text: ['Meus pais viajaram e me deixaram sozinh{o} em casa no fim de semana.'],
    choices: [
      { t: 'Dar uma festa', out: [
        { w: 1, text: 'Dei a festa mais lendária da escola e fiz amizade com {novo.n}.', fx: { felicidade: 8, novoAmigo: true } },
        { w: 1, text: 'Dei uma festa e alguém quebrou a TV. Meus pais voltaram mais cedo.', fx: { felicidade: -5, rel: [{ who: 'mae', d: -10 }, { who: 'pai', d: -10 }] } }] },
      { t: 'Ficar de boa', out: [{ text: 'Fiquei de boa, arrumei a casa e meus pais quase choraram de orgulho.', fx: { rel: [{ who: 'mae', d: 5 }, { who: 'pai', d: 5 }], karma: 1 } }] }
    ] },

  { id: 'ado_dirigir', min: 16, max: 17, once: true,
    text: ['{^pai} vai me ensinar a dirigir no estacionamento do mercado.'],
    choices: [
      { t: 'Dirigir com cuidado', out: [{ text: 'Aprendi o básico de direção com {pai.n}. Foi divertido.', fx: { inteligencia: 1, rel: { who: 'pai', d: 4 } } }] },
      { t: 'Acelerar fundo', out: [{ text: 'Acelerei fundo e atropelei uma fila de carrinhos de compras.', fx: { rel: { who: 'pai', d: -5 }, felicidade: 2 } }] }
    ] },

  { id: 'ado_detox', min: 13, max: 17,
    text: ['O celular diz que passei 9 horas por dia nas redes sociais.'],
    choices: [
      { t: 'Fazer detox digital', out: [{ text: 'Fiz uma semana de detox digital. Descobri que o céu é azul.', fx: { felicidade: -1, inteligencia: 2, saude: 1 } }] },
      { t: 'Continuar rolando a tela', out: [{ text: 'Continuei rolando a tela. Só mais um vídeo...', fx: { felicidade: 1, inteligencia: -1 } }] }
    ] },

  { id: 'ado_profissao', min: 15, max: 17, once: true,
    text: ['A orientadora vocacional perguntou o que quero ser.'],
    choices: [
      { t: 'Médic{o}', out: [{ text: 'Disse que quero ser médic{o}. Comecei a estudar biologia com mais vontade.', fx: { inteligencia: 2 } }] },
      { t: 'Artista', out: [{ text: 'Disse que quero ser artista. A orientadora sorriu nervosa.', fx: { felicidade: 3 } }] },
      { t: 'Rico, de qualquer jeito', out: [{ text: 'Disse que quero ser ric{o}. A orientadora anotou "objetivo claro".', fx: { felicidade: 1 } }] }
    ] },

  { id: 'ado_namoro_termina', min: 14, max: 17, w: 0.6,
    text: ['{^namorado} disse que precisamos conversar...'],
    choices: [
      { t: 'Ouvir', out: [
        { w: 1, text: '{namorado.n} terminou comigo. Ouvi música triste a semana inteira.', fx: { terminar: 'namorado', felicidade: -8 } },
        { w: 1, text: 'Era só para dizer que me ama. Ufa!', fx: { rel: { who: 'namorado', d: 8 }, felicidade: 4 } }] },
      { t: 'Terminar antes', out: [{ text: 'Terminei antes de ouvir o que {namorado.n} tinha a dizer.', fx: { terminar: 'namorado', felicidade: -2, karma: -1 } }] }
    ] },

  { id: 'ado_bico', min: 14, max: 17,
    text: ['Um vizinho ofereceu um bico para lavar o carro dele.'],
    choices: [
      { t: 'Aceitar', out: [{ text: 'Lavei o carro do vizinho e ganhei {valor}.', fx: { dinheiro: [10, 40], karma: 1 } }] },
      { t: 'Cobrar o dobro', out: [
        { w: 1, text: 'Cobrei o dobro e o vizinho aceitou. Ganhei {valor}.', fx: { dinheiro: [30, 80] } },
        { w: 1, text: 'Cobrei o dobro e o vizinho chamou outro adolescente.', fx: { felicidade: -1 } }] }
    ] }
);

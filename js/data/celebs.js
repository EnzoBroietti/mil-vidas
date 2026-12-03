/* =========================================================================
   BitDuda — data/celebs.js
   Pessoas famosas FICTÍCIAS (qualquer semelhança é coincidência).
   Campos: id, n (nome), l (sobrenome), g, nasc (ano de nascimento),
   area (ator | musico | atleta | influencer), scope (br | int),
   t (título; "A/B" = masculino/feminino), flag (país de origem).
   ========================================================================= */
window.MV = window.MV || {};
MV.data = MV.data || {};

MV.data.celebs = [
  // ---- Atores e atrizes do Brasil ----
  { id: 'c01', n: 'Lívia', l: 'Montenegro', g: 'F', nasc: 1988, area: 'ator', scope: 'br', t: 'Atriz de novelas', flag: '🇧🇷' },
  { id: 'c02', n: 'Caio', l: 'Valadares', g: 'M', nasc: 1985, area: 'ator', scope: 'br', t: 'Ator de novelas', flag: '🇧🇷' },
  { id: 'c03', n: 'Marina', l: 'Bittencourt', g: 'F', nasc: 1979, area: 'ator', scope: 'br', t: 'Atriz de cinema', flag: '🇧🇷' },
  { id: 'c04', n: 'Rodrigo', l: 'Castellano', g: 'M', nasc: 1975, area: 'ator', scope: 'br', t: 'Ator de cinema', flag: '🇧🇷' },
  { id: 'c05', n: 'Bianca', l: 'Albuquerque', g: 'F', nasc: 1996, area: 'ator', scope: 'br', t: 'Atriz de séries', flag: '🇧🇷' },
  { id: 'c06', n: 'Thiago', l: 'Serrano', g: 'M', nasc: 1992, area: 'ator', scope: 'br', t: 'Galã de novelas', flag: '🇧🇷' },
  { id: 'c07', n: 'Helena', l: 'Vasconcellos', g: 'F', nasc: 1968, area: 'ator', scope: 'br', t: 'Grande dama do teatro', flag: '🇧🇷' },
  { id: 'c08', n: 'Otávio', l: 'Brandão', g: 'M', nasc: 1962, area: 'ator', scope: 'br', t: 'Ator veterano', flag: '🇧🇷' },
  { id: 'c09', n: 'Yasmin', l: 'Carvalhal', g: 'F', nasc: 2001, area: 'ator', scope: 'br', t: 'Atriz revelação', flag: '🇧🇷' },
  { id: 'c10', n: 'Felipe', l: 'Aragão', g: 'M', nasc: 1999, area: 'ator', scope: 'br', t: 'Ator de comédia', flag: '🇧🇷' },
  // ---- Atores e atrizes internacionais ----
  { id: 'c11', n: 'Madison', l: 'Hale', g: 'F', nasc: 1990, area: 'ator', scope: 'int', t: 'Atriz de Hollywood', flag: '🇺🇸' },
  { id: 'c12', n: 'Jackson', l: 'Reeve', g: 'M', nasc: 1986, area: 'ator', scope: 'int', t: 'Astro de filmes de ação', flag: '🇺🇸' },
  { id: 'c13', n: 'Chloé', l: 'Marchand', g: 'F', nasc: 1993, area: 'ator', scope: 'int', t: 'Atriz de cinema francês', flag: '🇫🇷' },
  { id: 'c14', n: 'Liam', l: 'Calloway', g: 'M', nasc: 1984, area: 'ator', scope: 'int', t: 'Ator britânico premiado', flag: '🇬🇧' },
  { id: 'c15', n: 'Valentina', l: 'Russo', g: 'F', nasc: 1991, area: 'ator', scope: 'int', t: 'Atriz italiana', flag: '🇮🇹' },
  { id: 'c16', n: 'Diego', l: 'Alcántara', g: 'M', nasc: 1988, area: 'ator', scope: 'int', t: 'Ator espanhol', flag: '🇪🇸' },
  { id: 'c17', n: 'Hana', l: 'Sato', g: 'F', nasc: 1995, area: 'ator', scope: 'int', t: 'Atriz japonesa', flag: '🇯🇵' },
  { id: 'c18', n: 'Ethan', l: 'Brooks', g: 'M', nasc: 1999, area: 'ator', scope: 'int', t: 'Astro de série teen', flag: '🇺🇸' },
  { id: 'c19', n: 'Grace', l: 'Whitmore', g: 'F', nasc: 1972, area: 'ator', scope: 'int', t: 'Lenda de Hollywood', flag: '🇺🇸' },
  // ---- Músicos do Brasil ----
  { id: 'c20', n: 'Kiara', l: 'Luz', g: 'F', nasc: 1997, area: 'musico', scope: 'br', t: 'Cantora pop', flag: '🇧🇷' },
  { id: 'c21', n: 'Léo', l: 'Sertão', g: 'M', nasc: 1990, area: 'musico', scope: 'br', t: 'Cantor sertanejo', flag: '🇧🇷' },
  { id: 'c22', n: 'Bel', l: 'Moraes', g: 'F', nasc: 1984, area: 'musico', scope: 'br', t: 'Cantora de MPB', flag: '🇧🇷' },
  { id: 'c23', n: 'MC', l: 'Tufão', g: 'M', nasc: 1999, area: 'musico', scope: 'br', t: 'Funkeiro', flag: '🇧🇷' },
  { id: 'c24', n: 'Juninho', l: 'Batuque', g: 'M', nasc: 1987, area: 'musico', scope: 'br', t: 'Cantor de pagode', flag: '🇧🇷' },
  { id: 'c25', n: 'Nanda', l: 'Rocha', g: 'F', nasc: 1993, area: 'musico', scope: 'br', t: 'Roqueira', flag: '🇧🇷' },
  { id: 'c26', n: 'Lari', l: 'Brisa', g: 'F', nasc: 2002, area: 'musico', scope: 'br', t: 'Cantora de piseiro', flag: '🇧🇷' },
  { id: 'c27', n: 'DJ', l: 'Marolla', g: 'M', nasc: 1995, area: 'musico', scope: 'br', t: 'DJ de festival', flag: '🇧🇷' },
  // ---- Músicos internacionais ----
  { id: 'c28', n: 'Aria', l: 'Monroe', g: 'F', nasc: 1995, area: 'musico', scope: 'int', t: 'Popstar mundial', flag: '🇺🇸' },
  { id: 'c29', n: 'Jay', l: 'Calder', g: 'M', nasc: 1992, area: 'musico', scope: 'int', t: 'Cantor de R&B', flag: '🇬🇧' },
  { id: 'c30', n: 'Luna', l: 'Vega', g: 'F', nasc: 1998, area: 'musico', scope: 'int', t: 'Estrela do reggaeton', flag: '🇨🇴' },
  { id: 'c31', n: 'Noah', l: 'Sterling', g: 'M', nasc: 2000, area: 'musico', scope: 'int', t: 'Rapper', flag: '🇺🇸' },
  { id: 'c32', n: 'Mila', l: 'Kovacs', g: 'F', nasc: 1991, area: 'musico', scope: 'int', t: 'DJ internacional', flag: '🇭🇺' },
  { id: 'c33', n: 'Zane', l: 'Okoro', g: 'M', nasc: 1994, area: 'musico', scope: 'int', t: 'Astro do afrobeat', flag: '🇳🇬' },
  { id: 'c34', n: 'Min-ji', l: 'Park', g: 'F', nasc: 2000, area: 'musico', scope: 'int', t: 'Idol de K-pop', flag: '🇰🇷' },
  // ---- Atletas do Brasil ----
  { id: 'c35', n: 'Gabriel', l: 'Rochedo', g: 'M', nasc: 2001, area: 'atleta', scope: 'br', t: 'Jogador de futebol', flag: '🇧🇷' },
  { id: 'c36', n: 'Bruna', l: 'Teixeira', g: 'F', nasc: 1994, area: 'atleta', scope: 'br', t: 'Jogadora de vôlei', flag: '🇧🇷' },
  { id: 'c37', n: 'Pedro', l: 'Marins', g: 'M', nasc: 1996, area: 'atleta', scope: 'br', t: 'Surfista campeão', flag: '🇧🇷' },
  { id: 'c38', n: 'Júlia', l: 'Paiva', g: 'F', nasc: 2000, area: 'atleta', scope: 'br', t: 'Ginasta olímpica', flag: '🇧🇷' },
  { id: 'c39', n: 'Davi', l: 'Lacerda', g: 'M', nasc: 1999, area: 'atleta', scope: 'br', t: 'Atacante da seleção', flag: '🇧🇷' },
  { id: 'c40', n: 'Camila', l: 'Torrezan', g: 'F', nasc: 1992, area: 'atleta', scope: 'br', t: 'Judoca medalhista', flag: '🇧🇷' },
  // ---- Atletas internacionais ----
  { id: 'c41', n: 'Marco', l: 'Bellini', g: 'M', nasc: 1997, area: 'atleta', scope: 'int', t: 'Craque do futebol europeu', flag: '🇮🇹' },
  { id: 'c42', n: 'Alexis', l: 'Durand', g: 'F', nasc: 1996, area: 'atleta', scope: 'int', t: 'Tenista número 1', flag: '🇫🇷' },
  { id: 'c43', n: 'Jamal', l: 'Pierce', g: 'M', nasc: 1995, area: 'atleta', scope: 'int', t: 'Astro do basquete', flag: '🇺🇸' },
  { id: 'c44', n: 'Sofia', l: 'Lindqvist', g: 'F', nasc: 1998, area: 'atleta', scope: 'int', t: 'Velocista olímpica', flag: '🇸🇪' },
  { id: 'c45', n: 'Kai', l: 'Tanaka', g: 'M', nasc: 1999, area: 'atleta', scope: 'int', t: 'Piloto de Fórmula 1', flag: '🇯🇵' },
  { id: 'c46', n: 'Mateo', l: 'Ferreyra', g: 'M', nasc: 2000, area: 'atleta', scope: 'int', t: 'Meia argentino', flag: '🇦🇷' },
  // ---- Influenciadores ----
  { id: 'c47', n: 'Nico', l: 'Trends', g: 'M', nasc: 1998, area: 'influencer', scope: 'br', t: 'Influenciador digital', flag: '🇧🇷' },
  { id: 'c48', n: 'Manu', l: 'Lacerda', g: 'F', nasc: 2002, area: 'influencer', scope: 'br', t: 'Influenciadora de moda', flag: '🇧🇷' },
  { id: 'c49', n: 'Tati', l: 'Gourmet', g: 'F', nasc: 1993, area: 'influencer', scope: 'br', t: 'Chef da internet', flag: '🇧🇷' },
  { id: 'c50', n: 'Ryan', l: 'Vlogs', g: 'M', nasc: 1996, area: 'influencer', scope: 'int', t: 'Youtuber gringo', flag: '🇨🇦' }
];

/* Títulos de filmes/séries fictícios (para atores) */
MV.data.films = {
  br: ['Amor em Copacabana', 'O Último Verão no Sertão', 'Café com Saudade', 'Rua das Acácias', 'Operação Carnaval', 'A Herdeira do Pantanal', 'Meu Vizinho É um Espião', 'Noites de Lua Cheia'],
  int: ['Midnight Protocol', 'The Glass Horizon', 'Paper Hearts', 'Code Crimson', 'Echoes of Tomorrow', 'The Last Heist', 'Summer in Lisbon', 'Starfall']
};

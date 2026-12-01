/* =========================================================================
   Mil Vidas — data/countries.js
   Países, cidades, moedas e bancos de nomes.
   k = fator de conversão: todos os valores "base" do jogo (salários, preços)
   são multiplicados por k para virar moeda local.
   ========================================================================= */
window.MV = window.MV || {};
MV.data = MV.data || {};

MV.data.names = {
  pt: {
    m: ['Miguel', 'Arthur', 'Heitor', 'Davi', 'Gabriel', 'Bernardo', 'Lucas', 'Pedro', 'Rafael', 'Enzo', 'Matheus', 'Gustavo', 'Thiago', 'Felipe', 'João', 'Caio', 'Vinícius', 'Bruno', 'Leonardo', 'Samuel', 'Otávio', 'Murilo', 'Eduardo', 'Henrique', 'Joaquim', 'Benício', 'Diego', 'Rodrigo', 'Igor', 'Renan'],
    f: ['Helena', 'Alice', 'Laura', 'Manuela', 'Valentina', 'Sophia', 'Isabela', 'Heloísa', 'Luiza', 'Júlia', 'Lorena', 'Lívia', 'Maria', 'Cecília', 'Eduarda', 'Beatriz', 'Mariana', 'Gabriela', 'Larissa', 'Camila', 'Fernanda', 'Rafaela', 'Clara', 'Yasmin', 'Lara', 'Ana', 'Bianca', 'Letícia', 'Débora', 'Tainá'],
    last: ['Silva', 'Santos', 'Oliveira', 'Souza', 'Rodrigues', 'Ferreira', 'Alves', 'Pereira', 'Lima', 'Gomes', 'Costa', 'Ribeiro', 'Martins', 'Carvalho', 'Almeida', 'Lopes', 'Soares', 'Fernandes', 'Vieira', 'Barbosa', 'Rocha', 'Dias', 'Nascimento', 'Moreira', 'Cardoso', 'Teixeira', 'Mendes', 'Araújo', 'Freitas', 'Pinto']
  },
  es: {
    m: ['Mateo', 'Santiago', 'Sebastián', 'Diego', 'Nicolás', 'Alejandro', 'Joaquín', 'Tomás', 'Emiliano', 'Martín', 'Lucas', 'Benjamín', 'Daniel', 'Pablo', 'Javier', 'Andrés', 'Carlos', 'Iván', 'Gael', 'Hugo'],
    f: ['Sofía', 'Valentina', 'Isabella', 'Camila', 'Lucía', 'Martina', 'Valeria', 'Ximena', 'Renata', 'Paula', 'Daniela', 'Gabriela', 'Mariana', 'Elena', 'Carmen', 'Julieta', 'Abril', 'Catalina', 'Florencia', 'Inés'],
    last: ['García', 'Rodríguez', 'Martínez', 'López', 'González', 'Hernández', 'Pérez', 'Sánchez', 'Ramírez', 'Torres', 'Flores', 'Rivera', 'Gómez', 'Díaz', 'Morales', 'Vargas', 'Castro', 'Romero', 'Ruiz', 'Navarro']
  },
  en: {
    m: ['Liam', 'Noah', 'Oliver', 'James', 'Elijah', 'William', 'Henry', 'Lucas', 'Benjamin', 'Theodore', 'Jack', 'Leo', 'Owen', 'Ethan', 'Mason', 'Logan', 'Ryan', 'Nathan', 'Caleb', 'Dylan'],
    f: ['Olivia', 'Emma', 'Charlotte', 'Amelia', 'Ava', 'Sophia', 'Isabella', 'Mia', 'Evelyn', 'Harper', 'Grace', 'Chloe', 'Ellie', 'Hazel', 'Lily', 'Nora', 'Zoe', 'Ruby', 'Stella', 'Ivy'],
    last: ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Miller', 'Davis', 'Wilson', 'Anderson', 'Taylor', 'Thomas', 'Moore', 'Martin', 'Jackson', 'White', 'Harris', 'Clark', 'Lewis', 'Walker', 'Young']
  },
  fr: {
    m: ['Gabriel', 'Léo', 'Raphaël', 'Louis', 'Arthur', 'Jules', 'Adam', 'Hugo', 'Lucas', 'Nathan', 'Théo', 'Paul', 'Victor', 'Antoine', 'Mathis'],
    f: ['Jade', 'Louise', 'Emma', 'Alice', 'Ambre', 'Lina', 'Chloé', 'Léa', 'Manon', 'Camille', 'Inès', 'Juliette', 'Margaux', 'Zoé', 'Anna'],
    last: ['Martin', 'Bernard', 'Dubois', 'Thomas', 'Robert', 'Richard', 'Petit', 'Durand', 'Leroy', 'Moreau', 'Simon', 'Laurent', 'Lefèvre', 'Michel', 'Garnier']
  },
  it: {
    m: ['Leonardo', 'Francesco', 'Alessandro', 'Lorenzo', 'Mattia', 'Tommaso', 'Gabriele', 'Riccardo', 'Edoardo', 'Giuseppe', 'Marco', 'Luca', 'Matteo', 'Davide', 'Pietro'],
    f: ['Sofia', 'Aurora', 'Giulia', 'Ginevra', 'Alice', 'Beatrice', 'Emma', 'Giorgia', 'Vittoria', 'Chiara', 'Martina', 'Francesca', 'Elena', 'Bianca', 'Greta'],
    last: ['Rossi', 'Russo', 'Ferrari', 'Esposito', 'Bianchi', 'Romano', 'Colombo', 'Ricci', 'Marino', 'Greco', 'Bruno', 'Gallo', 'Conti', 'De Luca', 'Costa']
  },
  de: {
    m: ['Noah', 'Leon', 'Paul', 'Ben', 'Finn', 'Elias', 'Felix', 'Jonas', 'Lukas', 'Maximilian', 'Emil', 'Moritz', 'Anton', 'Karl', 'Jakob'],
    f: ['Emilia', 'Hannah', 'Mia', 'Sophia', 'Lina', 'Lea', 'Clara', 'Ella', 'Marie', 'Lena', 'Frieda', 'Ida', 'Greta', 'Anna', 'Lotte'],
    last: ['Müller', 'Schmidt', 'Schneider', 'Fischer', 'Weber', 'Meyer', 'Wagner', 'Becker', 'Schulz', 'Hoffmann', 'Koch', 'Bauer', 'Richter', 'Klein', 'Wolf']
  },
  jp: {
    m: ['Haruto', 'Sota', 'Yuto', 'Riku', 'Ren', 'Hinata', 'Minato', 'Kaito', 'Daiki', 'Takumi', 'Kenji', 'Hiroshi', 'Sora', 'Yuki', 'Akira'],
    f: ['Himari', 'Yui', 'Aoi', 'Rin', 'Sakura', 'Hana', 'Mei', 'Yuna', 'Mio', 'Akari', 'Emi', 'Haruka', 'Nanami', 'Koharu', 'Ayaka'],
    last: ['Sato', 'Suzuki', 'Takahashi', 'Tanaka', 'Watanabe', 'Ito', 'Yamamoto', 'Nakamura', 'Kobayashi', 'Kato', 'Yoshida', 'Yamada', 'Sasaki', 'Matsumoto', 'Inoue']
  }
};

/*
  Campos de país:
  id, name, flag, currency (código ISO), k (fator base→moeda local),
  names (banco de nomes), life (bônus/penalidade de longevidade, em % de risco),
  publicHealth (tem saúde pública gratuita), publicUni (universidade pública gratuita)
*/
MV.data.countries = [
  { id: 'br', name: 'Brasil', flag: '🇧🇷', currency: 'BRL', k: 3, names: 'pt', life: 0, publicHealth: true, publicUni: true,
    cities: ['São Paulo', 'Rio de Janeiro', 'Belo Horizonte', 'Salvador', 'Recife', 'Fortaleza', 'Curitiba', 'Porto Alegre', 'Manaus', 'Belém', 'Goiânia', 'Florianópolis', 'Natal', 'Campinas', 'São Luís', 'Vitória', 'João Pessoa', 'Maceió', 'Campo Grande', 'Teresina'] },
  { id: 'pt', name: 'Portugal', flag: '🇵🇹', currency: 'EUR', k: 0.8, names: 'pt', life: -0.1, publicHealth: true, publicUni: true,
    cities: ['Lisboa', 'Porto', 'Braga', 'Coimbra', 'Faro', 'Aveiro', 'Funchal', 'Évora', 'Setúbal', 'Viseu'] },
  { id: 'ao', name: 'Angola', flag: '🇦🇴', currency: 'AOA', k: 400, names: 'pt', life: 0.2, publicHealth: true, publicUni: true,
    cities: ['Luanda', 'Huambo', 'Lobito', 'Benguela', 'Lubango', 'Malanje', 'Namibe'] },
  { id: 'us', name: 'Estados Unidos', flag: '🇺🇸', currency: 'USD', k: 1, names: 'en', life: 0, publicHealth: false, publicUni: false,
    cities: ['Nova York', 'Los Angeles', 'Chicago', 'Houston', 'Miami', 'Seattle', 'Boston', 'Denver', 'Atlanta', 'São Francisco', 'Orlando', 'Austin'] },
  { id: 'ca', name: 'Canadá', flag: '🇨🇦', currency: 'CAD', k: 1.3, names: 'en', life: -0.1, publicHealth: true, publicUni: false,
    cities: ['Toronto', 'Montreal', 'Vancouver', 'Calgary', 'Ottawa', 'Quebec', 'Winnipeg'] },
  { id: 'uk', name: 'Reino Unido', flag: '🇬🇧', currency: 'GBP', k: 0.75, names: 'en', life: -0.05, publicHealth: true, publicUni: false,
    cities: ['Londres', 'Manchester', 'Liverpool', 'Edimburgo', 'Birmingham', 'Bristol', 'Glasgow'] },
  { id: 'mx', name: 'México', flag: '🇲🇽', currency: 'MXN', k: 12, names: 'es', life: 0.05, publicHealth: true, publicUni: true,
    cities: ['Cidade do México', 'Guadalajara', 'Monterrey', 'Puebla', 'Cancún', 'Tijuana', 'Mérida', 'Oaxaca'] },
  { id: 'ar', name: 'Argentina', flag: '🇦🇷', currency: 'ARS', k: 600, names: 'es', life: 0, publicHealth: true, publicUni: true,
    cities: ['Buenos Aires', 'Córdoba', 'Rosário', 'Mendoza', 'La Plata', 'Mar del Plata', 'Salta', 'Ushuaia'] },
  { id: 'cl', name: 'Chile', flag: '🇨🇱', currency: 'CLP', k: 650, names: 'es', life: -0.05, publicHealth: true, publicUni: false,
    cities: ['Santiago', 'Valparaíso', 'Concepción', 'Antofagasta', 'Viña del Mar', 'Temuco'] },
  { id: 'co', name: 'Colômbia', flag: '🇨🇴', currency: 'COP', k: 2500, names: 'es', life: 0.05, publicHealth: true, publicUni: true,
    cities: ['Bogotá', 'Medellín', 'Cali', 'Barranquilla', 'Cartagena', 'Bucaramanga'] },
  { id: 'es', name: 'Espanha', flag: '🇪🇸', currency: 'EUR', k: 0.8, names: 'es', life: -0.15, publicHealth: true, publicUni: true,
    cities: ['Madri', 'Barcelona', 'Valência', 'Sevilha', 'Bilbau', 'Málaga', 'Granada', 'Saragoça'] },
  { id: 'fr', name: 'França', flag: '🇫🇷', currency: 'EUR', k: 0.85, names: 'fr', life: -0.1, publicHealth: true, publicUni: true,
    cities: ['Paris', 'Marselha', 'Lyon', 'Toulouse', 'Nice', 'Bordeaux', 'Lille', 'Nantes'] },
  { id: 'it', name: 'Itália', flag: '🇮🇹', currency: 'EUR', k: 0.8, names: 'it', life: -0.15, publicHealth: true, publicUni: true,
    cities: ['Roma', 'Milão', 'Nápoles', 'Turim', 'Florença', 'Bolonha', 'Veneza', 'Palermo'] },
  { id: 'de', name: 'Alemanha', flag: '🇩🇪', currency: 'EUR', k: 0.85, names: 'de', life: -0.1, publicHealth: true, publicUni: true,
    cities: ['Berlim', 'Munique', 'Hamburgo', 'Colônia', 'Frankfurt', 'Stuttgart', 'Dresden', 'Leipzig'] },
  { id: 'jp', name: 'Japão', flag: '🇯🇵', currency: 'JPY', k: 120, names: 'jp', life: -0.25, publicHealth: true, publicUni: false,
    cities: ['Tóquio', 'Osaka', 'Quioto', 'Yokohama', 'Sapporo', 'Nagoya', 'Fukuoka', 'Kobe'] }
];

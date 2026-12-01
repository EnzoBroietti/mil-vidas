# Mil Vidas 🎲∞

Simulador de vida em português (PWA). Nasça, cresça, faça escolhas, envelheça e continue a história como seu filho ou filha.
HTML + CSS + JavaScript puro, sem dependências, sem build e sem chamadas de rede. Funciona offline.

## Estrutura

```
index.html            página única do jogo
style.css             visual (mobile-first, modo escuro, safe-area)
manifest.json         dados do app instalável
service-worker.js     cache offline (aumente VERSAO a cada atualização)
icons/                ícones SVG e PNG
js/rng.js             aleatoriedade com seed (reprodutível)
js/engine.js          motor: estado, eventos, efeitos, ano a ano
js/ui.js              interface (telas, painéis, pop-ups)
js/storage.js         saves no localStorage, cemitério, conquistas
js/audio.js           sons gerados com Web Audio API
js/main.js            inicialização, menu, saves
js/systems/*.js       educação, carreira, relações, atividades, bens, saúde, crime, morte
js/data/*.js          DADOS: países, nomes, cursos, empregos, doenças, conquistas e eventos
```

## Como adicionar um evento

Abra o arquivo da fase (`js/data/events-adulto.js`, por exemplo) e acrescente um objeto na lista.
O formato completo está documentado no topo de `js/data/events-bebe.js`. Exemplo:

```js
{ id: 'ad_meu_evento', min: 25, max: 50, cond: { job: true },
  text: ['Meu chefe me chamou para um karaokê.'],
  choices: [
    { t: 'Cantar', out: [
      { w: 2, b: { aparencia: 1 }, text: 'Arrasei no karaokê!', fx: { felicidade: 5, desempenho: 4 } },
      { w: 1, text: 'Desafinei feio.', fx: { felicidade: -3 } }] },
    { t: 'Recusar', out: [{ text: 'Fiquei só olhando.', fx: {} }] }
  ] }
```

Depois, aumente `VERSAO` em `service-worker.js` para os celulares baixarem a novidade.

## Testar no computador

Abra `index.html` direto no navegador (funciona sem servidor, mas sem modo offline),
ou rode um servidor local na pasta, por exemplo `npx serve` ou `python -m http.server`.

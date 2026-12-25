// Where words come from: shown when a word in the lit text is tapped (dotted underline).
//   en:    what the whole word means
//   parts: the pieces it is made of: [English, pronunciation guide, meaning of the piece]
//   note:  optional; the story, or other words made the same way
window.ETYMOLOGY = {
  'goodbye': { en: 'adeus', parts: [['God', null, 'Deus'], ['be', null, 'esteja'], ['with', null, 'com'], ['ye', null, 'vocês (antigo)']], note: 'De God be with ye, Deus esteja com vocês, como adeus vem de a Deus. Com o tempo se gastou até goodbye.' },
  'breakfast': { en: 'o café da manhã', parts: [['break', null, 'quebrar'], ['fast', null, 'o jejum']], note: 'Quebrar o jejum da noite: igual a desjejum em português.' },
  'tomorrow': { en: 'amanhã', parts: [['to', null, 'a, para'], ['morrow', null, 'a manhã (antigo)']], note: 'Como em português, o dia seguinte tomou o nome da sua manhã.' },
  'today': { en: 'hoje', parts: [['to', null, 'em, a'], ['day', null, 'o dia']], note: 'Neste dia.' },
  'monday': { en: 'segunda-feira', parts: [['moon', null, 'a lua'], ['day', null, 'o dia']], note: 'O dia da lua.' },
  'sunday': { en: 'domingo', parts: [['sun', null, 'o sol'], ['day', null, 'o dia']], note: 'O dia do sol.' },
  'saturday': { en: 'sábado', parts: [['Saturn', null, 'Saturno'], ['day', null, 'o dia']], note: 'O dia de Saturno.' },
  'weekend': { en: 'o fim de semana', parts: [['week', null, 'a semana'], ['end', null, 'o fim']], note: 'Ao pé da letra: o fim da semana.' },
  'bathroom': { en: 'o banheiro', parts: [['bath', null, 'o banho'], ['room', null, 'o cômodo']] },
  'bedroom': { en: 'o quarto', parts: [['bed', null, 'a cama'], ['room', null, 'o cômodo']] },
  'downtown': { en: 'o centro', parts: [['down', null, 'embaixo'], ['town', null, 'a cidade']], note: 'Em Nova York o centro antigo ficava ao sul, embaixo no mapa: down town.' },
  'airport': { en: 'o aeroporto', parts: [['air', null, 'o ar'], ['port', null, 'o porto']], note: 'Porto do ar, como aero-porto.' },
  'headache': { en: 'a dor de cabeça', parts: [['head', null, 'a cabeça'], ['ache', null, 'a dor']] },
  'stomachache': { en: 'a dor de barriga', parts: [['stomach', null, 'o estômago'], ['ache', null, 'a dor']] },
  'information': { en: 'a informação', parts: [['inform', null, 'informar'], ['-ation', null, '-ação']], note: 'As palavras em -tion quase sempre são as de -ção em português: nation, nação; education, educação. Mas o final soa xan.' },
  'education': { en: 'a educação', parts: [['educate', null, 'educar'], ['-ation', null, '-ação']] },
  'vacation': { en: 'as férias', parts: [['vacate', null, 'deixar vazio'], ['-ation', null, '-ação']], note: 'Do latim vacare, estar vazio, livre, como vago.' },
  'congratulations': { en: 'parabéns!', parts: [['con-', null, 'com'], ['gratulate', null, 'alegrar-se'], ['-ations', null, '-ações']], note: 'Do latim, como congratulações em português.' },
  'beautiful': { en: 'bonito', parts: [['beauty', null, 'a beleza'], ['-ful', null, 'cheio de']], note: 'Cheio de beleza. -ful é cheio de: helpful, prestativo; careful, cuidadoso.' },
  'careful': { en: 'cuidadoso', parts: [['care', null, 'o cuidado'], ['-ful', null, 'cheio de']] },
  'teacher': { en: 'professor, professora', parts: [['teach', null, 'ensinar'], ['-er', null, 'quem faz']], note: '-er é quem faz algo: worker, trabalhador; driver, motorista; singer, cantor.' },
  'restaurant': { en: 'o restaurante', parts: [['restaurant', null, 'que restaura (francês)']], note: 'Do francês: um lugar que restaura as forças.' },
  'okay': { en: 'está bem', parts: [['O.K.', null, 'oll korrect, all correct']], note: 'Nasceu em Boston em 1839 como piada: O.K., oll korrect, tudo certo escrito errado de propósito.' },
  'neighborhood': { en: 'o bairro', parts: [['neighbor', null, 'o vizinho'], ['-hood', null, 'o estado, o conjunto']], note: '-hood forma substantivos: childhood, a infância.' },
  'understand': { en: 'entender', parts: [['under', null, 'embaixo'], ['stand', null, 'ficar de pé']], note: 'Ao pé da letra: ficar embaixo. Ninguém sabe ao certo por quê.' },
  'everything': { en: 'tudo', parts: [['every', null, 'cada'], ['thing', null, 'coisa']], note: 'Cada coisa. Igual: everyone, todos; everywhere, em toda parte.' },
  'something': { en: 'algo', parts: [['some', null, 'algum'], ['thing', null, 'coisa']] },
  'anything': { en: 'algo, qualquer coisa', parts: [['any', null, 'qualquer'], ['thing', null, 'coisa']] },
  'cannot': { en: 'não poder', parts: [['can', null, 'poder'], ['not', null, 'não']] },
};

// Word families: words that share a root. For Words › Families.
window.ROOTS = [
  { root: 'help', en: 'ajuda; ajudar', note: '-ful é cheio de, -less é sem: helpful, que ajuda; helpless, indefeso.', words: [['help', null, 'ajuda; ajudar'], ['helpful', null, 'prestativo'], ['helpless', null, 'indefeso'], ['helper', null, 'ajudante']] },
  { root: 'work', en: 'trabalho; trabalhar', words: [['work', null, 'trabalho; trabalhar'], ['worker', null, 'trabalhador'], ['coworker', null, 'colega de trabalho'], ['homework', null, 'a lição de casa']] },
  { root: 'friend', en: 'amigo', words: [['friend', null, 'um amigo'], ['friendly', null, 'simpático'], ['friendship', null, 'a amizade'], ['boyfriend', null, 'o namorado']] },
  { root: 'happy', en: 'feliz', note: 'un- é não: unhappy, infeliz. -ness forma substantivos: happiness, a felicidade.', words: [['happy', null, 'feliz'], ['unhappy', null, 'infeliz'], ['happiness', null, 'a felicidade'], ['happily', null, 'alegremente']] },
  { root: 'care', en: 'cuidado', words: [['care', null, 'cuidado; se importar'], ['careful', null, 'cuidadoso'], ['careless', null, 'descuidado'], ['take care', null, 'se cuida']] },
  { root: 'teach', en: 'ensinar', words: [['teach', null, 'ensinar'], ['teacher', null, 'professor'], ['taught', null, 'ensinou']] },
  { root: '-tion', en: '-ção', note: 'Centenas de palavras: troque -ção por -tion e quase sempre acerta. Mas a força fica logo antes.', words: [['information', null, 'a informação'], ['education', null, 'a educação'], ['vacation', null, 'as férias'], ['question', null, 'a pergunta']] },
  { root: 'day', en: 'o dia', words: [['today', null, 'hoje'], ['birthday', null, 'o aniversário'], ['Monday', null, 'a segunda-feira'], ['daily', null, 'diário']] },
  { root: 'room', en: 'o cômodo, o quarto', words: [['bedroom', null, 'o quarto'], ['bathroom', null, 'o banheiro'], ['living room', null, 'a sala'], ['classroom', null, 'a sala de aula']] },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const e of Object.values(window.ETYMOLOGY)) for (const p of e.parts) if (!p[1]) p[1] = window.LANG.romanize(p[0]);
for (const r of window.ROOTS) for (const w of r.words) if (!w[1]) w[1] = window.LANG.romanize(w[0]);

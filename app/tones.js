// English stress and tricky sounds, for the Stress page (Sounds › Stress), Listen › Hear the stress and
// Listen › Tricky sounds.
// 
// Every English word of two syllables or more has a strong syllable: longer, higher and clearer. The others
// shrink, and their vowel becomes a short weak sound. Sometimes the stress changes the meaning: a RE-cord, to re-CORD.
// 
//   check(word)        a word's stress: its syllables, which is strong, and how it is said
//   CHART              words of two, three and four syllables, by strong syllable
//   CONTRASTS          words that differ only in stress
//   CHANGES            sounds not said the way they are written, with examples
//   SOUNDS, KINDS      pairs of words that differ in one sound, chosen for Portuguese ears
// 
// Syllables and stress come from the CMU Pronouncing Dictionary (tools/pron.py). A native speaker should check
// every word (docs/REVIEW.md).
(function () {
  const LANG = typeof window !== 'undefined' && window.LANG ? window.LANG : require('./lang.js');

  const LIST = ['1', '2', '3', '4'];
  const ORD = { 1: 'primeira', 2: 'segunda', 3: 'terceira', 4: 'quarta', 5: 'quinta', 6: 'sexta' };
  const LABEL = { 1: 'Forte: a 1ª', 2: 'Forte: a 2ª', 3: 'Forte: a 3ª', 4: 'Forte: a 4ª' };
  const SHORT = { 1: '1ª', 2: '2ª', 3: '3ª', 4: '4ª' };
  const TONE_NAMES = { 1: 'primeira sílaba', 2: 'segunda sílaba', 3: 'terceira sílaba', 4: 'quarta sílaba' };
  const TONE_HOW = { 1: 'a primeira sílaba é a forte', 2: 'a segunda sílaba é a forte', 3: 'a terceira sílaba é a forte', 4: 'a quarta sílaba é a forte' };
  const peak = x => `M2 13 L${x - 3} 13 L${x} 3 L${x + 3} 13 L22 13`;
  const CONTOUR = { 1: peak(5), 2: peak(10), 3: peak(15), 4: peak(19) };

  // The stress of a word, or of a word after a, an, the or to (a record, to record: the verb has the verb's
  // stress). Null for anything that is not one word.
  function check(word) {
    const t = String(word || '').trim().replace(/[.!?,]+$/, '');
    const m = t.match(/^(a|an|the|to)\s+(\S+)$/i);
    const verb = !!m && /^to$/i.test(m[1]);
    const w = (m ? m[2] : t).replace(LANG.notLetters, '');
    if (!w || /\s/.test(m ? m[2] : t)) return null;
    const parts = LANG.syllables(w, verb);
    if (!parts.length) return null;
    const n = parts.length;
    let k = parts.findIndex(s => s.stressed);
    if (k < 0) k = 0;
    const syls = parts.map((s, i) => ({ ch: s.ch, text: s.text, tone: i === k ? 'hi' : 'lo', stressed: i === k, drop: false }));
    const tone = String(Math.min(k + 1, 4));
    const a = { syls, tones: syls.map(s => s.tone), tone, pattern: tone, drop: k + 1, morae: n, stress: k };
    a.sound = syls.map(s => (s.stressed && n > 1 ? LANG.caps(s.text) : s.text)).join('-');
    a.why = n < 2
      ? "Uma sílaba só: não há o que escolher, ela é a forte."
      : `${n} sílabas (${parts.map(s => s.ch).join('·')}): a forte é a ${ORD[k + 1]}, ${parts[k].ch}. Diz-se mais ou menos ${a.sound}: só a sílaba forte soa completa.`;
    return a;
  }

  const W = (th, rom, en) => [th, rom || LANG.romanize(th), en];

  const CHART = {
    heads: ['2 sílabas', '3 sílabas', '4 sílabas'],
    cols: [
      { key: '1', label: '1ª', sub: 'forte: a primeira' },
      { key: '2', label: '2ª', sub: 'forte: a segunda' },
      { key: '3', label: '3ª', sub: 'forte: a terceira' },
      { key: '4', label: '4ª', sub: 'forte: a quarta' },
    ],
    rows: {
      '2 sílabas': { 1: [W('water', null, 'água'), W('coffee', null, 'café')], 2: [W('hotel', null, 'hotel'), W('guitar', null, 'violão')], 3: [], 4: [] },
      '3 sílabas': { 1: [W('family', null, 'família'), W('yesterday', null, 'ontem')], 2: [W('tomorrow', null, 'amanhã'), W('computer', null, 'computador')], 3: [W('afternoon', null, 'tarde'), W('Japanese', null, 'japonês')], 4: [] },
      '4 sílabas': { 1: [W('television', null, 'televisão')], 2: [W('photographer', null, 'fotógrafo')], 3: [W('education', null, 'educação'), W('information', null, 'informação')], 4: [W('misunderstand', null, 'entender mal')] },
    },
  };

  // Words that differ only in stress: the noun is strong at the start, the verb at the end. And the numbers in
  // -teen and -ty.
  const CONTRASTS = [
    { key: 'record', title: 'a RE-cord ou to re-CORD', note: 'Um disco, um recorde: RÉ-kerd. Gravar: ri-KÓRD.', words: [W('a record', null, 'um disco; um recorde'), W('to record', LANG.word('to') + ' ' + LANG.word('record', true), 'gravar')] },
    { key: 'present', title: 'a PRE-sent ou to pre-SENT', note: 'Um presente: PRÉ-zant. Apresentar: pri-ZÉNT.', words: [W('a present', null, 'um presente'), W('to present', LANG.word('to') + ' ' + LANG.word('present', true), 'apresentar')] },
    { key: 'object', title: 'an OB-ject ou to ob-JECT', note: 'Um objeto: AAB-djékt. Opor-se: ab-DJÉKT.', words: [W('an object', null, 'um objeto'), W('to object', LANG.word('to') + ' ' + LANG.word('object', true), 'opor-se')] },
    { key: 'desert', title: 'a DE-sert ou to de-SERT', note: 'Um deserto: DÉ-zert. Abandonar: di-ZERT. (A sobremesa, dessert, também é di-ZERT.)', words: [W('a desert', null, 'um deserto'), W('to desert', LANG.word('to') + ' ' + LANG.word('desert', true), 'abandonar')] },
    { key: 'project', title: 'a PRO-ject ou to pro-JECT', note: 'Um projeto: PRAA-djékt. Projetar: pra-DJÉKT.', words: [W('a project', null, 'um projeto'), W('to project', LANG.word('to') + ' ' + LANG.word('project', true), 'projetar')] },
    { key: 'increase', title: 'an IN-crease ou to in-CREASE', note: 'Um aumento: IN-kriis. Aumentar: in-KRIIS.', words: [W('an increase', null, 'um aumento'), W('to increase', LANG.word('to') + ' ' + LANG.word('increase', true), 'aumentar')] },
    { key: 'permit', title: 'a PER-mit ou to per-MIT', note: 'Uma licença: PER-mit. Permitir: per-MIT.', words: [W('a permit', null, 'uma licença'), W('to permit', LANG.word('to') + ' ' + LANG.word('permit', true), 'permitir')] },
    { key: 'thirteen', title: 'thir-TEEN ou THIR-ty', note: 'Treze tem a força no fim, trinta no começo. É assim que se distinguem, sobretudo em preços e horas.', words: [W('thirteen', null, 'treze'), W('thirty', null, 'trinta')] },
    { key: 'fourteen', title: 'four-TEEN ou FOR-ty', note: 'Catorze: fór-TIIN. Quarenta: FÓR-ti.', words: [W('fourteen', null, 'catorze'), W('forty', null, 'quarenta')] },
    { key: 'fifteen', title: 'fif-TEEN ou FIF-ty', note: 'Quinze: fif-TIIN. Cinquenta: FIF-ti.', words: [W('fifteen', null, 'quinze'), W('fifty', null, 'cinquenta')] },
    { key: 'sixteen', title: 'six-TEEN ou SIX-ty', note: 'Dezesseis: sik-STIIN. Sessenta: SIK-sti.', words: [W('sixteen', null, 'dezesseis'), W('sixty', null, 'sessenta')] },
  ];

  // Sounds not said the way they are written: one card each on the Stress page.
  const CHANGES = [
    { key: 'schwa', title: 'As vogais sem força encolhem', note: 'Fora da sílaba forte, quase toda vogal vira um som curto e fraco: banana é ba-NAE-na, about é a-BAUT. É o que mais muda o seu sotaque: não diga todas as vogais completas.',
      words: [W('banana', null, 'uma banana'), W('about', null, 'sobre, mais ou menos'), W('today', null, 'hoje'), W('problem', null, 'problema')] },
    { key: 'flap', title: 'O t entre vogais soa como o r de caro', note: 'No inglês americano, um t entre duas vogais é um toque rápido da língua, igual ao r de caro: water, better, city.',
      words: [W('water', null, 'água'), W('better', null, 'melhor'), W('city', null, 'cidade'), W('party', null, 'festa')] },
    { key: 'gonna', title: 'going to, want to: gonna, wanna', note: 'Na fala rápida, going to vira gonna, e want to vira wanna. Não se escreve assim, mas se ouve o tempo todo.',
      words: [W('I\'m going to go.', null, 'eu vou ir'), W('I want to eat.', null, 'quero comer')] },
    { key: 'can', title: 'can e can\'t', note: 'Na frase, can é curto e fraco, quase kân; can\'t é longo e forte, e o t quase não se ouve. Preste atenção na vogal.',
      words: [W('I can go.', null, 'eu posso ir'), W('I can\'t go.', null, 'eu não posso ir')] },
    { key: 'linking', title: 'As palavras se juntam', note: 'Uma consoante final se liga à vogal da palavra seguinte, como em português: an apple, turn it off, come in.',
      words: [W('an apple', null, 'uma maçã'), W('Turn it off.', null, 'desligue'), W('Come in.', null, 'entre')] },
    { key: 'ed', title: 'O -ed quase nunca é uma sílaba', note: 'worked é uma sílaba, werkt; played também, pleid. Só depois de t ou d se ouve a sílaba: WÓN-tid.',
      words: [W('worked', null, 'trabalhou'), W('played', null, 'jogou'), W('wanted', null, 'quis')] },
    { key: 'silent', title: 'Letras mudas', note: 'Muitas palavras têm letras mudas: o gh de night, o k de know, o w de write, o l de walk, o b de climb.',
      words: [W('night', null, 'noite'), W('know', null, 'saber'), W('write', null, 'escrever'), W('walk', null, 'andar')] },
    { key: 'th', title: 'the antes de vogal', note: 'the se diz com uma vogal curta e fraca antes de consoante (the car), e com i antes de vogal (the apple).',
      words: [W('the car', null, 'o carro'), W('the apple', null, 'a maçã')] },
  ];

  // Pairs that differ in one sound, for Listen › Tricky sounds.
  const SOUNDS = [
    { key: 'sheep', kind: 'i', title: 'sheep ou ship', words: [W('sheep', null, 'ovelha'), W('ship', null, 'navio')] },
    { key: 'leave', kind: 'i', title: 'leave ou live', words: [W('leave', null, 'ir embora'), W('live', null, 'morar')] },
    { key: 'seat', kind: 'i', title: 'seat ou sit', words: [W('seat', null, 'assento'), W('sit', null, 'sentar')] },
    { key: 'feel', kind: 'i', title: 'feel ou fill', words: [W('feel', null, 'sentir'), W('fill', null, 'encher')] },
    { key: 'full', kind: 'u', title: 'full ou fool', words: [W('full', null, 'cheio'), W('fool', null, 'bobo')] },
    { key: 'think', kind: 'th', title: 'think ou sink', words: [W('think', null, 'pensar'), W('sink', null, 'pia')] },
    { key: 'three', kind: 'th', title: 'three ou tree', words: [W('three', null, 'três'), W('tree', null, 'árvore')] },
    { key: 'thank', kind: 'th', title: 'thank ou tank', words: [W('thank', null, 'agradecer'), W('tank', null, 'tanque')] },
    { key: 'they', kind: 'th', title: 'they ou day', words: [W('they', null, 'eles, elas'), W('day', null, 'dia')] },
    { key: 'hrat', kind: 'hr', title: 'hat ou rat', words: [W('hat', null, 'chapéu'), W('rat', null, 'ratazana')] },
    { key: 'head', kind: 'hr', title: 'head ou red', words: [W('head', null, 'cabeça'), W('red', null, 'vermelho')] },
    { key: 'hot2', kind: 'hr', title: 'hot ou rot', words: [W('hot', null, 'quente'), W('rot', null, 'apodrecer')] },
    { key: 'hope', kind: 'hr', title: 'hope ou rope', words: [W('hope', null, 'esperar'), W('rope', null, 'corda')] },
    { key: 'tip', kind: 'tch', title: 'tip ou chip', words: [W('tip', null, 'gorjeta'), W('chip', null, 'batata frita, chip')] },
    { key: 'till', kind: 'tch', title: 'till ou chill', words: [W('till', null, 'até'), W('chill', null, 'relaxar')] },
    { key: 'deep', kind: 'tch', title: 'deep ou jeep', words: [W('deep', null, 'fundo'), W('jeep', null, 'jipe')] },
    { key: 'cat', kind: 'a', title: 'cat ou cut', words: [W('cat', null, 'gato'), W('cut', null, 'cortar')] },
    { key: 'hat', kind: 'a', title: 'hat ou hot', words: [W('hat', null, 'chapéu'), W('hot', null, 'quente')] },
    { key: 'bad', kind: 'a', title: 'bad ou bed', words: [W('bad', null, 'ruim'), W('bed', null, 'cama')] },
    { key: 'man', kind: 'a', title: 'man ou men', words: [W('man', null, 'homem'), W('men', null, 'homens')] },
    { key: 'some', kind: 'mn', title: 'some ou son', words: [W('some', null, 'alguns'), W('son', null, 'filho')] },
    { key: 'win', kind: 'mn', title: 'win ou wing', words: [W('win', null, 'ganhar'), W('wing', null, 'asa')] },
    { key: 'dogdoggy', kind: 'end', title: 'dog ou doggy', words: [W('dog', null, 'cachorro'), W('doggy', null, 'cachorrinho')] },
    { key: 'luck', kind: 'end', title: 'luck ou lucky', words: [W('luck', null, 'sorte'), W('lucky', null, 'sortudo')] },
    { key: 'eighty', kind: 'end', title: 'eight ou eighty', words: [W('eight', null, 'oito'), W('eighty', null, 'oitenta')] },
  ];
  const KINDS = { i: 'i longo ou i curto', u: 'u longo ou u curto', th: 'th ou s, t, d', hr: 'h ou r', tch: 't, d ou ch, j', a: 'a, e, o, u', mn: 'm, n ou ng no fim', end: 'com ou sem i no fim' };

  const api = { check, CHART, CONTRASTS, CHANGES, SOUNDS, KINDS, LIST, LABEL, SHORT, CONTOUR, TONE_NAMES, TONE_HOW, TONE_SHORT: SHORT, BY_SYLLABLE: true, SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {} };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();

// Songs for the Song tab. Only words that are free to use: a chant written for this app, two children's songs
// from the 19th century, a hymn from 1779, and verses of Psalm 23 in the King James Bible (1611). (A modern song
// needs its author's permission.)
//   sections: lines with th (English), en (the meaning in Portuguese), gloss: pairs [meaning, English] in the order of
//             the meaning, so it lights up word by word. rom comes from app/lang.js.
//   words: the key vocabulary, taught at the start of the lesson (and added to Words)
// node tools/check_course.js checks them too. A native speaker should check every line.
window.SONGS = [
  {
    id: 'stress',
    title: 'RE-cord, re-CORD',
    titleEn: 'O canto do acento',
    artist: 'Um canto para o acento · escrito para este app',
    source: '',
    video: '',
    about: 'Palavras que se escrevem igual mas mudam de acento, e os números que só se distinguem por ele. Exagere: a sílaba forte longa e alta, as outras pequenas. Bata palma na sílaba forte.',
    sections: [
      { name: 'Canto', lines: [
        { th: 'A record, to record', en: 'um disco, gravar', gloss: [['um disco', 'A record'], ['gravar', 'to record']] },
        { th: 'I record a record', en: 'eu gravo um disco', gloss: [['eu gravo', 'I record'], ['um disco', 'a record']] },
        { th: 'A present, to present', en: 'um presente, apresentar', gloss: [['um presente', 'A present'], ['apresentar', 'to present']] },
        { th: 'I present a present', en: 'eu apresento um presente', gloss: [['eu apresento', 'I present'], ['um presente', 'a present']] },
        { th: 'Thirteen, thirty', en: 'treze, trinta', gloss: [['treze', 'Thirteen'], ['trinta', 'thirty']] },
        { th: 'Fifteen, fifty', en: 'quinze, cinquenta', gloss: [['quinze', 'Fifteen'], ['cinquenta', 'fifty']] },
      ] },
    ],
    words: [
      { id: 'song-a-record', en: 'um disco, um recorde', th: 'A record' },
      { id: 'song-to-record', en: 'gravar', th: 'To record' },
      { id: 'song-a-present', en: 'um presente', th: 'A present' },
      { id: 'song-to-present', en: 'apresentar', th: 'To present' },
    ],
    more: [
    ],
  },
  {
    id: 'twinkle',
    title: 'Twinkle, Twinkle, Little Star',
    titleEn: 'Brilha, brilha, estrelinha',
    artist: 'Jane Taylor, 1806 · canção infantil',
    source: 'https://en.wikipedia.org/wiki/Twinkle,_Twinkle,_Little_Star',
    sourceLabel: 'Sobre a canção',
    video: '',
    about: 'A canção de ninar que toda criança de língua inglesa conhece, com a melodia de Brilha, brilha, estrelinha. Repare no i longo de sky e high: soa ai, como em pai.',
    sections: [
      { name: 'Estrofe', lines: [
        { th: 'Twinkle, twinkle, little star,', en: 'brilha, brilha, estrelinha,', gloss: [['brilha, brilha', 'Twinkle, twinkle'], ['estrelinha', 'little star']] },
        { th: 'How I wonder what you are!', en: 'como eu me pergunto o que você é!', gloss: [['como', 'How'], ['eu me pergunto', 'I wonder'], ['o que', 'what'], ['você é', 'you are']] },
        { th: 'Up above the world so high,', en: 'lá no alto, acima do mundo, tão alto,', gloss: [['lá no alto', 'Up'], ['acima', 'above'], ['do mundo', 'the world'], ['tão alto', 'so high']] },
        { th: 'Like a diamond in the sky.', en: 'como um diamante no céu.', gloss: [['como', 'Like'], ['um diamante', 'a diamond'], ['no céu', 'in the sky']] },
      ] },
    ],
    words: [
      { id: 'song-star', en: 'uma estrela', th: 'A star' },
      { id: 'song-little', en: 'pequeno, pequena', th: 'Little' },
      { id: 'song-sky', en: 'o céu', th: 'The sky' },
      { id: 'song-world', en: 'o mundo', th: 'The world' },
    ],
    more: [
      { id: 'song-high', en: 'alto, no alto', th: 'High' },
      { id: 'song-wonder', en: 'eu me pergunto', th: 'I wonder' },
    ],
  },
  {
    id: 'row',
    title: 'Row, Row, Row Your Boat',
    titleEn: 'Rema, rema, rema o teu barco',
    artist: 'Canção infantil, 1852',
    source: 'https://en.wikipedia.org/wiki/Row,_Row,_Row_Your_Boat',
    sourceLabel: 'Sobre a canção',
    video: '',
    about: 'Uma canção de quatro frases que se canta em cânone: cada voz começa quando a anterior chega à segunda frase. Pratique o r do inglês, com a língua para trás, e o i longo de dream.',
    sections: [
      { name: 'Cânone', lines: [
        { th: 'Row, row, row your boat', en: 'rema, rema, rema o teu barco', gloss: [['rema, rema, rema', 'Row, row, row'], ['o teu barco', 'your boat']] },
        { th: 'Gently down the stream.', en: 'suavemente rio abaixo.', gloss: [['suavemente', 'Gently'], ['rio abaixo', 'down the stream']] },
        { th: 'Merrily, merrily, merrily, merrily,', en: 'alegremente, alegremente, alegremente, alegremente,', gloss: [['alegremente, alegremente, alegremente, alegremente', 'Merrily, merrily, merrily, merrily']] },
        { th: 'Life is but a dream.', en: 'a vida não é mais que um sonho.', gloss: [['a vida', 'Life'], ['não é mais que', 'is but'], ['um sonho', 'a dream']] },
      ] },
    ],
    words: [
      { id: 'song-boat', en: 'um barco', th: 'A boat' },
      { id: 'song-life', en: 'a vida', th: 'Life' },
      { id: 'song-dream', en: 'um sonho', th: 'A dream' },
    ],
    more: [
      { id: 'song-gently', en: 'suavemente', th: 'Gently' },
      { id: 'song-stream', en: 'um riacho, a correnteza', th: 'A stream' },
    ],
  },
  {
    id: 'grace',
    title: 'Amazing Grace',
    titleEn: 'Graça maravilhosa',
    artist: 'John Newton, 1779 · hino',
    source: 'https://en.wikipedia.org/wiki/Amazing_Grace',
    sourceLabel: 'Sobre o hino',
    video: '',
    about: 'O hino mais cantado em inglês, escrito por um antigo capitão de navios negreiros que se arrependeu. Aqui está a primeira estrofe.',
    sections: [
      { name: 'Estrofe 1', lines: [
        { th: 'Amazing grace, how sweet the sound', en: 'maravilhosa graça, que doce o som', gloss: [['maravilhosa', 'Amazing'], ['graça', 'grace'], ['que doce', 'how sweet'], ['o som', 'the sound']] },
        { th: 'That saved a wretch like me!', en: 'que salvou um miserável como eu!', gloss: [['que salvou', 'That saved'], ['um miserável', 'a wretch'], ['como eu', 'like me']] },
        { th: 'I once was lost, but now am found,', en: 'eu estava perdido, mas agora fui achado,', gloss: [['eu estava perdido', 'I once was lost'], ['mas agora', 'but now'], ['fui achado', 'am found']] },
        { th: 'Was blind, but now I see.', en: 'eu era cego, mas agora vejo.', gloss: [['eu era cego', 'Was blind'], ['mas agora', 'but now'], ['vejo', 'I see']] },
      ] },
    ],
    words: [
      { id: 'song-grace', en: 'a graça', th: 'Grace' },
      { id: 'song-sweet', en: 'doce', th: 'Sweet' },
      { id: 'song-sound', en: 'um som', th: 'A sound' },
      { id: 'song-saved', en: 'salvou', th: 'Saved' },
    ],
    more: [
      { id: 'song-blind', en: 'cego', th: 'Blind' },
      { id: 'song-found', en: 'achado, encontrado', th: 'Found' },
    ],
  },
  {
    id: 'psalm',
    title: 'The Lord is my shepherd',
    titleEn: 'O Senhor é o meu pastor (Salmo 23:1–3)',
    artist: 'Salmo 23:1–3 · Bíblia King James, 1611',
    source: '',
    video: '',
    about: 'Os primeiros versículos do Salmo 23 na Bíblia King James, a Bíblia inglesa dos últimos quatrocentos anos. O inglês é antigo e solene, como o de Almeida em português (o sentido aqui segue Almeida): shall not want é nada me faltará; maketh e leadeth são formas antigas de makes e leads.',
    sections: [
      { name: 'Versículo 1', lines: [
        { th: 'The Lord is my shepherd;', en: 'O Senhor é o meu pastor,', gloss: [['O Senhor', 'The Lord'], ['é', 'is'], ['o meu pastor', 'my shepherd']] },
        { th: 'I shall not want.', en: 'nada me faltará.', gloss: [['nada me faltará', 'I shall not want']] },
      ] },
      { name: 'Versículos 2 e 3', lines: [
        { th: 'He maketh me to lie down in green pastures:', en: 'Deitar-me faz em verdes pastos,', gloss: [['Deitar-me faz', 'He maketh me to lie down'], ['em verdes pastos', 'in green pastures']] },
        { th: 'He leadeth me beside the still waters.', en: 'guia-me mansamente a águas tranquilas.', gloss: [['guia-me mansamente', 'He leadeth me'], ['a', 'beside'], ['águas tranquilas', 'the still waters']] },
        { th: 'He restoreth my soul.', en: 'Refrigera a minha alma.', gloss: [['Refrigera', 'He restoreth'], ['a minha alma', 'my soul']] },
      ] },
    ],
    words: [
      { id: 'song-lord', en: 'o Senhor', th: 'The Lord' },
      { id: 'song-shepherd', en: 'um pastor', th: 'A shepherd' },
      { id: 'song-green', en: 'verde', th: 'Green' },
      { id: 'song-soul', en: 'a alma', th: 'The soul' },
    ],
    more: [
      { id: 'song-waters', en: 'as águas', th: 'The waters' },
      { id: 'song-lie-down', en: 'deitar-se', th: 'To lie down' },
    ],
  },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const song of window.SONGS) {
  for (const sec of song.sections || []) for (const line of sec.lines) if (!line.rom) line.rom = window.LANG.romanize(line.th);
  for (const w of [...song.words, ...(song.more || [])]) if (!w.rom) w.rom = window.LANG.romanize(w.th);
}

// Each song's words become a unit in Words (the key ones first), with spaced review like everything else.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Música · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}

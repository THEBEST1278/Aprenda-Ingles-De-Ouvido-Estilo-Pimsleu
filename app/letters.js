// The sounds of English, for the Sounds tab: those Portuguese lacks, those it writes another way, and silent letters.
// 
// Each item is one sound.
//   th      – how it is written (shown large)
//   name    – a key word that has it, said by the English voice
//   rom     – the word in the pronunciation guide (from app/lang.js)
//   kind    – 'vowel', 'cons' or 'spell'
//   sound   – the sound in the guide, short: shown large on the card
//   say     – what the narrator explains
//   example – a sentence with the sound {th, en}
//   spell   – the letters that write it, to light them in the example
// A native speaker should check every example (docs/REVIEW.md).

(() => {
  const S = (key, kind, th, name, sound, say, example, spell) => ({ id: 'L:' + key, th, name, kind, sound, say, example, spell: spell || [th.toLowerCase()] });
  const ex = (th, en) => ({ th, en });

  window.LETTERS = {
    groups: [
      {
        key: 'long-short', title: 'Sons 1 · Vogais longas e curtas',
        items: [
          S('ee', 'vowel', 'ee', 'see', 'ii', 'O i longo: estique os lábios como num sorriso e segure o som. Escreve-se ee, ea ou só e', ex('Nice to meet you.', 'Prazer em conhecer você.'), ['ee', 'ea']),
          S('i', 'vowel', 'i', 'sit', 'i', 'O i curto não existe em português: relaxe a boca, entre o i e o ê. Se você alongar, sit vira seat, assento', ex('This is it.', 'É isto.'), ['i']),
          S('oo', 'vowel', 'oo', 'food', 'uu', 'O u longo: lábios redondos, como em uva, e segure o som', ex('Food for you, too.', 'Comida para você também.'), ['oo', 'ou']),
          S('u-good', 'vowel', 'oo', 'good', 'u', 'O u curto: relaxado, sem arredondar muito os lábios. Good, book, would', ex('Good book.', 'Bom livro.'), ['oo', 'ou']),
          S('a-cat', 'vowel', 'a', 'cat', 'ae', 'O a de cat: abra a boca como para o a, mas diga é. Fica entre os dois', ex('That black cat.', 'Aquele gato preto.'), ['a']),
          S('u-cup', 'vowel', 'u', 'cup', 'a', 'O u de cup não é um u: é um a curto e relaxado, com a boca meio aberta. Assim soam bus, much, love', ex('A cup of love.', 'Uma xícara de amor.'), ['u', 'o']),
          S('o-hot', 'vowel', 'o', 'hot', 'aa', 'O o de hot: nos Estados Unidos é um a bem aberto, como em pá', ex('A hot dog.', 'Um cachorro-quente.'), ['o']),
          S('e-bed', 'vowel', 'e', 'bed', 'é', 'O e de bed: como o é de pé, curto', ex('Get some rest.', 'Descanse um pouco.'), ['e']),
        ],
      },
      {
        key: 'glides', title: 'Sons 2 · Vogais que deslizam',
        items: [
          S('ay', 'vowel', 'ay', 'day', 'ei', 'O a longo do inglês soa ei, como em lei: day, name, great', ex('Have a great day.', 'Tenha um ótimo dia.'), ['ay', 'a', 'ea']),
          S('o-go', 'vowel', 'o', 'go', 'ou', 'O o longo desliza para o u: os lábios se fecham no fim. Go, no, home', ex('No, go home.', 'Não, vá para casa.'), ['o']),
          S('i-my', 'vowel', 'i', 'my', 'ai', 'O i longo soa ai, como em pai: my, I, time, nice', ex('I like my time.', 'Gosto do meu tempo.'), ['i', 'y']),
          S('ow', 'vowel', 'ow', 'now', 'au', 'ow e ou muitas vezes soam au, como em mau: now, how, house', ex('How about now?', 'Que tal agora?'), ['ow', 'ou']),
          S('oy', 'vowel', 'oy', 'boy', 'ói', 'oy e oi soam como em herói: boy, toy, coin', ex('A boy with a toy.', 'Um menino com um brinquedo.'), ['oy', 'oi']),
          S('er', 'vowel', 'er', 'her', 'er', 'er, ir, ur soam iguais: uma vogal escura com a língua curvada para trás, como o r do interior. Her, first, turn', ex('Her first word.', 'A primeira palavra dela.'), ['er', 'ir', 'ur', 'or']),
          S('schwa', 'vowel', 'a', 'about', 'a', 'A vogal sem força: fora da sílaba forte, quase toda vogal vira um som curto e fraco, como o a final de casa. About, banana, the', ex('A banana for the baby.', 'Uma banana para o bebê.'), ['a']),
        ],
      },
      {
        key: 'consonants', title: 'Sons 3 · Consoantes novas',
        items: [
          S('th', 'cons', 'th', 'think', 'th', 'O th sem voz: a ponta da língua entre os dentes, e sopre. Não é t, nem s, nem f', ex('Thank you, I think so.', '{Obrigado|Obrigada}, acho que sim.'), ['th']),
          S('dh', 'cons', 'th', 'this', 'dh', 'O th com voz: a língua no mesmo lugar, mas com zumbido. This, the, mother. Não é d nem z', ex('This is my mother.', 'Esta é a minha mãe.'), ['th']),
          S('v', 'cons', 'v', 'very', 'v', 'O v é como em português. No fim da palavra, termine nele, sem um i depois: five, love, live', ex('Very good.', 'Muito bom.'), ['v']),
          S('z', 'cons', 'z', 'zoo', 'z', 'O z zumbe, como em zero. Muitos s também soam z: is, was, easy, please', ex('It\'s easy.', 'É fácil.'), ['z', 's']),
          S('sh', 'cons', 'sh', 'she', 'sh', 'sh soa como o ch de chave: she, shop, fish', ex('She\'s in the shop.', 'Ela está na loja.'), ['sh']),
          S('ch', 'cons', 'ch', 'chair', 'tch', 'ch soa tch, como em tchau: chair, check. Sem o t, chair vira share, compartilhar', ex('Check, please.', 'A conta, por favor.'), ['ch']),
          S('j', 'cons', 'j', 'job', 'dj', 'j soa dj, como em jeans: job, just, George. Comece com o d', ex('Just a job.', 'Só um trabalho.'), ['j', 'g']),
          S('h', 'cons', 'h', 'hello', 'h', 'O h é um sopro leve, como o rr de carro, mas suave: hello, how, home. E o r inglês nunca soa assim', ex('Hello! How are you?', 'Olá! Como vai você?'), ['h']),
          S('y', 'cons', 'y', 'yes', 'y', 'O y é um i rápido, como em iogurte: yes, you, year', ex('Yes, you can.', 'Sim, você pode.'), ['y']),
          S('w', 'cons', 'w', 'we', 'w', 'O w é um u rápido, com os lábios redondos, como em quase: we, water, what', ex('We want water.', 'Queremos água.'), ['w', 'wh']),
          S('r', 'cons', 'r', 'red', 'r', 'O r do inglês não é o rr de carro: a língua se curva para trás e não toca em nada. Red não é head, cabeça', ex('Red or green?', 'Vermelho ou verde?'), ['r']),
        ],
      },
      {
        key: 'endings', title: 'Sons 4 · Começos e finais',
        items: [
          S('s-start', 'spell', 'st', 'street', 's', 'Nenhuma dessas palavras começa com i: street, school, Spanish começam direto no s. Não diga istreet', ex('Spanish school.', 'Uma escola espanhola.'), ['st', 'sc', 'sp', 'sm', 'sn']),
          S('ed-t', 'spell', '-ed', 'worked', 't', 'O -ed do passado soa t depois de p, k, s, sh, ch, f: worked, helped, washed. Sem vogal', ex('I worked and walked.', 'Trabalhei e caminhei.'), ['ed']),
          S('ed-d', 'spell', '-ed', 'played', 'd', 'Depois dos outros sons, o -ed soa d, sem vogal: played, called, lived', ex('I called and played.', 'Liguei e joguei.'), ['ed']),
          S('ed-id', 'spell', '-ed', 'wanted', 'id', 'Só depois de t ou d o -ed é uma sílaba, id: wanted, needed', ex('I wanted and needed it.', 'Eu queria e precisava disso.'), ['ed']),
          S('s-z', 'spell', '-s', 'dogs', 'z', 'O -s do plural zumbe, z, depois de um som com voz: dogs, kids, days. Depois de p, t, k, f é s: cats', ex('Dogs and cats.', 'Cachorros e gatos.'), ['s']),
          S('es', 'spell', '-es', 'buses', 'iz', 'Depois de s, z, sh, ch, j o -es é uma sílaba: buses, watches, pages', ex('Two buses.', 'Dois ônibus.'), ['es']),
          S('ng', 'cons', 'ng', 'sing', 'ng', 'O ng é um som só, lá atrás na boca, como o n de manga. O g não se ouve sozinho: sing', ex('Sing a song.', 'Cante uma canção.'), ['ng']),
          S('final', 'spell', 'd', 'bad', 'd', 'O inglês termina palavras em consoante, sem vogal depois: cat, bad, back. Não diga béqui: pare na consoante', ex('The bread is good.', 'O pão está bom.'), ['d']),
        ],
      },
      {
        key: 'silent', title: 'Sons 5 · Letras mudas',
        items: [
          S('silent-e', 'spell', 'e', 'make', 'ei', 'O e final não soa, mas muda a vogal anterior: mad é louco, made é feito; hat é chapéu, hate é odiar', ex('I made a cake.', 'Fiz um bolo.'), ['e']),
          S('gh', 'spell', 'gh', 'night', 'ai', 'gh quase nunca soa: night, light, eight, daughter', ex('Good night.', 'Boa noite.'), ['gh']),
          S('kn', 'spell', 'kn', 'know', 'n', 'kn no começo é só n: know, knife, knee', ex('I know.', 'Eu sei.'), ['kn']),
          S('wr', 'spell', 'wr', 'write', 'r', 'wr no começo é só r: write, wrong', ex('Write it down.', 'Anote.'), ['wr']),
          S('mb', 'spell', 'mb', 'climb', 'm', 'mb no fim é só m: climb, thumb, comb', ex('Climb the tree.', 'Suba na árvore.'), ['mb']),
          S('alk', 'spell', 'l', 'walk', 'ó', 'Em walk, talk e could, should, would o l não soa', ex('Let\'s talk and walk.', 'Vamos conversar e caminhar.'), ['l']),
          S('h-silent', 'spell', 'h', 'hour', 'au', 'Só poucas palavras têm h mudo, como em português: hour, honest. As outras têm o sopro', ex('In one hour.', 'Em uma hora.'), ['h']),
        ],
      },
    ],
  };

  // The guide for key words and examples comes from app/lang.js.
  for (const g of window.LETTERS.groups) for (const it of g.items) {
    it.rom = it.rom || window.LANG.romanize(it.name);
    if (it.example && !it.example.rom) it.example.rom = window.LANG.romanize(it.example.th);
  }
})();

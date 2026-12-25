# Aprenda inglês de ouvido

*English by ear*

Um curso grátis de **inglês americano**, que se aprende **ouvindo e falando, sem precisar ler no começo**. É como o
Pimsleur e o Anki juntos. O narrador fala português; as vozes falam inglês. Como o inglês não se diz como se escreve, o
curso treina desde a primeira semana **os sons que o português não tem** (o *th*, o i curto, as consoantes no fim das
palavras) e **o acento**, a sílaba forte de cada palavra.

Foi feito a partir de [Learn Thai by Ear](https://github.com/newhopelaw/learn-thai) de NewhopeLaw: o mesmo método e o
mesmo motor, com o app em português e o inglês como língua a aprender.

## Como usar

1. **Todo dia: Palavras.** Toque em Começar. Uns 15 minutos.
2. **Depois de cada unidade: Conversar.** A lição põe as palavras numa conversa. Sem usar as mãos, de 20 a 30 minutos.
3. **A partir da segunda semana: Sons.** Os sons do inglês, alguns minutos por dia.
4. **Alguns minutos, quando puder: Ouvir › Ouça o acento e Sons difíceis.**

O cartão **Hoje** em Palavras sempre diz o que vem depois. Veja [docs/FIRST-MONTH.md](docs/FIRST-MONTH.md).

## A pronúncia

- **Um guia de pronúncia com as letras do português,** com a sílaba forte em MAIÚSCULAS: *hello* é *ha-LOU*,
  *water* é *WÓ-ter*, *tomorrow* é *ta-MAA-rou*. *th* é o th de *think*, *dh* o de *this*; *ii* é o i longo, *i* o i
  curto; *h* é um sopro leve. Vem do [CMU Pronouncing Dictionary](https://github.com/cmusphinx/cmudict), com
  `tools/pron.py`.
- **Sons:** 41 cartões em 5 grupos: vogais longas e curtas, vogais que deslizam, consoantes, como as palavras começam e
  terminam (*street* sem i na frente; os três -ed; os três -s) e as letras mudas.
- **Sons › Acento:** a sílaba forte, com uma cor e um desenho para cada lugar; as palavras que só mudam pelo acento (*a
  RE-cord*, *to re-CORD*; *thir-TEEN*, *THIR-ty*).
- **Ouvir › Ouça o acento** e **Sons difíceis:** pares como *sheep / ship*, *bad / bed*, *three / tree*.
- **Toque em qualquer palavra** no texto que se ilumina: o cartão dela mostra as sílabas, como se diz e o que significa.

## O método

- **Palavras** são cartões de áudio com repetição espaçada. Cada frase tem dois cartões: *O que significa?* (inglês →
  português) e *Como se diz…?* (português → inglês).
- **Conversar** é uma lição no estilo Pimsleur para cada unidade, em volta de uma conversa entre David e Sarah
  ([app/dialogues.js](app/dialogues.js)).
- **Músicas:** um canto do acento escrito para o curso, *Twinkle, Twinkle, Little Star* (1806), *Row, Row, Row Your Boat*
  (1852), *Amazing Grace* (1779) e o Salmo 23 na Bíblia King James (1611).
- **Famílias de palavras:** *help*, *helpful*, *helpless*; e as palavras em -tion, que são as de -ção.

### As vozes

As vozes são as vozes neurais da Microsoft em inglês americano, Andrew (aqui David) e Ava (Sarah), feitas com
[edge-tts](https://github.com/rany2/edge-tts) (`tools/generate_audio.py`). O narrador em português é a voz do navegador.
As gravações de um falante nativo substituem as vozes de computador frase por frase: são feitas em
[record.html](record.html), com os passos de [docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md).

## Estado

- **A1, unidades 1 a 30** e **A2, unidades 31 a 36**: 508 frases, 36 conversas, frases novas para ouvir em 36 grupos, 5
  músicas.
- Cada frase deve ser revisada por um falante nativo: [docs/REVIEW.md](docs/REVIEW.md).

## Como está organizado

```
index.html              o app
app/lang.js             o que o motor precisa saber do inglês: vozes, guia de pronúncia, sílabas
app/pron.js             o guia de pronúncia de cada palavra (tools/pron.py)
app/course.js           o curso: unidades e frases  ← aqui se acrescenta
app/dialogues.js        uma conversa para cada unidade
app/lexicon.js          o significado de cada palavra, para o cartão da palavra
app/letters.js          os sons, para a aba Sons
app/tones.js            a tabela do acento, os pares de acento e de sons
app/drills.js           frases novas para Ouvir
app/etymology.js        de onde vêm as palavras, e as famílias
app/songs.js            as músicas
app/app.js              o motor (do curso de tailandês), em português
audio/male, audio/female    as vozes de computador (tools/generate_audio.py)
audio/native            as gravações de um falante nativo (tools/add_native.py)
worker/                 a sincronização entre aparelhos (um Cloudflare Worker)
```

### Acrescentar frases

Acrescente um item a uma unidade de `app/course.js`. As notas são em português; o que vai entre [colchetes] é dito pela
voz em inglês:

```js
I('want-tea', 'um chá, por favor', 'A tea, please.', 'O ii longo de [tea].'),
```

E depois:

```sh
pip install edge-tts cmudict pyphen
python3 tools/pron.py               # o guia de pronúncia das palavras novas
node tools/check_course.js          # erros: palavras sem guia, repetidas, sem significado
python3 tools/generate_audio.py     # as vozes para cada frase nova
node tools/recording_list.js        # as listas para gravar
sh tools/bump.sh                    # versão nova, para os apps instalados se atualizarem
```

## Baralho do Anki

O curso todo (menos as músicas) é também um baralho do Anki, com as mesmas gravações. `.github/workflows/anki.yml` o refaz
sempre que o curso ou os áudios mudam e o anexa à [versão anki](../../releases/tag/anki); a aba Ajuda tem o link. Para
fazer você mesmo: `pip install genanki && python tools/make_anki.py`.

## Publicar

O app são arquivos estáticos: não há nada para compilar. Com **GitHub Pages**: **Settings › Pages**, **Deploy from a
branch**, branch `main`, pasta `/ (root)`. A sincronização entre aparelhos roda num Cloudflare Worker (`worker/`), no
endereço `syncUrl` de `app/lang.js`.

## Licença

CC BY-SA 4.0, como o curso de tailandês de que ele vem. Veja [LICENSE](LICENSE). O guia de pronúncia vem do CMU Pronouncing
Dictionary (licença BSD de duas cláusulas, Carnegie Mellon University).

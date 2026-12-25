// New sentences for listening practice: things the learner has never heard, made only of words they know.
// They are not taught anywhere else and not reviewed. One group per unit, opened when its words are learned;
// the sentences of a group are alike on purpose: the wrong answers offered are the meanings of the others.
//   [English, meaning]   (the pronunciation guide comes from app/lang.js at the end of this file)
// node tools/check_course.js checks them too.
(() => {
const S = (unit, ...items) => ({ unit, items: items.map(([th, en]) => [th, null, en]) });
window.SENTENCES = [
  S('greetings', ['Good evening! How are you?', 'Boa noite! Como vai você?'], ['Fine, thanks.', 'Bem, {obrigado|obrigada}.'], ['Hi! Bye!', 'Oi! Tchau!'], ['Good night, Mom.', 'Boa noite, mãe.']),
  S('getting-by', ['I don\'t speak Portuguese.', 'Não falo português.'], ['Do you understand?', 'Você entende?'], ['Repeat that more slowly.', 'Repita isso mais devagar.'], ['I don\'t know what this is.', 'Não sei o que é isto.']),
  S('numbers', ['I\'m twenty.', 'Tenho vinte anos.'], ['Three and four is seven.', 'Três e quatro são sete.'], ['One hundred and one.', 'Cento e um.'], ['How many? Five?', 'Quantos? Cinco?']),
  S('money', ['It\'s ten dollars.', 'São dez dólares.'], ['That\'s very cheap!', 'Isso é muito barato!'], ['Can I pay in cash?', 'Posso pagar em dinheiro?'], ['I don\'t need a bag.', 'Não preciso de sacola.']),
  S('want-have-can', ['I don\'t want coffee.', 'Não quero café.'], ['Do you have tea?', 'Você tem chá?'], ['I need water.', 'Preciso de água.'], ['Can I do it here?', 'Posso fazer isso aqui?']),
  S('question-words', ['Where are you going?', 'Aonde você vai?'], ['Who is there?', 'Quem está aí?'], ['Why are you here?', 'Por que você está aqui?'], ['Where is this from?', 'De onde é isto?']),
  S('cafe', ['Two coffees, please.', 'Dois cafés, por favor.'], ['Tea with milk.', 'Chá com leite.'], ['A large coffee to go.', 'Um café grande para viagem.'], ['A glass of water, no ice.', 'Um copo de água, sem gelo.']),
  S('food', ['I love fish.', 'Adoro peixe.'], ['I don\'t eat chicken.', 'Não como frango.'], ['This soup is delicious!', 'Esta sopa está uma delícia!'], ['Bread, please.', 'Pão, por favor.']),
  S('market', ['Do you have another size?', 'Tem outro tamanho?'], ['Can I see this?', 'Posso ver isto?'], ['Where is the store?', 'Onde fica a loja?'], ['I\'ll take two.', 'Vou levar dois.']),
  S('directions', ['The bank is on the right.', 'O banco fica à direita.'], ['Turn left, then go straight.', 'Vire à esquerda, depois siga em frente.'], ['It\'s very far.', 'É muito longe.'], ['The subway is near here.', 'O metrô fica perto daqui.']),
  S('transport', ['I\'m going by bus.', 'Vou de ônibus.'], ['Two tickets, please.', 'Duas passagens, por favor.'], ['Where is the stop?', 'Onde fica o ponto?'], ['I need a taxi.', 'Preciso de um táxi.']),
  S('airport', ['I\'m from Portugal.', 'Sou de Portugal.'], ['For one week.', 'Por uma semana.'], ['Where is the exit?', 'Onde fica a saída?'], ['This is my luggage.', 'Esta é a minha bagagem.']),
  S('hotel', ['I don\'t have a key.', 'Não tenho chave.'], ['Breakfast is at eight.', 'O café da manhã é às oito.'], ['A room for one night.', 'Um quarto para uma noite.'], ['The wifi doesn\'t work.', 'O wifi não funciona.']),
  S('about-you', ['I live in Texas.', 'Moro no Texas.'], ['Are you a student?', 'Você é estudante?'], ['I\'m forty.', 'Tenho quarenta anos.'], ['I\'m learning Portuguese.', 'Estou aprendendo português.']),
  S('family', ['I have a sister.', 'Tenho uma irmã.'], ['My dad is a doctor.', 'Meu pai é médico.'], ['Is this your son?', 'Este é o seu filho?'], ['I don\'t have kids.', 'Não tenho filhos.']),
  S('free-time', ['I love music.', 'Adoro música.'], ['Do you like sports?', 'Você gosta de esportes?'], ['Let\'s go to the park.', 'Vamos ao parque.'], ['I\'m busy on Saturday.', 'No sábado estou {ocupado|ocupada}.']),
  S('days', ['See you on Monday.', 'Até segunda-feira.'], ['Today is Friday!', 'Hoje é sexta-feira!'], ['I work every day.', 'Trabalho todos os dias.'], ['Not today. Tomorrow.', 'Hoje não. Amanhã.']),
  S('telling-time', ['It\'s six thirty.', 'São seis e meia.'], ['At nine in the morning.', 'Às nove da manhã.'], ['I\'m early!', 'Cheguei cedo!'], ['In ten minutes.', 'Em dez minutos.']),
  S('weather', ['It\'s cold today.', 'Está frio hoje.'], ['Is it raining?', 'Está chovendo?'], ['It\'s hot in the summer.', 'No verão faz calor.'], ['It\'s windy and cloudy.', 'Está ventando e nublado.']),
  S('feelings', ['Are you tired?', 'Você está {>cansado|cansada}?'], ['I\'m very happy today.', 'Hoje estou muito feliz.'], ['Don\'t be sad.', 'Não fique triste.'], ['I miss my mom.', 'Sinto falta da minha mãe.']),
  S('health', ['My head hurts.', 'Minha cabeça dói.'], ['I need medicine.', 'Preciso de remédio.'], ['Where is the doctor?', 'Onde está o médico?'], ['I don\'t have a fever.', 'Não estou com febre.']),
  S('phone', ['Call me later.', 'Me liga mais tarde.'], ['Who is this?', 'Quem fala?'], ['I can\'t hear you, Mom.', 'Não estou ouvindo você, mãe.'], ['Text me your number.', 'Me manda o seu número.']),
  S('city', ['The school is near the park.', 'A escola fica perto do parque.'], ['Is there a bank here?', 'Tem um banco aqui?'], ['I live downtown.', 'Moro no centro.'], ['What street is it on?', 'Em que rua fica?']),
  S('faith', ['God bless your family.', 'Deus abençoe a sua família.'], ['I believe in you.', 'Acredito em você.'], ['We go to church on Sunday.', 'Vamos à igreja no domingo.'], ['Thank God it\'s Friday!', 'Graças a Deus é sexta-feira!']),
  S('reactions', ['Really? Wow!', 'Sério? Uau!'], ['That\'s great!', 'Que ótimo!'], ['Oh no! That\'s too bad.', 'Ah, não! Que pena.'], ['Good luck tomorrow!', 'Boa sorte amanhã!']),
  S('home', ['Come in, please.', 'Entra, por favor.'], ['The kitchen is small.', 'A cozinha é pequena.'], ['Mom is going to bed.', 'Mamãe vai dormir.'], ['Turn on the light.', 'Acende a luz.']),
  S('problems', ['I lost my phone.', 'Perdi meu celular.'], ['My car is broken.', 'Meu carro está quebrado.'], ['Call the doctor!', 'Chame o médico!'], ['Something is wrong with the wifi.', 'Tem algo errado com o wifi.']),
  S('opinions', ['I think so too.', 'Eu também acho.'], ['Maybe tomorrow.', 'Talvez amanhã.'], ['I prefer coffee.', 'Prefiro café.'], ['It doesn\'t matter to me.', 'Para mim não importa.']),
  S('work', ['I work at a bank.', 'Trabalho num banco.'], ['My boss is very nice.', 'Meu chefe é muito gentil.'], ['I have a meeting at ten.', 'Tenho uma reunião às dez.'], ['Do you work on Saturday?', 'Você trabalha no sábado?']),
  S('describing', ['It\'s a new house.', 'É uma casa nova.'], ['The city is very old.', 'A cidade é muito velha.'], ['It\'s too small.', 'É pequeno demais.'], ['Small, but beautiful.', 'Pequeno, mas bonito.']),
  S('past', ['Yesterday I read a book.', 'Ontem li um livro.'], ['We were at the park.', 'Estávamos no parque.'], ['It was very cold.', 'Estava muito frio.'], ['What did you buy?', 'O que você comprou?']),
  S('future', ['Tomorrow I\'ll be home.', 'Amanhã vou estar em casa.'], ['We\'re going to travel.', 'Vamos viajar.'], ['I\'m going to learn English.', 'Vou aprender inglês.'], ['What are you going to do?', 'O que você vai fazer?']),
  S('doing-now', ['I\'m going to the store now.', 'Estou indo à loja agora.'], ['Mom is cooking dinner.', 'Mamãe está fazendo o jantar.'], ['What is he doing?', 'O que ele está fazendo?'], ['We\'re waiting for the bus.', 'Estamos esperando o ônibus.']),
  S('comparing', ['Tea is cheaper than coffee.', 'Chá é mais barato que café.'], ['Today is better than yesterday.', 'Hoje está melhor que ontem.'], ['It\'s the biggest city.', 'É a maior cidade.'], ['I need less.', 'Preciso de menos.']),
  S('connectors', ['Tea or coffee?', 'Chá ou café?'], ['I\'m home because it\'s raining.', 'Estou em casa porque está chovendo.'], ['Tomorrow, if you can.', 'Amanhã, se você puder.'], ['He\'s here too.', 'Ele também está aqui.']),
  S('story', ['One day I went to Chicago.', 'Um dia fui para Chicago.'], ['Then we went to the movies.', 'Depois fomos ao cinema.'], ['Suddenly it started to rain.', 'De repente começou a chover.'], ['That was a long time ago.', 'Isso foi há muito tempo.']),
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const set of window.SENTENCES) for (const it of set.items) if (!it[1]) it[1] = window.LANG.romanize(it[0]);
})();

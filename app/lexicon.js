// What each word the voices say means, for the word card (tap a word in the lit text). One line per word:
//   word|meaning|words of the Portuguese meanings that translate it in the course (to light them)|note
// Keys are words as the voices say them (app/lang.js: wordKey); each also works with a capital (Monday, New York).
// tools/check_course.js warns about any word without a meaning.
window.LEXICON = (() => {
const T = `
I|eu|
I'd|eu gostaria (I would), queria|
I'll|eu vou (fazer): o futuro, I will|
I'm|eu sou, eu estou|
I've|eu tenho (I have)|
a|um, uma|uma,um
about|sobre, de; uns, umas|uns
above|acima de|acima
accident|um acidente|um acidente,acidente
ache|uma dor|
across|do outro lado|do outro lado,outro,lado
address|o endereço|o endereço,endereço
after|depois|depois
afternoon|a tarde|tarde
ago|atrás (tempo)|atrás
agree|concordar|concordo
air|o ar|o ar,ar
airport|o aeroporto|o aeroporto,aeroporto
all|tudo, todos, inteiro|inteiro
allergic|alérgico|alérgico,alérgica
almost|quase|
also|também|também
am|sou, estou|
amazing|incrível, maravilhoso|maravilhosa
amen|amém|amém
american|americano|
an|um, uma (antes de vogal)|uma,um
and|e|e
angeles|(Los) Angeles|angeles
angry|com raiva, bravo|com raiva,raiva
anna|Anna|anna
another|outro, outra|outro,outra
any|algum, qualquer|
anything|alguma coisa, qualquer coisa|alguma coisa,alguma,coisa
anyway|enfim, de qualquer jeito|enfim
apple|uma maçã|
apply|candidatar-se|candidatar
appointment|uma consulta, um horário marcado|uma consulta,consulta,marcada
are|é, está, são, estão|está,são,é
as|tão, como, quanto|quanto,tão
at|em, às|em,às
ate|comi, comeu (passado de eat)|comi
austria|a Áustria|
away|longe, de distância|
awesome|incrível|incrível
baby|um bebê|
back|de volta, atrás; as costas|de volta,voltar,voltei,volta
bad|ruim, mau|
bag|uma sacola, uma bolsa|uma sacola,sacola
banana|uma banana|
bank|o banco|o banco,banco
bat|um morcego|
bath|o banho|
bathroom|o banheiro|o banheiro,banheiro
battery|a bateria|bateria
be|ser, estar|estar
beach|a praia|praia
beans|feijão|feijão
beautiful|bonito, bonita|bonito,bonita
beauty|a beleza|
because|porque|porque
become|tornar-se|
bed|a cama; dormir|dormir
bedroom|o quarto|o quarto,quarto
beef|carne bovina|carne bovina,bovina,carne
been|estado, sido|
before|antes|antes
believe|acreditar, creio|acredito,creio
berlin|Berlim|
beside|ao lado de|
best|o melhor|o melhor,melhor
better|melhor|melhor
bible|a Bíblia|a bíblia,bíblia
big|grande|grande
bigger|maior|maior
biggest|o maior|maior
bill|a conta (na Inglaterra)|
birthday|o aniversário|
black|preto|
bless|abençoar, abençoe|abençoe
blessed|abençoado|abençoado,abençoada
blind|cego|cego
blocks|quarteirões|quarteirões
boat|um barco|um barco,barco
book|um livro|um livro,livro
bookstore|uma livraria|
bored|entediado|entediado,entediada
boring|chato|
boss|o chefe, a chefe|chefe
boy|um menino|
boyfriend|o namorado|
brazil|o Brasil|brasil
brazilian|brasileiro|
bread|o pão|pão
break|quebrar|
breakfast|o café da manhã|o café da manhã,manhã,café
broken|quebrado|quebrado
brother|o irmão|o irmão,irmão,irmã
bus|o ônibus|o ônibus,ônibus
buses|ônibus (vários)|
business|os negócios, trabalho|trabalho
busy|ocupado|ocupado,ocupada
but|mas|mas
buy|comprar|comprou
by|com, por, de|com,de
bye|tchau|tchau
cake|um bolo|
call|ligar, chamar; uma ligação|ligar,chame,liga
called|liguei, ligou|
calling|ligando|
can|poder; posso, pode, consigo|consigo,podemos,poder,posso,pode
can't|não posso, não consigo|não posso,posso
canada|o Canadá|
car|o carro|o carro,carro
card|um cartão|cartão
care|o cuidado; importar-se|
careful|cuidadoso, cuidado|cuidado
careless|descuidado|
cash|dinheiro vivo, dinheiro|dinheiro
cat|um gato|
cats|gatos|
cell|a célula; cell phone, o celular|
cents|centavos|centavos
chair|uma cadeira|
change|o troco; mudar|o troco,troco
cheap|barato|barato
cheaper|mais barato|mais barato,barato,mais
check|a conta (no restaurante); conferir|a conta,conta
checkout|a saída do hotel, check-out|check-out,check
chef|um chefe de cozinha|
chicago|Chicago|chicago
chicken|o frango|o frango,frango
chill|relaxar|
chip|uma batata frita, um chip|
choke|engasgar|
christmas|Natal|natal
church|a igreja|a igreja,igreja
city|a cidade|a cidade,cidade
classroom|a sala de aula|
clean|limpar; limpo|limpar
climb|subir|
clock|o relógio|
closed|fechado|fechado
cloudy|nublado|nublado
coffee|o café|café
coffees|cafés|cafés
cold|frio; um resfriado|resfriado,resfriada,frio
color|a cor|cor
come|vir, entra|entrar,entra
coming|vindo, vou|vou
computer|o computador|
conditioning|(ar) condicionado|condicionado
congratulations|parabéns|parabéns
construction|a construção|construção
cook|cozinhar|cozinhar
cooking|cozinhando|
cool|legal; fresco|legal
corner|a esquina|esquerda,esquina
could|poderia, pode|pode
course|o curso; of course, claro|claro
coworker|o colega de trabalho|trabalho,colega
cup|uma xícara|
cut|cortar|
dad|pai, papai|pai
daily|diário|
dance|dançar|dançar
daughter|a filha|filhos,filha,filho
david|David|david
day|o dia|dia
days|os dias|dias
deep|fundo|
degrees|graus|graus
delayed|atrasado|atrasado
delicious|delicioso, delícia|delícia
depends|depende|depende
desert|o deserto|
dessert|a sobremesa|
diamond|um diamante|um diamante,diamante
did|fiz, fez (passado de do); em perguntas não se traduz|
didn't|não (no passado)|não
different|diferente|diferente
difficult|difícil|difícil
dinner|o jantar|o jantar,jantar
do|fazer; em perguntas não se traduz|fazer
dock|uma doca|
doctor|o médico|o médico,médico
does|faz; em perguntas não se traduz|
doesn't|não (com he, she, it)|não
dog|um cachorro|
doggy|um cachorrinho|
dogs|cachorros|
doing|fazendo|fazendo
dollar|um dólar|um dólar,dólar
dollars|dólares|dólares
don't|não|não
done|terminado, feito|terminando
down|embaixo, abaixo|abaixo
downtown|o centro|o centro,centro
dream|um sonho|um sonho,sonho
drink|beber|
drive|dirigir, carro|carro
drugstore|a farmácia, a drogaria|
dying|morrendo, acabando|acabando
early|cedo|cedo
easter|Páscoa|páscoa
easy|fácil|fácil
eat|comer, como|comeu,como
eating|comendo|comendo
educate|educar|
education|a educação|
eight|oito|oito
eighty|oitenta|oitenta
elevator|o elevador|o elevador,elevador
eleven|onze|onze
else|mais (algo mais)|mais
end|o fim|fim
english|inglês|inglês
evening|a noite (cedo)|noite
every|cada, todos os|todos os,todos
exactly|exatamente|exatamente
excited|animado, empolgado|animado,animada
excuse|desculpar, licença|licença
exit|a saída|a saída,saída
expensive|caro|caro
experience|a experiência|experiência
eyes|os olhos|
faith|a fé|a fé,fé
family|a família|a família,família
far|longe|longe
fast|rápido; o jejum|rápido
faster|mais rápido|mais rápido,rápido,mais
favorite|favorito|favorito
feel|sentir; me sinto|sentindo
fever|a febre|febre
fifteen|quinze|quinze
fifty|cinquenta|cinquenta
fill|encher|
finally|finalmente|finalmente
find|encontrar, encontro|encontro
fine|bem|bem
first|primeiro|primeiro
fish|o peixe|o peixe,peixe
five|cinco|cinco
flight|o voo|voo
flu|a gripe|
food|a comida|
fool|um bobo|
football|o futebol americano|
for|para, por|para,por
forty|quarenta|quarenta
found|achado, encontrado|encontrado,achado
four|quatro|quatro
fourteen|catorze|
france|a França|
free|livre; grátis|livre
french|francês|
friday|sexta-feira|sexta-feira,sexta,feira
friend|um amigo|
friendly|simpático|
friends|amigos|amigos
friendship|a amizade|
from|de, do|de,do
fruit|a fruta|fruta
full|cheio; completo, integral|integral
game|um jogo|um jogo,jogo
gas|a gasolina|gasolina
gate|o portão|o portão,portão
gently|suavemente|suavemente
german|alemão|
germany|a Alemanha|
get|conseguir, chegar, receber|chego
getting|descendo (getting off)|descer
glass|um copo|um copo,copo
go|ir, vai, vamos|vamos,vai,ir
god|Deus|deus
going|indo; going to, ir fazer|ir fazer,fazer,indo
gonna|going to dito rápido: vou|
good|bom, boa, bem|bom,boa,bem
goodbye|adeus, tchau|adeus,tchau
grace|a graça|a graça,graça
grandparents|os avós|avós
great|ótimo|ótimo
green|verde|verdes,verde
grocery|(loja de) alimentos, mercearia|
guitar|o violão|
had|tive, tinha (passado de have)|tive
hair|o cabelo|
half|meio, metade|
hands|as mãos|as mãos,mãos
handy|prático|
happened|aconteceu|aconteceu
happily|alegremente|
happiness|a felicidade|
happy|feliz|feliz
hat|um chapéu|
hate|odiar|
have|ter, tenho, tem|tenho,tem
he|ele|ele
he's|ele é, ele está|ele está,está,ele
head|a cabeça|cabeça
headache|dor de cabeça|dor de cabeça,cabeça
hear|ouvir, ouvindo|ouvindo
heat|o calor|
hello|olá, alô|olá,alô
help|ajuda, socorro; ajudar|socorro,ajudar,ajuda,ajudo
helper|um ajudante|
helpful|prestativo|
helpless|indefeso|
her|ela, a, lhe; dela|ela
here|aqui|aqui
here's|aqui está|aqui está,aqui,está
hi|oi|oi
high|alto|alto
hold|segurar; hold on, um momento|um momento,momento
home|a casa, o lar|casa
homework|a lição de casa|
hood|(-hood) o estado, o conjunto|
hope|esperar, espero|espero
hospital|o hospital|hospital
hot|quente|quente
hotel|o hotel|
hour|uma hora|hora
house|a casa|a casa,casa
how|como, que|como,que
how's|como está|como está,como,está
hundred|cem, cento|cento,cem
hungry|com fome, fome|com fome,fome
hurts|dói|dói
husband|o marido|marido
ice|o gelo|gelo
idea|uma ideia|uma ideia,ideia
if|se|se
in|em, no, na, de|em,no,na,de
included|incluído|incluído
increase|um aumento; aumentar|
inform|informar|
information|a informação|
injured|ferido|
insurance|o seguro|seguro
is|é, está|está,é
isn't|não é, não está|não
it|isso (como sujeito não se traduz)|isso
it's|é, está|está,é
jam|a geleia|
japanese|japonês|
jeep|um jipe|
jet|um avião a jato|
job|um emprego, um trabalho|um emprego,emprego
joke|uma piada|
just|só, apenas|só
keep|ficar com, guardar|ficar com,ficar
key|a chave|a chave,chave
kid|uma criança|criança
kids|filhos, crianças|filhos,filho,filha
kitchen|a cozinha|a cozinha,cozinha
know|saber, conhecer, sei|sei
large|grande|grande
last|último, passado, passada|passado,passada
late|tarde, atrasado|atrasado,atrasada,atraso
later|mais tarde, mais|mais tarde,tarde,mais
leadeth|guia (antigo)|guia
leaf|uma folha|
learn|aprender|aprender
learning|aprendendo|aprendendo
leave|ir embora; deixar|deixar
left|a esquerda|esquerda
less|menos|menos
let|deixar; let's, vamos|
let's|vamos|vamos
library|a biblioteca|a biblioteca,biblioteca
lie|deitar-se (lie down)|deitar-se,deitar
life|a vida|a vida,vida
light|a luz|
like|gostar, gosto; como|gosto,gosta,como
listening|ouvindo, escutando|ouvindo
little|pequeno; a little, um pouco|um pouco,pequeno,pequena,pouco
live|morar, viver, moro|moro
living|vivendo; living room, a sala|a sala,sala
long|longo, tempo|tempo
looking|procurando (looking for), olhando|procurando,olhando
looks|parece|parece
lord|o Senhor|o senhor,senhor
los|Los (Angeles)|los
lose|perder|
lost|perdido, perdi|perdido,perdida,perdi
lot|muito, muitos (a lot)|muitos,muito,muita
love|amar, adorar, adoro|adorei,adoro
luck|a sorte|sorte
lucky|sortudo|
luggage|a bagagem|a bagagem,bagagem
lunch|o almoço|o almoço,almoço
m|(a.m., p.m.: da manhã, da noite)|
made|feito, fiz (passado de make)|fiz
main|principal (Main Street, rua principal)|
make|fazer|
maketh|faz (antigo)|faz
man|um homem|
many|muitos; how many, quantos|quantos
map|o mapa|mapa
married|casado|casado,casada
martin|Martin|
matter|importar, importa|importa
may|poder (permissão), posso|posso
maybe|talvez|talvez
me|me, mim, eu|mim,me,eu
mean|querer dizer, significar|significa
meat|a carne|carne
medicine|o remédio|remédio
medium|médio|médio
meet|conhecer, encontrar|encontrar,conhecer
meeting|uma reunião|uma reunião,reunião
men|homens|
menu|o cardápio|o cardápio,cardápio
merrily|alegremente|alegremente
merry|feliz (Merry Christmas)|feliz
message|um recado, uma mensagem|um recado,recado
mike|Mike|mike
milk|o leite|leite
mind|a mente; never mind, deixa pra lá|deixa pra lá,deixa
minute|um minuto|um minuto,minuto
minutes|minutos|minutos
miss|sentir falta; perder|sentir falta,sentir,falta
missed|perdi, senti falta|
mistake|um erro|um erro,erro
misunderstand|entender mal|
mom|mãe, mamãe|mamãe,mãe
monday|segunda-feira|segunda-feira,segunda,feira
moon|a lua|
more|mais|mais
morning|a manhã|manhã
morrow|a manhã (antigo)|
mother|a mãe|
mouse|um rato|
mouth|a boca|
movies|o cinema|cinema
much|muito; how much, quanto|quanto,muito
music|a música|música
my|meu, minha, meus|minha,meus,meu
name|o nome|o nome,nome
narrow|estreito|
near|perto|perto
need|precisar, preciso|preciso,precisa
needed|precisava|
neighbor|o vizinho|vizinho,vizinha
neighborhood|o bairro|o bairro,bairro
neither|também não (me neither)|também não,também
nervous|nervoso|nervoso,nervosa
never|nunca|
new|novo, nova|novo,nova
next|próximo; ao lado (next to)|próximo,ao lado,lado
nice|bom, bonito, gentil|bonito,gentil
night|a noite|noite
nights|noites|noites
nine|nove|nove
nineteen|dezenove|dezenove
ninety|noventa|noventa
no|não, sem|não,sem
noon|o meio-dia|meio
not|não|não
now|agora|agora
number|o número|o número,número
nuts|nozes|nozes
o'clock|horas (em ponto)|horas
object|um objeto; opor-se|
of|de|de
off|desligado; descer (getting off)|descer
office|o escritório|o escritório,escritório
oh|ah|ah
okay|está bem, tudo bem|está bem,tudo bem,está,tudo
old|velho; how old, quantos anos|quantos anos,quantos,velho,velha,anos
on|em, no, na|em,no,na
once|uma vez; once upon a time, era uma vez|era uma vez,uma vez,vez
one|um, uma|uma,um
open|aberto; abrir|aberto
opinion|a opinião|opinião
or|ou|ou
out|fora|
p|(p.m.: da tarde ou da noite)|
parents|os pais|os pais,pais
paris|Paris|
park|o parque; estacionar|estacionar,o parque,parque
part|uma parte; part time, meio período|meio período,período,meio
party|uma festa|uma festa,festa
passport|o passaporte|passaporte
password|a senha|a senha,senha
past|passado; depois (hora)|
pastures|pastos|pastos
pay|pagar|pagar
peace|a paz|a paz,paz
people|as pessoas|pessoas
permit|uma licença; permitir|
pharmacy|a farmácia|farmácia
phone|o telefone, o celular|celular
photographer|o fotógrafo|
plan|planejar|planejar
plans|planos|planos
played|joguei, jogou|joguei
please|por favor|por favor,favor
police|a polícia|a polícia,polícia
port|o porto|
portugal|Portugal|portugal
portuguese|português|português
post|o correio (post office)|o correio,correio
praise|louvar|louvado
pray|orar, rezar|orar
prefer|preferir, prefiro|prefiro
present|um presente; apresentar|um presente,apresentar,apresento,presente
problem|um problema|um problema,problema
project|um projeto; projetar|
purpose|o motivo, o propósito|o motivo,motivo
quarter|um quarto, quinze|quinze
question|uma pergunta|uma pergunta,pergunta
quiet|silencioso|silencioso
quite|bastante|
rain|chover; a chuva|a chuva,chover,chuva
raining|chovendo|chovendo
rains|chove, chover|chover
rat|uma ratazana|
read|ler; li (passado, soa como red)|ler,li
ready|pronto|pronto
really|muito, mesmo, sério|muitos,muito,sério
receipt|o recibo|o recibo,recibo
recipe|uma receita|
record|um disco; gravar|um disco,gravar,disco,gravo
red|vermelho|vermelho
relatives|os parentes|
repeat|repetir, repita|repetir,repita
reservation|uma reserva|uma reserva,reserva
rest|descansar; o resto|
restaurant|um restaurante|um restaurante,restaurante
restoreth|restaura (antigo)|
restroom|o banheiro (lugar público)|
rice|o arroz|arroz
right|a direita; certo, razão|direita,razão
rise|subir|
room|um quarto, um cômodo|um quarto,quarto
rope|uma corda|
rot|apodrecer|
round|redondo; round trip, ida e volta|ida e volta,volta
row|remar|rema
sad|triste|triste
sale|a venda; on sale, em promoção|em promoção,promoção
same|a mesma, igual|a mesma,mesma
sarah|Sarah|sarah
saturday|sábado|sábado
saturn|Saturno|
saved|salvou|salvou
saw|vi, viu (passado de see)|vi
say|dizer, diz|diz
scared|assustado, medo|medo
schedule|o horário|o horário,horário
schmidt|Schmidt|
school|a escola|a escola,escola
seat|um assento|
see|ver, vejo|vejo,ver
seven|sete|sete
shall|(futuro solene)|
share|compartilhar|
she|ela|
she's|ela é, ela está|ela está,está,ela
sheep|uma ovelha|
shepherd|um pastor|um pastor,pastor
ship|um navio|
shirt|uma camisa|uma camisa,camisa
shop|uma loja|
show|mostrar|mostrar
sick|doente|doente
silva|Silva|silva
sing|cantar|
single|solteiro|solteiro,solteira
sink|uma pia|
sip|um gole|
sister|a irmã|a irmã,irmão,irmã
sit|sentar-se|
six|seis|seis
sixteen|dezesseis|
sixty|sessenta|
size|o tamanho|tamanho
sky|o céu|o céu,céu
sleeping|dormindo|dormindo
sleepy|com sono, sono|com sono,sono
slow|lento|lento
slowly|devagar|devagar
small|pequeno|pequeno,pequena
smaller|menor|menor
smells|cheira, cheirando|cheirando
snowing|nevando|nevando
so|então, por isso; tão|por isso,então,isso,tão
soccer|o futebol|futebol
some|alguns, um pouco de|
someday|algum dia|algum dia,algum
something|algo, alguma coisa|alguma coisa,alguma,coisa,algo
son|o filho|o filho,filhos,filho,filha
song|uma canção|
soon|em breve, logo|em breve,breve
sorry|desculpe|desculpe
soul|a alma|a alma,alma
sound|um som|um som,som
sounds|soa, parece|
soup|a sopa|sopa
spain|a Espanha|a espanha,espanha
spanish|espanhol|
speak|falar, falo, fala|falar,falo,fala
sports|os esportes|esportes
stand|ficar de pé|
star|uma estrela|uma estrela,estrelinha,estrela
start|começar, começo|começo
started|começou|começou
states|os Estados|estados
station|a estação, o posto|o posto,posto
stay|ficar, fico|fico
staying|ficando, ficar|ficar
still|quieto; ainda|
stolen|roubado, roubaram|roubaram
stomach|o estômago|
stomachache|dor de barriga|dor de barriga,barriga
stop|o ponto, a parada|o ponto,ponto
store|a loja|
straight|reto, em frente|em frente,frente
stream|um riacho|um riacho,riacho
street|a rua|rua
student|estudante|estudante
subway|o metrô|o metrô,metrô
success|o sucesso, o êxito|
suddenly|de repente|de repente,repente
sugar|o açúcar|açúcar
suitcase|a mala|mala
summer|o verão|verão
sun|o sol|
sunday|domingo|domingo
sunny|ensolarado, sol|sol
supermarket|o supermercado|o supermercado,supermercado
sure|certo, claro, certeza|certeza,claro
sweet|doce|doce
swim|nadar|nadar
table|uma mesa|uma mesa,mesa
take|levar, tomar, leve|levar,leve,leva
talk|falar, conversar|fala
tall|alto|alto
tank|um tanque|
taught|ensinou|
taxi|um táxi|um táxi,táxi
tea|o chá|chá
teach|ensinar|
teacher|professor, professora|professora,professor
television|a televisão|
tell|dizer, contar, conta|conta
ten|dez|dez
texas|o Texas|texas
text|uma mensagem; mandar mensagem|uma mensagem,mensagem,manda
than|que (maior que)|que
thank|agradecer; thank you, obrigado|obrigado,obrigada
thanks|obrigado|obrigado,obrigada
that|isso, aquele, aquela; que|aquele,isso,que
that's|isso é|isso é,isso
the|o, a, os, as|as,o,a
then|depois, então|depois,então
there|aí, lá; there is, tem, há|tem,aí
there's|tem, há|tem,há
these|estes, estas|estes
they|eles, elas|
they're|eles são, eles estão|estão
thing|uma coisa|
think|pensar, achar, acho|acho,acha
thirsty|com sede, sede|com sede,sede
thirteen|treze|treze
thirty|trinta|trinta
this|isto, este, esta|isto,este,esta
thousand|mil|mil
three|três|três
thursday|quinta-feira|quinta-feira,quinta,feira
ticket|uma passagem|uma passagem,passagem
tickets|passagens|passagens
till|até|
time|o tempo, a hora, a vez|o tempo,a hora,tempo,a vez,horas,hora,vez
tip|uma gorjeta|
tired|cansado|cansado,cansada
to|a, para|para
today|hoje|hoje
toilet|o vaso sanitário|
tomorrow|amanhã|amanhã
too|também; demais|também,demais
total|o total|total
towels|toalhas|toalhas
town|a cidade|
toy|um brinquedo|
train|o trem|o trem,trem
travel|viajar|viajar
tree|uma árvore|
trip|uma viagem|viagem
try|tentar, experimentar|experimentar
tuesday|terça-feira|terça-feira,terça,feira
turn|virar, vire; turn off, apagar|apaga,vire
twelve|doze|doze
twenty|vinte|vinte
twenty-one|vinte e um|
twinkle|brilhar, brilha|brilha
two|dois, duas|dois,duas
ugly|feio|feio
umbrella|um guarda-chuva|um guarda-chuva,guarda,chuva
under|embaixo de; no nome de (under the name)|no nome de,nome
understand|entender, entendo|entendo,entende
unhappy|infeliz|
united|unidos|unidos
up|em cima, para cima|
upon|sobre|
us|nós, nos|
use|usar|usar
vacate|deixar vazio, desocupar|
vacation|as férias|férias
vegetables|as verduras, os legumes|verduras
verse|um verso|
very|muito|muito,muita
vest|um colete|
vine|uma videira|
visit|visitar|visitar
visiting|visitando, visitar|visitar
waiting|esperando|esperando
wake|acordar|
wake-up|despertar (wake-up call), acordar|acordar
walk|caminhar, andar|
walked|caminhei, andei|
walking|caminhando, a pé|a pé,pé
wallet|a carteira|carteira
wanna|want to dito rápido|
want|querer, quero, quer|quero,quer
wanted|queria, quis|queria
was|era, estava, foi|estava,era,foi
wash|lavar, lave|lave
watch|um relógio; assistir|
water|a água|água
waters|as águas|as águas,águas
way|o caminho; o jeito|o caminho,caminho
we|nós|nós
we're|nós somos, nós estamos|estamos
weather|o tempo, o clima|o tempo,tempo
wednesday|quarta-feira|quarta-feira,quarta,feira
week|a semana|semana
weekend|o fim de semana|o fim de semana,semana
weeks|semanas|semanas
welcome|bem-vindo; you're welcome, de nada|bem-vindo,de nada,vindo,vinda,nada
well|bem|
went|fui, foi (passado de go)|fui
were|estávamos, eram|estávamos
west|o oeste|
what|o que, que, qual|o que,qual,que
what's|o que é, qual é|qual é,qual
when|quando|quando
where|onde, aonde|aonde,onde
whether|se (ou não)|
which|qual|qual
who|quem|quem
who's|quem é|quem
why|por que|por que
wide|largo|
wife|a esposa|esposa
wifi|o wifi|o wifi,wifi
will|(o futuro: I will, I'll)|
win|ganhar|
windy|ventando, com vento|ventando
wine|o vinho|
wing|uma asa|
winter|o inverno|inverno
with|com|com
wonder|perguntar-se|pergunto
word|uma palavra|
work|trabalhar, trabalho; o trabalho|o trabalho,trabalhar,trabalho,trabalha
worked|trabalhei|trabalhei
worker|um trabalhador|
working|trabalhando; funcionando|trabalhando,funcionando
world|o mundo|o mundo,mundo
worried|preocupado|preocupado,preocupada
worry|preocupar-se, preocupe|preocupe
worse|pior|pior
worst|o pior|o pior,pior
would|(condicional: I would like, eu gostaria)|
wow|uau|uau
wretch|um miserável|um miserável,miserável
write|escrever|
wrong|errado|errado
yam|um inhame|
ye|vocês (antigo)|
year|um ano|ano
years|anos|anos
yes|sim|sim
yesterday|ontem|ontem
yet|ainda|
york|(Nova) York|york
you|você, vocês|você
you're|você é, você está|você é
your|seu, sua|seu,sua
yourself|você mesmo|
zero|zero|zero
zip|um zíper|
zoo|o zoológico|
`;
const out = {};
for (const line of T.trim().split('\n')) {
  const [w, en, match, note] = line.split('|');
  const e = { en, match: match ? match.split(',') : [] };
  if (note) e.note = note;
  out[w] = e;
  const cap = w.charAt(0).toUpperCase() + w.slice(1), low = w.charAt(0).toLowerCase() + w.slice(1);
  if (!out[cap]) out[cap] = e;
  if (!out[low]) out[low] = e;
}
return out;
})();

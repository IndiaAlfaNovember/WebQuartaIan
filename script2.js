const dataInfo = [
    "Primeiro Pokémon de Ash, recebido do Professor Carvalho. Inicialmente desobediente, mas tornaram-se melhores amigos após Ash protegê-lo de um bando de Spearow [citation:1][citation:3].",
    "Primeiro Pokémon capturado por Ash na Floresta de Virídia. Era uma Caterpie que sonhava em evoluir. Evoluiu para Metapod e depois para Butterfree ainda nos primeiros episódios [citation:1][citation:6].",
    "Segundo Pokémon capturado por Ash. Um Pidgeotto que era frequentemente usado em batalhas. No final da temporada, evoluiu para Pidgeot e foi libertado por Ash para proteger outros Pokémon [citation:1].",
    "Pokémon que Ash encontrou em uma vila escondida, onde atuava como guardião de Pokémon abandonados. Foi capturado após Ash salvá-lo da Equipe Rocket [citation:1][citation:7].",
    "Encontrado por Ash após ser abandonado por seu treinador por ser considerado fraco. Preso em uma chuva, com sua chama na calda quase se apagando, foi salvo por Ash. Evoluiu para Charmeleon e depois para Charizard [citation:1].",
    "Antigo líder de uma gangue de Squirtle que fazia travessuras. Foi capturado por Ash após ele salvar a gangue da Equipe Rocket [citation:1].",
    "Capturado por Ash, mas imediatamente enviado ao Professor Carvalho pois Ash já tinha seis Pokémon. Evoluiu para Kingler durante a Liga Índigo, surpreendendo a todos [citation:1].",
    "Capturado por acidente por Misty quando tentava pegar um Pokémon selvagem. Vive com dores de cabeça crônicas e, quando isso acontece, liberta poderosos ataques psíquicos sem controle [citation:1][citation:3].",
    "Capturado por Brock no Monte Lua. Era parte de um bando que atacava um cientista. Mais tarde, evoluiu para Golbat [citation:1][citation:6].",
    "Um Pokémon da Equipe Rocket que tem a capacidade única de falar a língua humana. Anda sobre duas patas e é peça central nos planos para roubar o Pikachu de Ash [citation:1][citation:3]."
];

const headings = [
    "Pikachu",
    "Butterfree",
    "Pidgeot",
    "Bulbasaur",
    "Charizard",
    "Squirtle",
    "Kingler",
    "Psyduck",
    "Golbat",
    "Meowth (Equipe Rocket)"
];

const imgSrc = ["img/srhek.jpg","img/srhek.jpg","img/srhek.jpg","img/srhek.jpg","img/srhek.jpg","img/srhek.jpg","img/srhek.jpg","img/srhek.jpg","img/srhek.jpg","img/srhek.jpg"];

const imgCard = document.getElementsByClassName("img-card")
const titulo = document.getElementsByClassName("titulo")
const info = document.getElementsByClassName("info")

for(let i = 0; i < 10; i++){
    imgCard[i].setAttribute("src", imgSrc[i])
    titulo[i].textContent = headings[i]
    info[i].textContent = dataInfo[i]
}
const buttonPokedex = document.getElementById('button-pokedex');
const pokemonList = document.getElementById("pokemonList");
const telaPokedex = document.getElementById('pokedex');
let pokedexAtiva = false;

window.addEventListener('keydown', evento => {
    if (evento.key.toLowerCase() === 'p') {
        alternarPokedex();
    }
});

buttonPokedex.addEventListener('click', () => {
    alternarPokedex();
});

function alternarPokedex() {
    pokedexAtiva = !pokedexAtiva;
    telaPokedex.classList.toggle('ativo',pokedexAtiva);
}

export async function carregarListaPokemon() {

    const resposta = await fetch(
        "https://pokeapi.co/api/v2/pokemon?limit=50"
    );

    const dados = await resposta.json();

    for (const pokemon of dados.results) {

        const respostaDetalhes = await fetch(pokemon.url);
        const pokemonData = await respostaDetalhes.json();

        criarCardPokemon(pokemonData);
    }
}

function criarCardPokemon(pokemon) {

    const card = document.createElement("div");
    card.classList.add("pokemon-card");
    card.innerHTML = `
        <span class="pokemon-number">
            ${String(pokemon.id).padStart(4, "0")}
        </span>
        <img class="pokemon-card-img" src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.id}.png">
    `;
    
    card.addEventListener("click", () => {
        mostrarPokemon(pokemon);
    });

    pokemonList.appendChild(card);
}
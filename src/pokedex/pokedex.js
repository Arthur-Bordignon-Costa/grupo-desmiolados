const buttonPokedex = document.getElementById('button-pokedex');
const pokemonList = document.getElementById("pokemonList");
const telaPokedex = document.getElementById('pokedex');
const buttonFecharPokedex = document.getElementById('buttonFecharPokedex');

let pokedexAtiva = false;

window.addEventListener('keydown', evento => {
    if(evento.key.toLowerCase() === 'p' && !pokedexAtiva) {
        alternarPokedex();
    }

    if(evento.key === 'Escape' && pokedexAtiva) {
        alternarPokedex();
    }
});

buttonPokedex.addEventListener('click', () => {
    alternarPokedex();
});

buttonFecharPokedex.addEventListener('click', () => {
    alternarPokedex();
});
function alternarPokedex() {
    pokedexAtiva = !pokedexAtiva;
    telaPokedex.classList.toggle('ativo', pokedexAtiva);
}

export async function carregarListaPokemon() {

    const resposta = await fetch(
        "https://pokeapi.co/api/v2/pokemon?limit=53"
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

        <img
            class="pokemon-card-img"
            src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.id}.png"
        >
    `;

    card.addEventListener("click", () => {
        mostrarPokemon(pokemon);
    });

    pokemonList.appendChild(card);
}

const pokemonName = document.getElementById("pokemonName");
const pokemonNumber = document.getElementById("pokemonId");
const pokemonImg = document.getElementById("pokemonImage");

const statHp = document.getElementById("hp");
const statAtaque = document.getElementById("atk");
const statDefesa = document.getElementById("def");
const statAtkEspecial = document.getElementById("spatk");
const statDefEspecial = document.getElementById("spdef");
const statVelocidade = document.getElementById("speed");

const statHpProgress = document.getElementById("hpBar");
const statAtaqueProgress = document.getElementById("atkBar");
const statDefesaProgress = document.getElementById("defBar");
const statAtkEspecialProgress = document.getElementById("spatkBar");
const statDefEspecialProgress = document.getElementById("spdefBar");
const statVelocidadeProgress = document.getElementById("speedBar");

function mostrarPokemon(pokemon) {

    pokemonName.textContent = pokemon.name.toUpperCase();
    pokemonNumber.textContent = `#${pokemon.id}`;

    pokemonImg.src =
        `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/${pokemon.id}.gif`;


    const stats = pokemon.stats;
    const hp = stats.find(stat => stat.stat.name === "hp").base_stat;
    const attack = stats.find(stat => stat.stat.name === "attack").base_stat;
    const defense = stats.find(stat => stat.stat.name === "defense").base_stat;
    const specialAttack = stats.find(stat => stat.stat.name === "special-attack").base_stat;
    const specialDefense = stats.find(stat => stat.stat.name === "special-defense").base_stat;
    const speed = stats.find(stat => stat.stat.name === "speed").base_stat;

    statHp.textContent = hp;
    statAtaque.textContent = attack;
    statDefesa.textContent = defense;
    statAtkEspecial.textContent = specialAttack;
    statDefEspecial.textContent = specialDefense;
    statVelocidade.textContent = speed;

    statHpProgress.value = hp;
    statAtaqueProgress.value = attack;
    statDefesaProgress.value = defense;
    statAtkEspecialProgress.value = specialAttack;
    statDefEspecialProgress.value = specialDefense;
    statVelocidadeProgress.value = speed;
}
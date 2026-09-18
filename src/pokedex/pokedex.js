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
    telaPokedex.classList.toggle('ativo', pokedexAtiva);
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

const btnInfo = document.querySelector('.bottom-info');
const btnAtq = document.querySelector('.bottom-atq');
const btnStats = document.querySelector('.bottom-stats');
const btnEvol = document.querySelector('.bottom-evol');
const divStats = document.querySelector('.stats');
let pokemonAtualId = 1; 
const statusOriginaisHTML = divStats.innerHTML;

btnInfo.addEventListener('click', async () => {
    try {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon-species/${pokemonAtualId}`);
        if (!response.ok) throw new Error('Erro ao buscar as informações da espécie');
        const data = await response.json();
        const todasHistorias = data.flavor_text_entries.filter(entry => entry.language.name === 'en');
        if (todasHistorias.length > 0) {
            const textosLimpos = todasHistorias.map(entry => entry.flavor_text.replace(/[\n\f\r]/g, ' '));
            const historiasUnicas = [...new Set(textosLimpos)];
            let htmlConteudo = `
                <h3 style="margin-bottom: 5px;">Histórias da Pokédex</h3>
                <div style="overflow-y: auto; height: 130px; padding-right: 5px;">
            `;
            historiasUnicas.forEach(texto => {
                htmlConteudo += `
                    <p style="font-size: 12px; font-weight: bold; color: #164e5a; text-align: justify; line-height: 1.4; margin-bottom: 10px; border-bottom: 1px solid #a7dfe6; padding-bottom: 5px;">
                        ${texto}
                    </p>
                `;
            });
            htmlConteudo += `</div>`;
            divStats.innerHTML = htmlConteudo;
        } else {
            divStats.innerHTML = `<h3>Histórias</h3><p>Nenhuma história encontrada.</p>`;
        }
        } catch (error) {
        console.error('Erro ao obter as histórias:', error);
    }
});

btnAtq.addEventListener('click', () => {
    
});

btnStats.addEventListener('click', () => {
    divStats.innerHTML = statusOriginaisHTML;
});

btnEvol.addEventListener('click', () => {

});
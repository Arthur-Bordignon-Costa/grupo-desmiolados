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
        "https://pokeapi.co/api/v2/pokemon?limit=51"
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
const pokemonGrid = document.querySelector('.pokemon-grid');

pokemonGrid.addEventListener('click', (event) => {
    const cartaoClicado = event.target.closest('.pokemon-card');
    if (cartaoClicado) {
        document.querySelectorAll('.pokemon-card').forEach(c => c.classList.remove('ativo'));
        cartaoClicado.classList.add('ativo');
        const numeroElemento = cartaoClicado.querySelector('.pokemon-number');
        if (numeroElemento) {
            pokemonAtualId = parseInt(numeroElemento.innerText, 10);
            console.log("Novo Pokémon selecionado: ID", pokemonAtualId);
            const btnStats = document.querySelector('.bottom-stats');
            if (btnStats) {
                btnStats.click();
            }
        }
    }
});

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

btnAtq.addEventListener('click', async () => {
    try {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonAtualId}`);
        if (!response.ok) throw new Error('Erro ao buscar ataques');
        const data = await response.json();
        const ataques = data.moves.map(m => m.move.name.replace('-', ' '));
        let htmlConteudo = `
            <h3 style="margin-bottom: 5px;">Ataques (Moves)</h3>
            <div style="overflow-y: auto; height: 130px; padding-right: 5px; display: flex; flex-wrap: wrap; gap: 5px;">
        `;
        ataques.forEach(ataque => {
            htmlConteudo += `
                <span style="background: #a7dfe6; color: #164e5a; padding: 2px 6px; border-radius: 4px; font-size: 11px; text-transform: capitalize; border: 1px solid #168ca2;">
                    ${ataque}
                </span>
            `;
        });
        htmlConteudo += `</div>`;
        divStats.innerHTML = htmlConteudo;
    } catch (error) {
        console.error('Erro ao obter ataques:', error);
        divStats.innerHTML = `<h3>Ataques</h3><p>Erro ao carregar os ataques.</p>`;
    }
});

btnStats.addEventListener('click', async () => {
    try {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonAtualId}`);
        if (!response.ok) throw new Error('Erro ao buscar os status');
        const data = await response.json();
        const hp = data.stats[0].base_stat;
        const atk = data.stats[1].base_stat;
        const def = data.stats[2].base_stat;
        const spatk = data.stats[3].base_stat;
        const spdef = data.stats[4].base_stat;
        const speed = data.stats[5].base_stat;
        divStats.innerHTML = `
            <h3>Base Stats</h3>
            
            <div class="stat">
                <span class="stat-name">HP</span>
                <span class="stat-value">${hp}</span>
                <div class="stat-bar"><progress id="hpBar" value="${hp}" max="255"></progress></div>
            </div>
            
            <div class="stat">
                <span class="stat-name">Atk</span>
                <span class="stat-value">${atk}</span>
                <div class="stat-bar"><progress id="atkBar" value="${atk}" max="255"></progress></div>
            </div>
            
            <div class="stat">
                <span class="stat-name">Def</span>
                <span class="stat-value">${def}</span>
                <div class="stat-bar"><progress id="defBar" value="${def}" max="255"></progress></div>
            </div>
            
            <div class="stat">
                <span class="stat-name">Sp.Atk</span>
                <span class="stat-value">${spatk}</span>
                <div class="stat-bar"><progress id="spatkBar" value="${spatk}" max="255"></progress></div>
            </div>
            
            <div class="stat">
                <span class="stat-name">Sp.Def</span>
                <span class="stat-value">${spdef}</span>
                <div class="stat-bar"><progress id="spdefBar" value="${spdef}" max="255"></progress></div>
            </div>
            
            <div class="stat">
                <span class="stat-name">Speed</span>
                <span class="stat-value">${speed}</span>
                <div class="stat-bar"><progress id="speedBar" value="${speed}" max="255"></progress></div>
            </div>
        `;
    } catch (error) {
        console.error('Erro ao recriar os status:', error);
        divStats.innerHTML = `<h3>Base Stats</h3><p>Erro ao carregar os status.</p>`;
    }
});

btnEvol.addEventListener('click', async () => {
    try {
        const resPokemon = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonAtualId}`);
        const dataPokemon = await resPokemon.json();
        const alturaMetros = (dataPokemon.height / 10).toFixed(2);
        const pesoKg = (dataPokemon.weight / 10).toFixed(1);
        const resSpecies = await fetch(`https://pokeapi.co/api/v2/pokemon-species/${pokemonAtualId}`);
        const dataSpecies = await resSpecies.json();
        const resEvol = await fetch(dataSpecies.evolution_chain.url);
        const dataEvol = await resEvol.json();
        let cadeiaEvolucao = [];
        let chainData = dataEvol.chain;
        while (chainData && chainData.species) {
            cadeiaEvolucao.push(chainData.species.name);
            chainData = chainData.evolves_to[0];
        }
        const textoEvolucao = cadeiaEvolucao.map(nome => 
            `<span style="text-transform: capitalize; font-weight: bold;">${nome}</span>`
        ).join(' ➔ ');
        divStats.innerHTML = `
            <h3 style="margin-bottom: 8px;">Dados & Evolução</h3>
            <div style="overflow-y: auto; height: 130px; padding-right: 5px; color: #164e5a; font-size: 12px;">
                <div style="display: flex; gap: 15px; margin-bottom: 12px; border-bottom: 2px solid #a7dfe6; padding-bottom: 8px;">
                    <div>
                        <strong>Altura:</strong> ${alturaMetros} m
                    </div>
                    <div>
                        <strong>Peso:</strong> ${pesoKg} kg
                    </div>
                </div>
                <div>
                    <strong style="display: block; margin-bottom: 5px;">Cadeia Evolutiva:</strong>
                    <div style="background: #a7dfe6; padding: 8px; border-radius: 6px; text-align: center; border: 1px solid #168ca2;">
                        ${textoEvolucao}
                    </div>
                </div>
            </div>
        `;
    } catch (error) {
        console.error('Erro ao obter evoluções e medidas:', error);
        divStats.innerHTML = `<h3>Dados & Evolução</h3><p>Erro ao carregar os dados.</p>`;
    }
});
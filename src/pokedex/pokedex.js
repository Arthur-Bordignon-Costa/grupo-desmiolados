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
        document.querySelectorAll(".pokemon-card").forEach(c => c.classList.remove("ativo"));
        card.classList.add("ativo");
        mostrarPokemon(pokemon);
    });

    if (pokemon.id === 1) {
        card.classList.add("ativo");
        mostrarPokemon(pokemon);
    }

    pokemonList.appendChild(card);
}

const pokemonName = document.getElementById("pokemonName");
const pokemonNumber = document.getElementById("pokemonId");
const pokemonImg = document.getElementById("pokemonImage");
const typesContainer = document.getElementById("types");

const divStats = document.querySelector(".stats");
const statusOriginaisHTML = divStats.innerHTML;

const btnInfo = document.querySelector(".bottom-info");
const btnAtq = document.querySelector(".bottom-atq");
const btnStats = document.querySelector(".bottom-stats");
const btnEvol = document.querySelector(".bottom-evol");
const botoesAba = document.querySelectorAll(".bottom-bar .bottom-button");

let pokemonAtual = null;
let pokemonAtualId = 1;
let abaAtiva = "stats";

function setBotaoAtivo(botaoAtivo) {
    botoesAba.forEach(btn => btn.classList.remove("ativo"));
    if (botaoAtivo) {
        botaoAtivo.classList.add("ativo");
    }
}

function renderizarStats(pokemon) {
    if (!pokemon) return;
    divStats.innerHTML = statusOriginaisHTML;

    const hpEl = document.getElementById("hp");
    const atkEl = document.getElementById("atk");
    const defEl = document.getElementById("def");
    const spatkEl = document.getElementById("spatk");
    const spdefEl = document.getElementById("spdef");
    const speedEl = document.getElementById("speed");

    const hpBarEl = document.getElementById("hpBar");
    const atkBarEl = document.getElementById("atkBar");
    const defBarEl = document.getElementById("defBar");
    const spatkBarEl = document.getElementById("spatkBar");
    const spdefBarEl = document.getElementById("spdefBar");
    const speedBarEl = document.getElementById("speedBar");

    const stats = pokemon.stats;
    const hp = stats.find(s => s.stat.name === "hp")?.base_stat ?? 0;
    const attack = stats.find(s => s.stat.name === "attack")?.base_stat ?? 0;
    const defense = stats.find(s => s.stat.name === "defense")?.base_stat ?? 0;
    const specialAttack = stats.find(s => s.stat.name === "special-attack")?.base_stat ?? 0;
    const specialDefense = stats.find(s => s.stat.name === "special-defense")?.base_stat ?? 0;
    const speed = stats.find(s => s.stat.name === "speed")?.base_stat ?? 0;

    hpEl.textContent = hp;
    atkEl.textContent = attack;
    defEl.textContent = defense;
    spatkEl.textContent = specialAttack;
    spdefEl.textContent = specialDefense;
    speedEl.textContent = speed;

    if (hpBarEl) hpBarEl.value = hp;
    if (atkBarEl) atkBarEl.value = attack;
    if (defBarEl) defBarEl.value = defense;
    if (spatkBarEl) spatkBarEl.value = specialAttack;
    if (spdefBarEl) spdefBarEl.value = specialDefense;
    if (speedBarEl) speedBarEl.value = speed;
}

function mostrarPokemon(pokemon) {
    pokemonAtual = pokemon;
    pokemonAtualId = pokemon.id;

    pokemonName.textContent = pokemon.name.toUpperCase();
    pokemonNumber.textContent = String(pokemon.id).padStart(4, "0");

    pokemonImg.src =
        `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/${pokemon.id}.gif`;

    // Carregar badges dos tipos
    if (typesContainer && pokemon.types) {
        typesContainer.innerHTML = pokemon.types.map(t => `
            <span class="type-badge ${t.type.name}">
                ${t.type.name.toUpperCase()}
            </span>
        `).join("");
    }

    if (abaAtiva === "stats") {
        renderizarStats(pokemon);
    } else if (abaAtiva === "info") {
        carregarInfo();
    } else if (abaAtiva === "atq") {
        carregarAtaques();
    } else if (abaAtiva === "evol") {
        carregarEvolucao();
    }
}

async function carregarInfo() {
    abaAtiva = "info";
    setBotaoAtivo(btnInfo);
    divStats.innerHTML = `<h3>Histórias da Pokédex</h3><p style="font-size:12px; color:#164e5a;">Carregando e Traduzindo dados...</p>`;
    try {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon-species/${pokemonAtualId}`);
        if (!response.ok) throw new Error("Erro ao buscar as informações da espécie");
        const data = await response.json();
        const todasHistorias = data.flavor_text_entries.filter(entry => entry.language.name === "en");
        if (todasHistorias.length > 0) {
            const textosLimpos = todasHistorias.map(entry => entry.flavor_text.replace(/[\n\f\r]/g, " "));
            const historiasUnicas = [...new Set(textosLimpos)];
            const hisotiasTraduzidas = await Promise.all(
                historiasUnicas.map(async (texto) => {
                    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=pt&dt=t&q=${encodeURIComponent(texto)}`;
                    const respostaTraducao = await fetch(url);
                    if (!respostaTraducao.ok) throw new Error("Erro ao traduzir no Google");
                    const dadosTradizidos = await respostaTraducao.json();
                    return dadosTradizidos[0][0][0];
                })
            );
            let htmlConteudo = `
                <h3 style="margin-bottom: 5px;">Histórias da Pokédex</h3>
                <div style="overflow-y: auto; height: 130px; padding-right: 5px;">
            `;
            hisotiasTraduzidas.forEach(texto => {
                htmlConteudo += `
                    <p style="font-size: 12px; font-weight: bold; color: #164e5a; text-align: justify; line-height: 1.4; margin-bottom: 8px; border-bottom: 1px solid #a7dfe6; padding-bottom: 5px;">
                        ${texto}
                    </p>
                `;
            });
            htmlConteudo += `</div>`;
            divStats.innerHTML = htmlConteudo;
        } else {
            divStats.innerHTML = `<h3>Histórias da Pokédex</h3><p style="font-size:12px; color:#164e5a;">Nenhuma história encontrada.</p>`;
        }
    } catch (error) {
        console.error("Erro ao obter as histórias:", error);
        divStats.innerHTML = `<h3>Histórias da Pokédex</h3><p style="font-size:12px; color:#c0392b;">Erro ao carregar ou traduzir os dados.</p>`;
    }
}

async function carregarAtaques() {
    abaAtiva = "atq";
    setBotaoAtivo(btnAtq);
    divStats.innerHTML = `<h3>Ataques (Moves)</h3><p style="font-size:12px; color:#164e5a;">Carregando golpes...</p>`;
    try {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonAtualId}`);
        if (!response.ok) throw new Error("Erro ao buscar ataques");
        const data = await response.json();
        const ataques = data.moves.map(m => m.move.name.replace("-", " "));
        let htmlConteudo = `
            <h3 style="margin-bottom: 5px;">Ataques (${ataques.length})</h3>
            <div style="overflow-y: auto; height: 130px; padding-right: 5px; display: flex; flex-wrap: wrap; gap: 5px; align-items: baseline;">
        `;
        ataques.forEach(ataque => {
            htmlConteudo += `
                <span style="background: #a7dfe6; color: #164e5a; padding: 2px 7px; border-radius: 4px; font-size: 11px; text-transform: capitalize; border: 1px solid #168ca2; font-weight: 600;">
                    ${ataque}
                </span>
            `;
        });
        htmlConteudo += `</div>`;
        divStats.innerHTML = htmlConteudo;
    } catch (error) {
        console.error("Erro ao obter ataques:", error);
        divStats.innerHTML = `<h3>Ataques</h3><p style="font-size:12px; color:#c0392b;">Erro ao carregar os ataques.</p>`;
    }
}

function carregarStats() {
    abaAtiva = "stats";
    setBotaoAtivo(btnStats);
    if (pokemonAtual) {
        renderizarStats(pokemonAtual);
    } else {
        divStats.innerHTML = statusOriginaisHTML;
    }
}

async function carregarEvolucao() {
    abaAtiva = "evol";
    setBotaoAtivo(btnEvol);
    divStats.innerHTML = `<h3>Dados & Evolução</h3><p style="font-size:12px; color:#164e5a;">Carregando evolução...</p>`;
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
            `<span style="text-transform: capitalize; font-weight: bold; color: #064e5b;">${nome}</span>`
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
        console.error("Erro ao obter evoluções e medidas:", error);
        divStats.innerHTML = `<h3>Dados & Evolução</h3><p style="font-size:12px; color:#c0392b;">Erro ao carregar os dados.</p>`;
    }
}

if (btnInfo) btnInfo.addEventListener("click", carregarInfo);
if (btnAtq) btnAtq.addEventListener("click", carregarAtaques);
if (btnStats) btnStats.addEventListener("click", carregarStats);
if (btnEvol) btnEvol.addEventListener("click", carregarEvolucao);

setBotaoAtivo(btnStats);
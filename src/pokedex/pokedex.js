const buttonPokedex = document.getElementById('button-pokedex');
const pokemonList = document.getElementById("pokemonList");
const telaPokedex = document.getElementById('pokedex');
const buttonFecharPokedex = document.getElementById('buttonFecharPokedex');

let pokedexAtiva = false;

window.addEventListener('keydown', evento => {
    if (evento.key.toLowerCase() === 'p' && !pokedexAtiva) {
        alternarPokedex();
    }

    if (evento.key === 'Escape' && pokedexAtiva) {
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

let offset = 0;
const limit = 151;
let carregando = false;
const maxPokemon = 1025;
const campoPesquisa = document.getElementById("search");
const selectFavoritos = document.getElementById("filtro-favoritos");
const selectTipo = document.getElementById("filtro-tipo");
const btnFavorito = document.getElementById("btn-favorito");
let pesquisaAtiva = false;
let temporizadorPesquisa;
let listaNomesPromise = null;
const cachePokemon = new Map();

const tiposPokemon = {
    normal: "normal",
    fogo: "fire",
    fire: "fire",
    água: "water",
    agua: "water",
    water: "water",
    elétrico: "electric",
    eletrico: "electric",
    electric: "electric",
    planta: "grass",
    grama: "grass",
    grass: "grass",
    gelo: "ice",
    ice: "ice",
    lutador: "fighting",
    fighting: "fighting",
    veneno: "poison",
    poison: "poison",
    terra: "ground",
    ground: "ground",
    voador: "flying",
    flying: "flying",
    psíquico: "psychic",
    psiquico: "psychic",
    psychic: "psychic",
    inseto: "bug",
    bug: "bug",
    pedra: "rock",
    rock: "rock",
    fantasma: "ghost",
    ghost: "ghost",
    dragão: "dragon",
    dragao: "dragon",
    dragon: "dragon",
    sombrio: "dark",
    dark: "dark",
    aço: "steel",
    aco: "steel",
    steel: "steel",
    fada: "fairy",
    fairy: "fairy"
};

function obterFavoritos() {
    return JSON.parse(localStorage.getItem("pokedex_favoritos")) || [];
}

function ehFavorito(id) {
    return obterFavoritos().includes(Number(id));
}

function atualizarBotaoFavorito(id) {
    if (!btnFavorito) return;
    const favoritado = ehFavorito(id);
    btnFavorito.classList.toggle("ativo", favoritado);
    btnFavorito.textContent = favoritado ? "★" : "☆";
}

function alternarFavorito() {
    if (!pokemonAtual) return;
    const favoritos = obterFavoritos();
    const id = Number(pokemonAtual.id);
    const indice = favoritos.indexOf(id);

    if (indice === -1) {
        favoritos.push(id);
    } else {
        favoritos.splice(indice, 1);
    }

    localStorage.setItem("pokedex_favoritos", JSON.stringify(favoritos));
    atualizarBotaoFavorito(id);

    if (selectFavoritos && selectFavoritos.value === "favoritos") {
        pesquisarPokemon();
    }
}

function normalizarTexto(texto) {
    return texto.normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();
}

async function obterListaNomes() {
    if (!listaNomesPromise) {
        listaNomesPromise = fetch(
            `https://pokeapi.co/api/v2/pokemon?limit=${maxPokemon}`
        )
            .then(resposta => {
                if (!resposta.ok) {
                    throw new Error("Não foi possível carregar a lista de Pokémon.");
                }

                return resposta.json();
            })
            .then(dados => dados.results);
    }

    return listaNomesPromise;
}

async function obterPokemon(urlOuNome) {
    const chave = String(urlOuNome).toLowerCase();

    if (cachePokemon.has(chave)) {
        return cachePokemon.get(chave);
    }

    const resposta = await fetch(
        urlOuNome.startsWith?.("http")
            ? urlOuNome
            : `https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(chave)}`
    );

    if (!resposta.ok) {
        throw new Error("Não foi possível encontrar esse Pokémon.");
    }

    const pokemon = await resposta.json();

    cachePokemon.set(pokemon.name, pokemon);
    cachePokemon.set(String(pokemon.id), pokemon);

    return pokemon;
}

export async function carregarListaPokemon() {
    if (carregando || offset >= maxPokemon) return;

    carregando = true;

    try {
        const limiteAtual = Math.min(limit, maxPokemon - offset);

        const resposta = await fetch(
            `https://pokeapi.co/api/v2/pokemon?limit=${limiteAtual}&offset=${offset}`
        );

        const dados = await resposta.json();

        for (const pokemon of dados.results) {
            const respostaDetalhes = await fetch(pokemon.url);
            const pokemonData = await respostaDetalhes.json();

            cachePokemon.set(pokemonData.name, pokemonData);
            cachePokemon.set(String(pokemonData.id), pokemonData);

            criarCardPokemon(pokemonData);
        }

        offset += limit;
    } catch (error) {
        console.error("Erro ao carregar a lista de Pokémon:", error);
    } finally {
        carregando = false;
    }
}

pokemonList.addEventListener('scroll', () => {
    if (pesquisaAtiva) return;

    const { scrollTop, scrollHeight, clientHeight } = pokemonList;

    if (scrollTop + clientHeight >= scrollHeight - 10) {
        carregarListaPokemon();
    }
});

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
        document.querySelectorAll(".pokemon-card")
            .forEach(c => c.classList.remove("ativo"));

        card.classList.add("ativo");
        pokemonAtualId = pokemon.id;
        mostrarPokemon(pokemon);
    });

    if (pokemon.id === 1) {
        card.classList.add("ativo");
        mostrarPokemon(pokemon);
    }

    pokemonList.appendChild(card);
}

async function pesquisarPokemon() {
    const termoOriginal = campoPesquisa ? campoPesquisa.value.trim() : "";
    const termo = normalizarTexto(termoOriginal);
    const filtroFav = selectFavoritos ? selectFavoritos.value : "todos";
    const filtroTipo = selectTipo ? selectTipo.value : "todos";

    clearTimeout(temporizadorPesquisa);

    temporizadorPesquisa = setTimeout(async () => {
        if (!termo && filtroFav === "todos" && filtroTipo === "todos") {
            pesquisaAtiva = false;
            pokemonList.innerHTML = "";
            offset = 0;

            await carregarListaPokemon();
            return;
        }

        pesquisaAtiva = true;
        pokemonList.innerHTML = "";
        pokemonList.scrollTop = 0;

        try {
            let resultados = [];

            if (filtroFav === "favoritos") {
                const favoritosIds = obterFavoritos();

                if (!favoritosIds.length) {
                    pokemonList.innerHTML =
                        '<p class="mensagem-pesquisa">Nenhum Pokémon favoritado.</p>';
                    return;
                }

                const listaFav = await Promise.all(
                    favoritosIds.map(async id => {
                        try {
                            return await obterPokemon(String(id));
                        } catch {
                            return null;
                        }
                    })
                );

                resultados = listaFav
                    .filter(Boolean)
                    .filter(p => {
                        const passouTipo =
                            filtroTipo === "todos" ||
                            p.types.some(t => t.type.name === filtroTipo);

                        const tipoDigitado = tiposPokemon[termo];
                        const passouTermo =
                            !termo ||
                            normalizarTexto(p.name).includes(termo) ||
                            String(p.id) === termo ||
                            (tipoDigitado && p.types.some(t => t.type.name === tipoDigitado));

                        return passouTipo && passouTermo;
                    })
                    .sort((a, b) => a.id - b.id);
            } else if (filtroTipo !== "todos") {
                const respostaTipo = await fetch(
                    `https://pokeapi.co/api/v2/type/${filtroTipo}`
                );

                if (!respostaTipo.ok) {
                    throw new Error("Não foi possível filtrar esse tipo.");
                }

                const dadosTipo = await respostaTipo.json();
                const entradas = dadosTipo.pokemon.map(item => item.pokemon);

                const lista = await Promise.all(
                    entradas.map(async item => {
                        try {
                            return await obterPokemon(item.url);
                        } catch {
                            return null;
                        }
                    })
                );

                resultados = lista
                    .filter(Boolean)
                    .filter(p => {
                        if (!termo) return true;
                        const tipoDigitado = tiposPokemon[termo];
                        return (
                            normalizarTexto(p.name).includes(termo) ||
                            String(p.id) === termo ||
                            (tipoDigitado && p.types.some(t => t.type.name === tipoDigitado))
                        );
                    })
                    .sort((a, b) => a.id - b.id);
            } else {
                const tipoApi = tiposPokemon[termo];

                if (tipoApi) {
                    const respostaTipo = await fetch(
                        `https://pokeapi.co/api/v2/type/${tipoApi}`
                    );

                    if (!respostaTipo.ok) {
                        throw new Error("Não foi possível pesquisar esse tipo.");
                    }

                    const dadosTipo = await respostaTipo.json();
                    const entradas = dadosTipo.pokemon.map(item => item.pokemon);

                    const lista = await Promise.all(
                        entradas.map(async item => {
                            try {
                                return await obterPokemon(item.url);
                            } catch {
                                return null;
                            }
                        })
                    );

                    resultados = lista
                        .filter(Boolean)
                        .sort((a, b) => a.id - b.id);
                } else {
                    const nomes = await obterListaNomes();

                    const correspondencias = nomes.filter(item => {
                        const nome = normalizarTexto(item.name);
                        const id = item.url.split("/").filter(Boolean).pop();

                        return nome.includes(termo) || id === termo;
                    }).slice(0, 60);

                    resultados = (
                        await Promise.all(
                            correspondencias.map(async item => {
                                try {
                                    return await obterPokemon(item.url);
                                } catch {
                                    return null;
                                }
                            })
                        )
                    ).filter(Boolean);
                }
            }

            if (!resultados.length) {
                pokemonList.innerHTML =
                    '<p class="mensagem-pesquisa">Nenhum Pokémon encontrado.</p>';
                return;
            }

            resultados.forEach(criarCardPokemon);

            const primeiroCard = pokemonList.querySelector(".pokemon-card");

            if (primeiroCard) {
                primeiroCard.classList.add("ativo");
            }
        } catch (erro) {
            console.error("Erro na pesquisa de Pokémon:", erro);

            pokemonList.innerHTML =
                '<p class="mensagem-pesquisa">Não foi possível pesquisar. Tente novamente.</p>';
        }
    }, 300);
}

if (campoPesquisa) {
    campoPesquisa.addEventListener("input", pesquisarPokemon);
}
if (selectFavoritos) {
    selectFavoritos.addEventListener("change", pesquisarPokemon);
}
if (selectTipo) {
    selectTipo.addEventListener("change", pesquisarPokemon);
}
if (btnFavorito) {
    btnFavorito.addEventListener("click", alternarFavorito);
}

if (campoPesquisa) {
    campoPesquisa.addEventListener("input", pesquisarPokemon);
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
const btnVar = document.querySelector(".bottom-var");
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
    atualizarBotaoFavorito(pokemon.id);

    const urlParts = pokemon.species.url.split('/');
    const speciesId = urlParts[urlParts.length - 2];

    pokemonName.textContent = pokemon.name.toUpperCase();
    pokemonNumber.textContent = String(speciesId).padStart(4, "0");

    const imgUrl =
        `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/${pokemon.id}.gif`;

    pokemonImg.src = imgUrl;

    pokemonImg.onerror = () => {
        pokemonImg.src =
            pokemon.sprites.front_default ||
            `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.id}.png`;
    };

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
    } else if (abaAtiva === "var") {
        carregarVariantes();
    }
}

async function carregarInfo() {
    abaAtiva = "info";
    setBotaoAtivo(btnInfo);

    divStats.innerHTML = `
        <h3>Histórias da Pokédex</h3>
        <p style="font-size:12px; color:#164e5a;">
            Carregando e Traduzindo dados...
        </p>
    `;

    try {
        const response = await fetch(pokemonAtual.species.url);

        if (!response.ok) {
            throw new Error("Erro ao buscar as informações da espécie");
        }

        const data = await response.json();

        const todasHistorias = data.flavor_text_entries.filter(
            entry => entry.language.name === "en"
        );

        if (todasHistorias.length > 0) {
            const textosLimpos = todasHistorias.map(
                entry => entry.flavor_text.replace(/[\n\f\r]/g, " ")
            );

            const historiasUnicas = [...new Set(textosLimpos)];

            const hisotiasTraduzidas = await Promise.all(
                historiasUnicas.map(async texto => {
                    const url =
                        `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=pt&dt=t&q=${encodeURIComponent(texto)}`;

                    const respostaTraducao = await fetch(url);

                    if (!respostaTraducao.ok) {
                        throw new Error("Erro ao traduzir no Google");
                    }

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
            divStats.innerHTML = `
                <h3>Histórias da Pokédex</h3>
                <p style="font-size:12px; color:#164e5a;">
                    Nenhuma história encontrada.
                </p>
            `;
        }
    } catch (error) {
        console.error("Erro ao obter as histórias:", error);

        divStats.innerHTML = `
            <h3>Histórias da Pokédex</h3>
            <p style="font-size:12px; color:#c0392b;">
                Erro ao carregar ou traduzir os dados.
            </p>
        `;
    }
}

async function carregarAtaques() {
    abaAtiva = "atq";
    setBotaoAtivo(btnAtq);

    divStats.innerHTML = `
        <h3>Ataques (Moves)</h3>
        <p style="font-size:12px; color:#164e5a;">
            Carregando golpes...
        </p>
    `;

    try {
        const response = await fetch(
            `https://pokeapi.co/api/v2/pokemon/${pokemonAtualId}`
        );

        if (!response.ok) {
            throw new Error("Erro ao buscar ataques");
        }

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

        divStats.innerHTML = `
            <h3>Ataques</h3>
            <p style="font-size:12px; color:#c0392b;">
                Erro ao carregar os ataques.
            </p>
        `;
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

    divStats.innerHTML = `
        <h3>Dados & Evolução</h3>
        <p style="font-size:12px; color:#164e5a;">
            Carregando evolução...
        </p>
    `;

    try {
        const alturaMetros = (pokemonAtual.height / 10).toFixed(2);
        const pesoKg = (pokemonAtual.weight / 10).toFixed(1);

        const resSpecies = await fetch(pokemonAtual.species.url);
        const dataSpecies = await resSpecies.json();

        const resEvol = await fetch(dataSpecies.evolution_chain.url);
        const dataEvol = await resEvol.json();

        function obterCaminhosEvolucao(chain, caminhoAtual = []) {
            const novoCaminho = [...caminhoAtual, chain.species.name];

            if (!chain.evolves_to || chain.evolves_to.length === 0) {
                return [novoCaminho];
            }

            let todosCaminhos = [];

            chain.evolves_to.forEach(evolucao => {
                todosCaminhos = todosCaminhos.concat(
                    obterCaminhosEvolucao(evolucao, novoCaminho)
                );
            });

            return todosCaminhos;
        }

        const caminhos = obterCaminhosEvolucao(dataEvol.chain);

        const textoEvolucao = caminhos.map(caminho => {
            const nomesFormatados = caminho.map(nome =>
                `<span style="text-transform: capitalize; font-weight: bold; color: #064e5b;">${nome}</span>`
            ).join(' ➔ ');

            return `
                <div style="margin-bottom: 8px; border-bottom: 1px dashed #168ca2; padding-bottom: 4px;">
                    ${nomesFormatados}
                </div>
            `;
        }).join('');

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
                    <strong style="display: block; margin-bottom: 5px;">
                        Família Evolutiva:
                    </strong>

                    <div style="background: #a7dfe6; padding: 8px; border-radius: 6px; text-align: center; border: 1px solid #168ca2; line-height: 1.6;">
                        ${textoEvolucao}
                    </div>
                </div>
            </div>
        `;
    } catch (error) {
        console.error("Erro ao obter evoluções e medidas:", error);

        divStats.innerHTML = `
            <h3>Dados & Evolução</h3>
            <p style="font-size:12px; color:#c0392b;">
                Erro ao carregar os dados.
            </p>
        `;
    }
}

async function carregarVariantes() {
    abaAtiva = "var";
    setBotaoAtivo(btnVar);

    divStats.innerHTML = `
        <h3>Variantes(Formas)</h3>
        <p style="font-size:12px; color:#164e5a;">
            Carregando variantes...
        </p>
    `;

    try {
        const resSpecies = await fetch(pokemonAtual.species.url);
        const dataSpecies = await resSpecies.json();
        const variantes = dataSpecies.varieties;

        if (variantes.length <= 1) {
            divStats.innerHTML = `
                <h3>Variantes(Formas)</h3>
                <p style="font-size:12px; color:#164e5a;">
                    Este Pokémon não possui outras formas ou variantes.
                </p>
            `;
            return;
        }

        const htmlConteudo = `
            <h3 style="margin-bottom: 5px;">Formas / Variantes</h3>
            <div id="variantes-container" style="overflow-y: auto; height: 130px; padding-right: 5px; display: flex; flex-direction: column; gap: 5px;">
            </div>
        `;

        divStats.innerHTML = htmlConteudo;

        const container = document.getElementById('variantes-container');

        for (const v of variantes) {
            const btn = document.createElement('button');
            const nomeFormatado = v.pokemon.name
                .replace(/-/g, ' ')
                .toUpperCase();

            btn.textContent = nomeFormatado;

            btn.style.cssText =
                "background: #a7dfe6; color: #164e5a; padding: 6px; border-radius: 4px; font-size: 11px; cursor: pointer; border: 1px solid #168ca2; font-weight: 700; transition: 0.2s;";

            btn.addEventListener('click', async () => {
                btn.textContent = "Carregando...";

                const res = await fetch(v.pokemon.url);
                const variantData = await res.json();

                abaAtiva = "stats";
                setBotaoAtivo(btnStats);
                mostrarPokemon(variantData);
            });

            container.appendChild(btn);
        }
    } catch (error) {
        console.error("Erro ao obter variantes:", error);

        divStats.innerHTML = `
            <h3>Variantes</h3>
            <p style="font-size:12px; color:#c0392b;">
                Erro ao carregar as formas.
            </p>
        `;
    }
}

if (btnInfo) btnInfo.addEventListener("click", carregarInfo);
if (btnAtq) btnAtq.addEventListener("click", carregarAtaques);
if (btnStats) btnStats.addEventListener("click", carregarStats);
if (btnEvol) btnEvol.addEventListener("click", carregarEvolucao);
if (btnVar) btnVar.addEventListener("click", carregarVariantes);

setBotaoAtivo(btnStats);
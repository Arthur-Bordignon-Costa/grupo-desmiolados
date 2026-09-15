const pokemons = [
    {
        id: 156,
        name: "Cyndaquil",
        image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/155.png",
        type: ["fire"],
        altura: "0.5 m",
        peso: "7.9 kg",
        sexo: {
            macho: 87.5,
            femea: 12.5
        },
        stats: {
            hp: 39,
            attack: 52,
            defense: 43,
            specialAttack: 60,
            specialDefense: 50,
            speed: 65
        },
        habilidades: [
            {
                nome: "Blaze",
                oculta: false
            },
            {
                nome: "Flash Fire",
                oculta: true
            }
        ],
        evolucoes: [
            {
                id: 155,
                image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/155.png",
                nome: "Cyndaquil"
            },
            {
                id: 156,
                image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/156.png",
                nome: "Quilava"
            },
            {
                id: 157,
                image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/157.png",
                nome: "Typhlosion"
            }
        ]
    },

    {
        id: 157,
        name: "Quilava",
        image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/156.png",
        type: ["fire"],
        altura: "0.9 m",
        peso: "19.0 kg",
        sexo: {
            macho: 87.5,
            femea: 12.5
        },
        stats: {
            hp: 58,
            attack: 64,
            defense: 58,
            specialAttack: 80,
            specialDefense: 65,
            speed: 80
        },
        habilidades: [
            {
                nome: "Blaze",
                oculta: false
            },
            {
                nome: "Flash Fire",
                oculta: true
            }
        ],
        evolucoes: [
            {
                id: 155,
                image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/155.png",
                nome: "Cyndaquil"
            },
            {
                id: 156,
                image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/156.png",
                nome: "Quilava"
            },
            {
                id: 157,
                image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/157.png",
                nome: "Typhlosion"
            }
        ]
    },

    {
        id: 158,
        name: "Totodile",
        image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/158.png",
        type: ["water"],
        altura: "0.6 m",
        peso: "9.5 kg",
        sexo: {
            macho: 87.5,
            femea: 12.5
        },
        stats: {
            hp: 50,
            attack: 65,
            defense: 64,
            specialAttack: 44,
            specialDefense: 48,
            speed: 43
        },
        habilidades: [
            {
                nome: "Torrent",
                oculta: false
            },
            {
                nome: "Sheer Force",
                oculta: true
            }
        ],
        evolucoes: [
            {
                id: 158,
                image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/158.png",
                nome: "Totodile"
            },
            {
                id: 159,
                image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/159.png",
                nome: "Croconaw"
            },
            {
                id: 160,
                image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/160.png",
                nome: "Feraligatr"
            }
        ]
    },

    {
        id: 159,
        name: "Croconaw",
        image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/159.png",
        type: ["water"],
        altura: "1.1 m",
        peso: "25.0 kg",
        sexo: {
            macho: 87.5,
            femea: 12.5
        },
        stats: {
            hp: 65,
            attack: 80,
            defense: 80,
            specialAttack: 59,
            specialDefense: 63,
            speed: 58
        },
        habilidades: [
            {
                nome: "Torrent",
                oculta: false
            },
            {
                nome: "Sheer Force",
                oculta: true
            }
        ],
        evolucoes: [
            {
                id: 158,
                image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/158.png",
                nome: "Totodile"
            },
            {
                id: 159,
                image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/159.png",
                nome: "Croconaw"
            },
            {
                id: 160,
                image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/160.png",
                nome: "Feraligatr"
            }
        ]
    }
];

const pokemonList = document.getElementById("pokemon-list");

function carregarPokemons(pokemons) {

    pokemons.forEach(pokemon => {

        const pokemonItem = document.createElement("div");
        pokemonItem.classList.add("pokemon-item");
        pokemonItem.id = pokemon.id;

        const img = document.createElement("img");
        img.src = pokemon.image;
        img.alt = `Imagem do ${pokemon.name}`;

        const pokemonInfo = document.createElement("div");
        pokemonInfo.classList.add("pokemon-info");

        const number = document.createElement("span");
        number.classList.add("pokemon-number");
        number.textContent = `#${pokemon.id}  `;

        const name = document.createElement("span");
        name.classList.add("pokemon-name");
        name.textContent = pokemon.name.toUpperCase();

        pokemonInfo.appendChild(number);
        pokemonInfo.appendChild(name);

        const favoriteButton = document.createElement("button");
        favoriteButton.classList.add("pokemon-favorite");
        favoriteButton.setAttribute("aria-label", `Favoritar ${pokemon.name}`);

        const star = document.createElement("img");
        star.src = "assets/starShine.png";
        star.alt = "";

        favoriteButton.appendChild(star);

        pokemonItem.appendChild(img);
        pokemonItem.appendChild(pokemonInfo);
        pokemonItem.appendChild(favoriteButton);

        pokemonList.appendChild(pokemonItem);
    });
}

carregarPokemons(pokemons);


function selecionarPokemon(event) {

    const pokemon = event.target.closest(".pokemon-item");

    if (!pokemon) {
        return;
    }

    const pokemonId = Number(pokemon.id);

    console.log("Pokémon clicado:", pokemonId);

    pokemons.forEach(p => {
        if(p.id !== pokemonId) {
            console.log("Pokémon não corresponde:", p.id);
            return;
        }
        const pokemonName = document.getElementById("pokemon-name");
        const pokemonNumber = document.getElementById("pokemon-number");
        const pokemonImg = document.getElementById("pokemon-img");
        const pokemonAltura = document.getElementById("pokemon-altura");
        const pokemonPeso = document.getElementById("pokemon-peso");
        const pokemonEspecie = document.getElementById("pokemon-especie");
        const pokemonType = document.getElementById("pokemon-type");

        const statHp = document.getElementById("stat-hp");
        const statAtaque = document.getElementById("stat-ataque");
        const statDefesa = document.getElementById("stat-defesa");
        const statAtkEspecial = document.getElementById("stat-atk-especial");
        const statDefEspecial = document.getElementById("stat-def-especial");
        const statVelocidade = document.getElementById("stat-velocidade");

        const statHpProgress = document.getElementById("stat-hp-progress");
        const statAtaqueProgress = document.getElementById("stat-ataque-progress");
        const statDefesaProgress = document.getElementById("stat-defesa-progress");
        const statAtkEspecialProgress = document.getElementById("stat-atk-especial-progress");
        const statDefEspecialProgress = document.getElementById("stat-def-especial-progress");
        const statVelocidadeProgress = document.getElementById("stat-velocidade-progress");

        pokemonName.textContent = p.name.toUpperCase();
        pokemonNumber.textContent = `#${p.id}`;
        pokemonImg.src = p.image;
        pokemonAltura.textContent = p.altura;
        pokemonPeso.textContent = p.peso;
        pokemonType.textContent = p.type.join(", ").toUpperCase();

        statHp.textContent = p.stats.hp;
        statAtaque.textContent = p.stats.attack;
        statDefesa.textContent = p.stats.defense;
        statAtkEspecial.textContent = p.stats.specialAttack;
        statDefEspecial.textContent = p.stats.specialDefense;
        statVelocidade.textContent = p.stats.speed;

        statHpProgress.value = p.stats.hp;
        statAtaqueProgress.value = p.stats.attack;
        statDefesaProgress.value = p.stats.defense;
        statAtkEspecialProgress.value = p.stats.specialAttack;
        statDefEspecialProgress.value = p.stats.specialDefense;
        statVelocidadeProgress.value = p.stats.speed;
        
    });

}


pokemonList.addEventListener("click", selecionarPokemon);
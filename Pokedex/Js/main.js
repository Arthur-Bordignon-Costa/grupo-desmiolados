console.log("Hello World!");
const pokemons = [
  { id: 1, name: 'Bulbasaur', type: 'Grass/Poison', image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1.png' },
  { id: 2, name: 'Ivysaur', type: 'Grass/Poison', image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/2.png' },
  { id: 3, name: 'Venusaur', type: 'Grass/Poison', image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/3.png' },
  { id: 4, name: 'Charmander', type: 'Fire', image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/4.png' },
  { id: 5, name: 'Charmeleon', type: 'Fire', image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/5.png' },
  { id: 6, name: 'Charizard', type: 'Fire/Flying', image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/6.png' },
  { id: 7, name: 'Squirtle', type: 'Water', image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/7.png' },
  { id: 8, name: 'Wartortle', type: 'Water', image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/8.png' },
  { id: 9, name: 'Blastoise', type: 'Water', image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/9.png' }
]
let pokemonList = document.getElementById("pokemon-list");

function carregarPokemons(pokemons){
    for(let i = 0; i < pokemons.length; i++){
        const img = document.createElement("img");
        const divv = document.createElement("div");
        const p = document.createElement("p");
        const h3 = document.createElement("h3");

        
        img.src = pokemons[i].image;
        h3.innerHTML = pokemons[i].name;
        p.innerHTML = pokemons[i].id;
        divv.appendChild(h3);
        divv.appendChild(p);
        
        pokemonList.appendChild(img);
        pokemonList.appendChild(divv);
        pokemonList.appendChild(h3);
    }
}

carregarPokemons(pokemons);
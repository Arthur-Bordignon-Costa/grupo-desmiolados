
const musicas = [
  {
    src: "/assets/audio/music/PokemonAbertura1temporada.mp3",
    nome: "Pokémon Abertura",
    artista: "Abertura Oficial",
    album: "Pokémon 1ª Temporada"
  },
  {
    src: "/assets/audio/music/PokemonAbertura2Temporada.mp3",
    nome: "Pokémon Abertura",
    artista: "Abertura Oficial",
    album: "Pokémon 2ª Temporada"
  },
  {
    src: "/assets/audio/music/PokemonAbertura3Temporada.mp3",
    nome: "Pokémon Abertura",
    artista: "Abertura Oficial",
    album: "Pokémon 3ª Temporada"
  },
  {
    src: "/assets/audio/music/PokemonRubySapphireEmerald-LittlerootTown.mp3",
    nome: "Littleroot Town",
    artista: "Town",
    album: "Pokémon Ruby, Sapphire & Emerald"
  },
  {
    src: "/assets/audio/music/FileSelectPokémonMysteryDungeonRescueTeamDX(Soundtrack).mp3",
    nome: "File Select",
    artista: "Pokémon Mystery Dungeon Rescue Team DX",
    album: "Pokémon Mystery Dungeon Rescue Team DX"
  },
  {
    src: "/assets/audio/music/PokemonBlackandWhiteMusicRoute1.mp3",
    nome: "Route 1",
    artista: "Unova",
    album: "Pokémon Black and White"
  },
  {
    src:"/assets/audio/music/AspertiaCity(Day)RemasteredPokémonBlack&White2.mp3",
    nome: "Aspertia City (Day)",
    artista: "City",
    album: "Pokémon Black and White 2"
  }
];

const audio = document.getElementById("player");
const listaMusicas = document.getElementById("modal-lista-musicas");
const modal = document.getElementById("modal-musicas");

const botaoTocaDiscos = document.getElementById("toca-discos");
const botaoFecharModal = document.getElementById("fechar-modal-musicas");

const botaoPlayPause = document.getElementById("btn-play-pause");
const iconePlay = document.getElementById("icon-play");
const iconePause = document.getElementById("icon-pause");

const botaoAnterior = document.getElementById("btn-anterior");
const botaoProximo = document.getElementById("btn-proximo");
const botaoAleatorio = document.getElementById("btn-shuffle");
const botaoRepetir = document.getElementById("btn-repeat");

const barraFill = document.getElementById("barra-fill");
const barraProgresso = document.getElementById("barra-input");

const tempoAtual = document.getElementById("tempo-atual");
const tempoTotal = document.getElementById("tempo-total");

const nomeMusica = document.getElementById("player-nome");
const artistaMusica = document.getElementById("player-artista");
const imagemMusica = document.getElementById("player-thumb");

let indiceAtual = -1;
let aleatorioAtivado = false;
let repeticaoAtivada = false;

function formatarTempo(segundos) {
  if (!Number.isFinite(segundos)) {
    return "0:00";
  }

  const minutos = Math.floor(segundos / 60);
  const segundosRestantes = Math.floor(segundos % 60);

  return `${minutos}:${String(segundosRestantes).padStart(2, "0")}`;
}

export function criarListaMusicas() {
  listaMusicas.innerHTML = "";

  musicas.forEach((musica, indice) => {
    const item = document.createElement("li");

    item.className = "modal-item";

    item.innerHTML = `
      <span class="musica-num">${indice + 1}</span>
      <span class="musica-play-hover">&#9654;</span>

      <div class="musica-info">
        <img
          class="musica-thumb"
          src="/assets/img/pokebolaIcon.png"
          alt=""
        >

        <div class="musica-textos">
          <span class="musica-nome">${musica.nome}</span>
          <span class="musica-artista">${musica.artista}</span>
        </div>
      </div>

      <span class="musica-album">${musica.album}</span>
      <span class="musica-duracao">0:00</span>
    `;

    item.onclick = () => tocarMusica(indice);
    item.dataset.indice = indice;

    listaMusicas.appendChild(item);
  });
}

function destacarMusica() {
  const itens = listaMusicas.querySelectorAll(".modal-item");

  itens.forEach((item, indice) => {
    item.classList.toggle("tocando", indice === indiceAtual);
  });

  const itemAtual = itens[indiceAtual];

  if (itemAtual) {
    itemAtual.scrollIntoView({
      block: "nearest",
      behavior: "smooth"
    });
  }
}

function atualizarInformacoes() {
  const musica = musicas[indiceAtual];

  nomeMusica.textContent = musica.nome;
  artistaMusica.textContent = musica.artista;

  imagemMusica.src = "/assets/img/pokebolaIcon.png";
  imagemMusica.style.display = "block";
}

function atualizarBotoes() {
  iconePlay.style.display = audio.paused ? "block" : "none";
  iconePause.style.display = audio.paused ? "none" : "block";
}

function tocarMusica(indice) {
  if (indice < 0 || indice >= musicas.length) {
    return;
  }

  indiceAtual = indice;

  atualizarInformacoes();
  destacarMusica();

  audio.src = musicas[indice].src;
  audio.currentTime = 0;

  audio.play().catch(console.error);
}

function mudarMusica(direcao) {
  if (musicas.length === 0) {
    return;
  }

  if (indiceAtual === -1) {
    tocarMusica(0);
    return;
  }

  let novoIndice;

  if (aleatorioAtivado && direcao === 1) {
    novoIndice = Math.floor(Math.random() * musicas.length);
  } else {
    novoIndice = (indiceAtual + direcao + musicas.length) % musicas.length;
  }

  tocarMusica(novoIndice);
}

function abrirModal() {
  modal.classList.add("aberto");
  modal.setAttribute("aria-hidden", "false");
}

function fecharModal() {
  modal.classList.remove("aberto");
  modal.setAttribute("aria-hidden", "true");
}

botaoTocaDiscos.onclick = abrirModal;
botaoFecharModal.onclick = fecharModal;

modal.onclick = (evento) => {
  if (evento.target === modal) {
    fecharModal();
  }
};

window.addEventListener("keydown", (evento) => {
  if (evento.key.toLowerCase() === "e" &&
      botaoTocaDiscos.classList.contains("ativo")) {
    modal.classList.contains("aberto") ? fecharModal() : abrirModal();
  }

  if (evento.key === "Escape" && modal.classList.contains("aberto")) {
    fecharModal();
  }
});

botaoPlayPause.onclick = () => {
  if (audio.paused) {
    if (indiceAtual === -1) {
      tocarMusica(0);
    } else {
      audio.play().catch(console.error);
    }
  } else {
    audio.pause();
  }
};

botaoProximo.onclick = () => mudarMusica(1);
botaoAnterior.onclick = () => mudarMusica(-1);

botaoAleatorio.onclick = () => {
  aleatorioAtivado = !aleatorioAtivado;
  botaoAleatorio.classList.toggle("ativo", aleatorioAtivado);
};

botaoRepetir.onclick = () => {
  repeticaoAtivada = !repeticaoAtivada;
  audio.loop = repeticaoAtivada;

  botaoRepetir.classList.toggle("ativo", repeticaoAtivada);
};

audio.ontimeupdate = () => {
  if (!audio.duration) {
    return;
  }

  const porcentagem = (audio.currentTime / audio.duration) * 100;

  barraFill.style.width = `${porcentagem}%`;
  barraProgresso.value = porcentagem;

  tempoAtual.textContent = formatarTempo(audio.currentTime);
};

audio.onloadedmetadata = () => {
  tempoTotal.textContent = formatarTempo(audio.duration);

  const itemAtual = listaMusicas.querySelector(
    `[data-indice="${indiceAtual}"]`
  );

  if (itemAtual) {
    itemAtual.querySelector(".musica-duracao").textContent =
    formatarTempo(audio.duration);
  }
};

audio.onended = () => {
  if (!repeticaoAtivada) {
    mudarMusica(1);
  }
};

audio.onplay = atualizarBotoes;
audio.onpause = atualizarBotoes;

barraProgresso.oninput = () => {
  if (audio.duration) {
    audio.currentTime = (barraProgresso.value / 100) * audio.duration;
  }
};
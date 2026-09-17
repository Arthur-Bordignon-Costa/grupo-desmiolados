import * as THREE from 'three';
import './style.css';
import { createCena } from './three/scene.js';
import { createCamera } from './three/camera.js';
import { createRenderizador } from './three/renderer.js';
import { createLights } from './three/lights.js';
import { loadModel } from './three/loader.js';
import { updatePlayer } from './player/movement.js';
import { criarColisoes } from './player/collision.js';
import { verificarProximidadeDeObjs } from './player/proximo.js';
import { carregarListaPokemon } from './pokedex/pokedex.js';
import { configurarAnimacoes, animacaoAndar, animacaoConversar, misturadorAnimacoes } from './player/animacoes.js';

const cena = createCena();
const camera = createCamera();
const renderizador = createRenderizador();
createLights(cena);
const relogio = new THREE.Clock();
let jogador;
let mapa;
let colisoes = [];
let misturadorAnimacoes;
let animacaoAndar;
let animacaoConversar;
const telaPokedex = document.getElementById('pokedex');
let pokedexAtiva = false;

function ajustarEscalaResponsiva() {
    const larguraTela = window.innerWidth;
    if (larguraTela < 800) {
        jogador.scale.setScalar(0.3);
        mapa.scale.set(0.4, 0.5, 0.5);
        jogador.position.set(0.9, 0, 1);
    } else if (larguraTela < 1000) {
        jogador.scale.setScalar(0.4);
        mapa.scale.setScalar(0.5);
        jogador.position.set(1, 0, 1);
    } else {
        jogador.scale.setScalar(0.5);
        mapa.scale.setScalar(1);
        jogador.position.set(1.7, 0, 2.7);
    }
}

async function carregarModelos() {
    const modeloMapa = await loadModel(
        '/assets/models/room-ash.glb',
        cena
    );
    mapa = modeloMapa.scene;

    colisoes = criarColisoes(mapa);
    const modeloJogador = await loadModel(
        '/assets/models/ash.glb',
        cena
    );
    jogador = modeloJogador.scene;

    misturadorAnimacoes = new THREE.AnimationMixer(jogador);

    configurarAnimacoes(modeloJogador.animations);

    ajustarEscalaResponsiva();
    console.log('Modelos carregados!');
}

function configurarAnimacoes(animacoes) {

    const animacaoDeAndar = animacoes.find(
        animacao => animacao.name === 'Walking'
    );

    const animacaoDeConversar = animacoes.find(
        animacao => animacao.name === 'Talking'
    );


    if (!animacaoDeAndar || !animacaoDeConversar) {
        console.warn('Animações não encontradas');
        return;
    }

    animacaoAndar = misturadorAnimacoes.clipAction(animacaoDeAndar);
    animacaoConversar = misturadorAnimacoes.clipAction(animacaoDeConversar);
    console.log('Animações configuradas!');
}

function alternarPokedex() {
    pokedexAtiva = !pokedexAtiva;
    telaPokedex.classList.toggle('ativo',pokedexAtiva);
}

window.addEventListener('keydown', evento => {
    if (evento.key.toLowerCase() === 'e') {
        alternarPokedex();
    }
});


window.addEventListener('resize', () => {
    renderizador.setSize(window.innerWidth, window.innerHeight);
    if (jogador && mapa) ajustarEscalaResponsiva();
});

function animar() {

    requestAnimationFrame(animar);
    const delta = relogio.getDelta();

    atualizarJogador();

    verificarProximidadeDeObjs(jogador, mapa);
    if (misturadorAnimacoes) misturadorAnimacoes.update(delta);
    renderizador.render(cena, camera);
}


function atualizarJogador() {

    updatePlayer(
        jogador,
        colisoes,
        animacaoAndar,
        animacaoConversar
    );
}


async function iniciarJogo() {
    try {
        await carregarModelos();
        animar();
    } catch (erro) {
        console.error(
            'Não foi possível carregar os modelos:',
            erro
        );
    }
}
iniciarJogo();
carregarListaPokemon();

const frames = [
    "POKEDEX  .",
    "POKEDEX  . .",
    "POKEDEX  . . ."
];

let currentFrame = 0;
setInterval(() => {
    document.title = frames[currentFrame];
    currentFrame = (currentFrame + 1) % frames.length;
}, 500);

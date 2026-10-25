import * as THREE from 'three';
import './style.css';
import { createCena } from './three/scene.js';
import { createCamera } from './three/camera.js';
import { createRenderizador } from './three/renderer.js';
import { createLights } from './three/lights.js';
import { loadModel } from './three/loader.js';
import { updatePlayer } from './player/movement.js';
import { criarColisoes, meiaLargura } from './player/collision.js';
import { carregarListaPokemon } from './pokedex/pokedex.js';
import { configurarAnimacoes, animacaoAndar, animacaoConversar, misturadorAnimacoes } from './player/animacoes.js';
import { verificarProximidadeDeObjs } from './player/proximo.js';
import { criarListaMusicas } from './pokedex/music.js';

const cena = createCena();
const camera = createCamera();
const renderizador = createRenderizador();

createLights(cena);
const relogio = new THREE.Clock();

let jogador;
let mapa;
let colisoes = [];

export let minXMap;
export let maxXMap;
export let minZMap;
export let maxZMap;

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
    const caixaMapa = new THREE.Box3().setFromObject(mapa);
    const margemParede = 1.7 * jogador.scale.x;
    minXMap = caixaMapa.min.x + margemParede;
    maxXMap = caixaMapa.max.x - margemParede;
    minZMap = caixaMapa.min.z + margemParede;
    maxZMap = caixaMapa.max.z - margemParede;
    colisoes = criarColisoes(mapa);
}

async function carregarModelos() {

    const modeloMapa = await loadModel(
        '/assets/models/room-ash.glb',
        cena
    );
    mapa = modeloMapa.scene;

    const modeloJogador = await loadModel(
        '/assets/models/ash.glb',
        cena
    );
    jogador = modeloJogador.scene;
    configurarAnimacoes(modeloJogador.animations, jogador);
    ajustarEscalaResponsiva();
    console.log('Modelos carregados!');
    ajustarEscalaResponsiva();
}

window.addEventListener('resize', () => {

    renderizador.setSize(
        window.innerWidth,
        window.innerHeight
    );

    if (jogador && mapa) {
        ajustarEscalaResponsiva();    
    }
});

function animar() {
    requestAnimationFrame(animar);

    const delta = relogio.getDelta();

    updatePlayer(jogador,colisoes,animacaoAndar,animacaoConversar);
    if (misturadorAnimacoes) misturadorAnimacoes.update(delta);
    verificarProximidadeDeObjs(jogador, mapa);
    renderizador.render(cena, camera);
}

async function iniciarJogo() {
    try {
        await carregarModelos();
        carregarListaPokemon();
        criarListaMusicas();
        animar();
    } catch (erro) {
        console.error(
            'Não foi possível carregar os modelos:',
            erro
        );
    }
}
iniciarJogo();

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

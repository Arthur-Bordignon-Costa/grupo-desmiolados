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




function atualizarBarrasStatus() {

    const maximo = 255;

    const status = [
        {
            valor: document.getElementById('hp'),
            barra: document.getElementById('hpBar')
        },
        {
            valor: document.getElementById('atk'),
            barra: document.getElementById('atkBar')
        },
        {
            valor: document.getElementById('def'),
            barra: document.getElementById('defBar')
        },
        {
            valor: document.getElementById('spatk'),
            barra: document.getElementById('spatkBar')
        },
        {
            valor: document.getElementById('spdef'),
            barra: document.getElementById('spdefBar')
        },
        {
            valor: document.getElementById('speed'),
            barra: document.getElementById('speedBar')
        }
    ];

    status.forEach(item => {

        if (!item.valor || !item.barra) return;

        const numero = Number(item.valor.textContent.trim());

        if (Number.isNaN(numero)) return;

        const porcentagem = Math.min(
            Math.max((numero / maximo) * 100, 0),
            100
        );

        item.barra.style.width = `${porcentagem}%`;
    });
}



const observadorStatus = new MutationObserver(() => {
    atualizarBarrasStatus();
});

const elementosStatus = [
    'hp',
    'atk',
    'def',
    'spatk',
    'spdef',
    'speed'
];

elementosStatus.forEach(id => {

    const elemento = document.getElementById(id);

    if (elemento) {

        observadorStatus.observe(elemento, {
            childList: true,
            characterData: true,
            subtree: true
        });
    }
});


atualizarBarrasStatus();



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


    animacaoAndar =
        misturadorAnimacoes.clipAction(animacaoDeAndar);

    animacaoConversar =
        misturadorAnimacoes.clipAction(animacaoDeConversar);


    console.log('Animações configuradas!');
}



function alternarPokedex() {

    pokedexAtiva = !pokedexAtiva;

    telaPokedex.classList.toggle(
        'ativo',
        pokedexAtiva
    );

    atualizarBarrasStatus();
}


window.addEventListener('keydown', evento => {

    if (evento.key.toLowerCase() === 'e') {

        alternarPokedex();
    }
});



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

    atualizarJogador();

    verificarProximidadeDeObjs(
        jogador,
        mapa
    );

    if (misturadorAnimacoes) {

        misturadorAnimacoes.update(delta);
    }

    renderizador.render(
        cena,
        camera
    );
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



const frames = [
    "POKEDEX  .",
    "POKEDEX  . .",
    "POKEDEX  . . ."
];

let currentFrame = 0;

setInterval(() => {

    document.title = frames[currentFrame];

    currentFrame =
        (currentFrame + 1) % frames.length;

}, 500);
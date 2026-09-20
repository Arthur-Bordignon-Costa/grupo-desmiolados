import * as THREE from 'three';

export let animacaoAndar;
export let animacaoConversar;
export let misturadorAnimacoes;

export function configurarAnimacoes(animacoes, jogador) {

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

    misturadorAnimacoes = new THREE.AnimationMixer(jogador);
    animacaoAndar = misturadorAnimacoes.clipAction(animacaoDeAndar);
    animacaoConversar = misturadorAnimacoes.clipAction(animacaoDeConversar);
    console.log('Animações configuradas!');
}
import * as THREE from 'three';

export function verificarProximidadeDeObjs(player, mapa) {
    if (!player || !mapa) return;

    const tv = mapa.getObjectByName('TV002');
    const tvElement = document.getElementById('tv');


    if (!tv) {
        console.log('TV002 não encontrada');
        return false;
    }

    const playerPos = new THREE.Vector3();
    const tvPos = new THREE.Vector3();

    player.getWorldPosition(playerPos);
    tv.getWorldPosition(tvPos);

    const distancia = playerPos.distanceTo(tvPos);

    if(distancia < 1.5) {
        console.log('O jogador está próximo da TV');
        tvElement.classList.add('ativo');

        const posicaoTela = tvPos.clone();
        posicaoTela.y += 0.2;

        const x = (posicaoTela.x * 0.5 + 0.55) * window.innerWidth;
        const y = (-posicaoTela.y * 0.5 + 0.5) * window.innerHeight;

        tvElement.style.left = `${x}px`;
        tvElement.style.top = `${y}px`;
    }else{
        tvElement.classList.remove('ativo');
    }

}
import * as THREE from 'three';

const objetosSolidos = [
    'bed',
    'bookShelf',
    'Computer',
    'table',
    'dresser',
    'NES',
    'TV_stand',
    'chair'
];

export function meiaLargura(player) {
    return 0.5 * player.scale.x;
}
export function criarColisoes(mapa) {
    mapa.updateMatrixWorld(true);
    const colisoes = [];

    mapa.traverse((obj) => {

        if (!obj.isMesh) return; 

        const ehMovel = objetosSolidos
        .some(nome => obj.name.startsWith(nome));

        if (!ehMovel) return;

        const box = new THREE.Box3().setFromObject(obj);

        colisoes.push({
            minX: box.min.x,
            maxX: box.max.x,

            minZ: box.min.z,
            maxZ: box.max.z
        });
    });

    return colisoes;
}

export function verificarColisao(player, colisoes) {
    const m = meiaLargura(player);
    
    const minX = player.position.x - m;
    const maxX = player.position.x + m;
    const minZ = player.position.z - m;
    const maxZ = player.position.z + m;


    for (const colisao of colisoes) {
        const bateuX =
            maxX > colisao.minX &&
            minX < colisao.maxX;
        const bateuZ =
            maxZ > colisao.minZ &&
            minZ < colisao.maxZ;
        if (bateuX && bateuZ) {
            return true;
        }
    }

    return false;
}
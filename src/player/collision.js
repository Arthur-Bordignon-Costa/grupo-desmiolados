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

const colisoes = [];

export function criarColisoes(mapa) {
    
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

        console.log('Colisão:', obj.name);
    });

    return colisoes;
}


export function verificarColisao(player, colisoes) {

    const tamanho = 0.25;

    const playerMinX = player.position.x - tamanho;
    const playerMaxX = player.position.x + tamanho;

    const playerMinZ = player.position.z - tamanho;
    const playerMaxZ = player.position.z + tamanho;


    for (const colisao of colisoes) {

        const bateuX =
            playerMaxX > colisao.minX &&
            playerMinX < colisao.maxX;

        const bateuZ =
            playerMaxZ > colisao.minZ &&
            playerMinZ < colisao.maxZ;


        if (bateuX && bateuZ) {
            return true;
        }
    }

    return false;
}
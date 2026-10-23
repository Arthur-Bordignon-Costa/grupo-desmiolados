import { verificarColisao } from './collision.js';
import {maxXMap, minXMap, maxZMap, minZMap} from '../main.js';
const keys = {};

function precionar(letra){
    keys[letra] = true;
}
function soltar(letra){
    keys[letra] = false;
}

window.addEventListener('keydown', (event) => {
    
    keys[event.key.toLowerCase()] = true;
});

window.addEventListener('keyup', (event) => {
    keys[event.key.toLowerCase()] = false;
});

document.getElementById("up-control").addEventListener("pointerdown", (event) => {
    event.preventDefault();
    precionar("w");
});

document.getElementById("down-control").addEventListener("pointerdown", (event) => {
    event.preventDefault();
    precionar("s");
});

document.getElementById("left-control").addEventListener("pointerdown", (event) => {
    event.preventDefault();
    precionar("a");
});

document.getElementById("right-control").addEventListener("pointerdown", (event) => {
    event.preventDefault();
    precionar("d");
});

document.addEventListener("pointerup", (event) => {
    event.preventDefault();
    soltar("w")
    soltar("a")
    soltar("s")
    soltar("d")
})

export function updatePlayer(player, colisoes, walkAction, talkAction) {

    if (!player) return;

    let moving = false;

    const speed = 0.05;

    const xAnterior = player.position.x;
    const zAnterior = player.position.z;

    talkAction.play();
    if (keys['w']) {
        player.position.z -= speed;
        player.rotation.y = Math.PI;
        moving = true;
    }

    if (keys['s']) {
        player.position.z += speed;
        player.rotation.y = 0;
        moving = true;
    }

    if (keys['a']) {
        player.position.x -= speed;
        player.rotation.y = -Math.PI / 2;
        moving = true;
    }

    if (keys['d']) {
        player.position.x += speed;
        player.rotation.y = Math.PI / 2;
        moving = true;
    }

    if (walkAction) {

        if (moving) {

            if (!walkAction.isRunning()) {
                walkAction.play();
            }

        } else {

            walkAction.stop();

        }
    }
    if (verificarColisao(player, colisoes)) {
        player.position.x = xAnterior;
        player.position.z = zAnterior;
    }

    player.position.x = Math.max(
        minXMap,
        Math.min(maxXMap, player.position.x)
    );

    player.position.z = Math.max(
        minZMap,
        Math.min(maxZMap, player.position.z)
    );
}
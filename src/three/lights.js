import * as THREE from 'three';

export function createLights(scene) {

    const LuzAmbiente = new THREE.AmbientLight(
        0xffffff,
        2
    );

    scene.add(LuzAmbiente);
}
import * as THREE from 'three';

export function createCamera() {
    const camera = new THREE.PerspectiveCamera(
        70,
        window.innerWidth / window.innerHeight,
        0.9,
        1000
    );

    camera.position.set(0, 6, 4); // posiciona a camera
    camera.lookAt(-0.03, 0, 0) // gira a camera

    return camera;
}
import * as THREE from 'three';

export function createCena() {
    const scene = new THREE.Scene();

    scene.background = new THREE.Color();

    return scene;
}
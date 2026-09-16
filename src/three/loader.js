import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const loader = new GLTFLoader();

export function loadModel(path, scene) {

    return new Promise((resolve, reject) => {
        loader.load(
            path, (gltf) => {
                scene.add(gltf.scene);
                resolve(gltf);
            }, undefined, (error) => {
                console.error('Erro ao carregar modelo:', error);
                reject(error);
            }
        );
    });
}
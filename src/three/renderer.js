import * as THREE from 'three';

export function createRenderizador() {
    const renderizador = new THREE.WebGLRenderer({
        antialias: true
    });
    renderizador.setSize( 
        window.innerWidth,
        window.innerHeight
    );
    document.body.appendChild(renderizador.domElement);
    return renderizador;
}
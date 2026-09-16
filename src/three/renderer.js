import * as THREE from 'three';

export function createRenderizador() {
    const renderizador = new THREE.WebGLRenderer({
        antialias: true
    }); // pega um espaco na web onde podemos adicionar coisas, ou seja, a tela onde sera renderizado o 3d
    
    renderizador.setSize( // tamanho do espaco
        window.innerWidth,
        window.innerHeight
    );


    document.body.appendChild(renderizador.domElement);

    return renderizador;
}
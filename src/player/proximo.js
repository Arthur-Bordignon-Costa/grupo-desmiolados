import * as THREE from 'three';

const playerPos = new THREE.Vector3();
const objPos = new THREE.Vector3();
const caixa = new THREE.Box3();

const interativos = [
  { nome: 'TV002',         elementoId: 'tv',          distancia: 1.5 },
  { nome: 'MusicBoxFixed', elementoId: 'toca-discos', distancia: 2, usarCaixa: true },
];

export function verificarProximidadeDeObjs(player, mapa) {
  if (!player || !mapa) return;

  player.getWorldPosition(playerPos);

  for (const item of interativos) {
    const el = document.getElementById(item.elementoId);
    if (!el) continue;

    if (!item.obj) {
      item.obj = mapa.getObjectByName(item.nome);
      if (!item.obj) continue;
    }
    
    if (item.usarCaixa) {
      caixa.setFromObject(item.obj).getCenter(objPos);
    } else {
      item.obj.getWorldPosition(objPos);
    }

    const dx = playerPos.x - objPos.x;
    const dz = playerPos.z - objPos.z;
    const perto = Math.hypot(dx, dz) < item.distancia * mapa.scale.x;

    el.classList.toggle('ativo', perto);

    if (!perto && item.elementoId === 'toca-discos') {
      const modal = document.getElementById('modal-musicas');
      if (modal) modal.classList.remove('aberto');
    } 
  } 
}
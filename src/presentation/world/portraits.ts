import { ACESFilmicToneMapping, DirectionalLight, HemisphereLight, NeutralToneMapping, PerspectiveCamera, Scene, WebGLRenderer } from 'three';
import { OUTFIT_IDS, type OutfitId } from '@/domain/entities/World';
import { CharacterModel } from './characterModel';
import { isPlayful, perStyle } from './style';

export const PORTRAIT_WIDTH = 64;
export const PORTRAIT_HEIGHT = 96;

/** Fotografa cada aparência uma vez por estilo, com o mesmo modelo usado na cidade. */
export const drawPortraits = perStyle((): Record<OutfitId, string> => {
  // Sem antialias, que em alguns drivers entrega a foto antes de o desenho terminar.
  // A imagem sai bem maior que o tamanho exibido, e a redução suaviza as bordas.
  const renderer = new WebGLRenderer({ alpha: true, antialias: false });
  renderer.setPixelRatio(6);
  renderer.setSize(PORTRAIT_WIDTH, PORTRAIT_HEIGHT);
  const playful = isPlayful();
  renderer.toneMapping = playful ? NeutralToneMapping : ACESFilmicToneMapping;
  const scene = new Scene();
  const key = new DirectionalLight('#ffe2bd', 4.2);
  key.position.set(-2, 3, 4);
  const rim = new DirectionalLight('#7fb0ff', 3);
  rim.position.set(3, 2, -3);
  if (playful) scene.add(new HemisphereLight('#ffffff', '#ffe9d6', 2), new DirectionalLight('#fff3d6', 1.8));
  else scene.add(new HemisphereLight('#c5d3f0', '#3a3430', 2.2), key, rim);
  const camera = new PerspectiveCamera(24, PORTRAIT_WIDTH / PORTRAIT_HEIGHT, 0.1, 20);
  camera.position.set(0, playful ? 2.5 : 1.15, playful ? 4.1 : 4.25);
  camera.lookAt(0, 0.86, 0);
  const pictures = OUTFIT_IDS.map((outfit) => {
    const { root } = new CharacterModel(outfit, 0);
    root.rotation.y = 0.4;
    scene.add(root);
    renderer.render(scene, camera);
    scene.remove(root);
    return [outfit, renderer.domElement.toDataURL()];
  });
  renderer.dispose();
  renderer.forceContextLoss();
  return Object.fromEntries(pictures) as Record<OutfitId, string>;
});
